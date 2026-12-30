// Centralized, server-only WordPress REST API client with strict validation,
// HTML sanitization, bounded pagination, Next.js 60s revalidation, and
// last-known-good outage protection.
const { createHash } = require('node:crypto');
const {
  BLOG_LIMITS,
  APPROVED_CATEGORY_IDS,
  isValidSlug,
  prepare,
} = require('../scripts/blog-policy.cjs');

const WP_ORIGIN = 'https://collingwoodblogs.hambonepublishers.com';
const WP_POSTS_ENDPOINT = `${WP_ORIGIN}/wp-json/wp/v2/posts`;
const WP_EMBED_PARAM = 'wp:featuredmedia,wp:term,author';
const WP_FIELDS_PARAM =
  'id,slug,status,title,content,excerpt,date,modified,categories,tags,author,yoast_head_json,faq,faqs,acf,meta,_links,_embedded';

function getWordPressPostCacheTag(slug) {
  const digest = createHash('sha256').update(slug).digest('hex');
  return `wp-post-${digest}`;
}

class WordPressFetchError extends Error {
  constructor(message, { code = 'network', status = null, isTransient = true, cause } = {}) {
    super(message);
    this.name = 'WordPressFetchError';
    this.code = code;
    this.status = status;
    this.isTransient = isTransient;
    if (cause !== undefined) this.cause = cause;
  }
}

async function readResponseJsonWithLimit(response, maxBytes = BLOG_LIMITS.MAX_API_RESPONSE_BYTES) {
  const contentLength = response.headers?.get?.('content-length');
  if (contentLength !== null && contentLength !== undefined && contentLength !== '') {
    const declared = Number.parseInt(contentLength, 10);
    if (Number.isFinite(declared) && declared > maxBytes) {
      throw new WordPressFetchError(
        `WordPress API response too large: ${declared} bytes exceeds limit of ${maxBytes} bytes`,
        { code: 'oversized', status: response.status ?? null, isTransient: false }
      );
    }
  }

  if (!response.body) {
    throw new WordPressFetchError('WordPress API response body is empty', {
      code: 'invalid_payload',
      status: response.status ?? null,
      isTransient: true,
    });
  }

  let size = 0;
  const chunks = [];

  if (typeof response.body.getReader === 'function') {
    const reader = response.body.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const buf = Buffer.isBuffer(value) ? value : Buffer.from(value);
        size += buf.length;
        if (size > maxBytes) {
          await reader.cancel().catch(() => {});
          throw new WordPressFetchError(
            `WordPress API response too large: exceeded limit of ${maxBytes} bytes`,
            { code: 'oversized', status: response.status ?? null, isTransient: false }
          );
        }
        chunks.push(buf);
      }
    } finally {
      reader.releaseLock?.();
    }
  } else {
    for await (const chunk of response.body) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      size += buf.length;
      if (size > maxBytes) {
        throw new WordPressFetchError(
          `WordPress API response too large: exceeded limit of ${maxBytes} bytes`,
          { code: 'oversized', status: response.status ?? null, isTransient: false }
        );
      }
      chunks.push(buf);
    }
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (cause) {
    throw new WordPressFetchError('WordPress API returned malformed JSON', {
      code: 'invalid_json',
      status: response.status ?? null,
      isTransient: true,
      cause,
    });
  }
}

const WP_SITEMAP_FIELDS_PARAM = 'id,slug,status,date,modified,categories';

function validateSitemapEntry(rawPost) {
  if (!rawPost || typeof rawPost !== 'object') return null;
  if (!Number.isSafeInteger(rawPost.id) || rawPost.id < 1) return null;
  if (!isValidSlug(rawPost.slug)) return null;
  if (rawPost.status !== 'publish') return null;
  const hasValidCategories =
    Array.isArray(rawPost.categories) &&
    rawPost.categories.length >= 1 &&
    rawPost.categories.every((id) => Number.isSafeInteger(id) && APPROVED_CATEGORY_IDS.has(id));
  if (!hasValidCategories) return null;
  if (
    typeof rawPost.date !== 'string' ||
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(rawPost.date) ||
    !Number.isFinite(Date.parse(rawPost.date))
  ) {
    return null;
  }
  const modified =
    typeof rawPost.modified === 'string' &&
    /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(rawPost.modified) &&
    Number.isFinite(Date.parse(rawPost.modified))
      ? rawPost.modified
      : rawPost.date;

  return {
    id: rawPost.id,
    slug: rawPost.slug,
    status: 'publish',
    date: rawPost.date,
    modified,
    categoryIds: rawPost.categories,
  };
}

function buildPostsUrl(params = {}, { embed = WP_EMBED_PARAM, fields = WP_FIELDS_PARAM } = {}) {
  const url = new URL(WP_POSTS_ENDPOINT);
  const search = new URLSearchParams({
    status: 'publish',
    ...(embed ? { _embed: embed } : {}),
    _fields: fields,
  });

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value));
    }
  }
  url.search = search.toString();
  return url;
}

function validateAndPreparePost(rawPost) {
  if (!rawPost || typeof rawPost !== 'object') {
    throw new Error('Malformed post payload');
  }
  if (rawPost.status !== 'publish') {
    throw new Error(`Unpublished post rejected: ${String(rawPost.status)}`);
  }
  const dropped = new Set();
  const prepared = prepare(rawPost, dropped);
  const categoryIds = Array.isArray(rawPost.categories)
    ? rawPost.categories.filter((id) => Number.isSafeInteger(id) && APPROVED_CATEGORY_IDS.has(id))
    : [];
  const tagIds = Array.isArray(rawPost.tags)
    ? rawPost.tags.filter((id) => Number.isSafeInteger(id) && id > 0)
    : [];

  return {
    ...prepared,
    status: 'publish',
    ...(categoryIds.length > 0 ? { categoryIds } : {}),
    ...(tagIds.length > 0 ? { tagIds } : {}),
  };
}

function sortPostsNewestFirst(posts) {
  return [...posts].sort((a, b) => {
    const timeDiff = Date.parse(b.date) - Date.parse(a.date);
    if (Number.isFinite(timeDiff) && timeDiff !== 0) return timeDiff;
    return a.slug.localeCompare(b.slug);
  });
}

function createWordPressClient(defaultOptions = {}) {
  const fetchImpl = defaultOptions.fetchImpl || fetch;
  const timeoutMs = defaultOptions.timeoutMs ?? BLOG_LIMITS.API_TIMEOUT_MS;
  const maxBytes = defaultOptions.maxBytes ?? BLOG_LIMITS.MAX_API_RESPONSE_BYTES;
  const revalidateSeconds = defaultOptions.revalidateSeconds ?? BLOG_LIMITS.REVALIDATE_SECONDS;
  const postsPerPage = defaultOptions.postsPerPage ?? BLOG_LIMITS.POSTS_PER_PAGE;
  const maxCollectionPages = defaultOptions.maxCollectionPages ?? BLOG_LIMITS.MAX_COLLECTION_PAGES;
  const maxSlugCacheEntries = 500;

  // Last-known-good in-memory caches used ONLY for transient outage resilience.
  // Confirmed deletions/unpublishes from a valid WordPress response immediately evict entries.
  const slugCache = new Map();
  const listCache = new Map();
  let allPostsCache = null;
  let sitemapCache = null;

  function setSlugCache(slug, post) {
    if (slugCache.size >= maxSlugCacheEntries && !slugCache.has(slug)) {
      const oldestKey = slugCache.keys().next().value;
      if (oldestKey !== undefined) slugCache.delete(oldestKey);
    }
    slugCache.set(slug, { post, fetchedAt: Date.now() });
  }

  async function requestPosts(params, options = {}) {
    const url = buildPostsUrl(params, {
      embed: options.embed === undefined ? WP_EMBED_PARAM : options.embed,
      fields: options.fields || WP_FIELDS_PARAM,
    });
    const activeFetch = options.fetchImpl || fetchImpl;
    const activeTimeout = options.timeoutMs ?? timeoutMs;
    const activeMaxBytes = options.maxBytes ?? maxBytes;
    const activeRevalidate = options.revalidateSeconds ?? revalidateSeconds;
    const tags = options.tags || ['wordpress-blogs'];

    let response;
    try {
      response = await activeFetch(url.toString(), {
        redirect: 'error',
        signal: AbortSignal.timeout(activeTimeout),
        next: {
          revalidate: activeRevalidate,
          tags,
        },
      });
    } catch (cause) {
      if (cause && (cause.name === 'TimeoutError' || cause.name === 'AbortError')) {
        throw new WordPressFetchError(
          `WordPress API request timed out after ${activeTimeout} ms`,
          { code: 'timeout', isTransient: true, cause }
        );
      }
      throw new WordPressFetchError('Unable to reach WordPress API', {
        code: 'network',
        isTransient: true,
        cause,
      });
    }

    const contentType = response.headers?.get?.('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new WordPressFetchError(
        `WordPress API returned unexpected content-type: ${contentType || 'none'} (HTTP ${response.status})`,
        { code: 'invalid_content_type', status: response.status, isTransient: true }
      );
    }

    if (!response.ok) {
      let wpCode = '';
      if (response.status === 400) {
        try {
          const errBody = await readResponseJsonWithLimit(response, activeMaxBytes);
          wpCode = errBody?.code || '';
        } catch {
          wpCode = '';
        }
        if (wpCode === 'rest_post_invalid_page_number') {
          return { data: [], total: null, totalPages: null, invalidPage: true };
        }
      }
      const isTransient = response.status >= 500 || response.status === 429 || response.status === 408;
      throw new WordPressFetchError(`WordPress API HTTP ${response.status}`, {
        code: 'http',
        status: response.status,
        isTransient,
      });
    }

    const data = await readResponseJsonWithLimit(response, activeMaxBytes);
    if (!Array.isArray(data)) {
      throw new WordPressFetchError('WordPress API response is not an array', {
        code: 'invalid_payload',
        status: response.status,
        isTransient: true,
      });
    }

    const totalHeader = Number.parseInt(response.headers?.get?.('x-wp-total') || '', 10);
    const totalPagesHeader = Number.parseInt(response.headers?.get?.('x-wp-totalpages') || '', 10);

    return {
      data,
      total: Number.isFinite(totalHeader) && totalHeader >= 0 ? totalHeader : data.length,
      totalPages: Number.isFinite(totalPagesHeader) && totalPagesHeader >= 0 ? totalPagesHeader : 1,
      invalidPage: false,
    };
  }

  function sanitizeBatch(rawPosts) {
    const valid = [];
    const seenIds = new Set();
    for (const raw of rawPosts) {
      try {
        const prepared = validateAndPreparePost(raw);
        if (seenIds.has(prepared.id)) continue;
        seenIds.add(prepared.id);
        valid.push(prepared);
      } catch (err) {
        console.warn(`[wordpress] Rejected post "${raw?.slug || raw?.id}": ${err.message}`);
      }
    }
    return valid;
  }

  async function fetchBlogPosts(page = 1, perPage = postsPerPage, options = {}) {
    const safePage = Number.isSafeInteger(page) && page >= 1 ? page : 1;
    const safePerPage = Number.isSafeInteger(perPage) && perPage >= 1
      ? Math.min(perPage, 100)
      : postsPerPage;
    const cacheKey = `${safePage}:${safePerPage}`;

    try {
      const result = await requestPosts(
        {
          per_page: safePerPage,
          page: safePage,
          orderby: 'date',
          order: 'desc',
        },
        { ...options, tags: ['wordpress-blogs'] }
      );

      if (result.invalidPage) {
        return {
          posts: [],
          page: safePage,
          perPage: safePerPage,
          total: 0,
          totalPages: 1,
          outOfRange: true,
          fromStaleCache: false,
        };
      }

      const posts = sanitizeBatch(result.data);
      const total = result.total ?? posts.length;
      const totalPages = Math.max(1, result.totalPages ?? Math.ceil(total / safePerPage));
      const payload = {
        posts,
        page: safePage,
        perPage: safePerPage,
        total,
        totalPages,
        outOfRange: false,
        fromStaleCache: false,
      };

      listCache.set(cacheKey, { payload, fetchedAt: Date.now() });
      for (const post of posts) setSlugCache(post.slug, post);
      return payload;
    } catch (error) {
      const cached = listCache.get(cacheKey);
      if (cached && error instanceof WordPressFetchError && error.isTransient) {
        console.warn(`[wordpress] Serving stale list cache for page ${safePage}: ${error.message}`);
        return { ...cached.payload, fromStaleCache: true };
      }
      throw error;
    }
  }

  async function fetchPostBySlug(slug, options = {}) {
    if (!isValidSlug(slug)) {
      return null;
    }

    try {
      const result = await requestPosts(
        { slug },
        { ...options, tags: ['wordpress-blogs', getWordPressPostCacheTag(slug)] }
      );

      // Confirmed absence or non-unique response: evict from last-known-good cache.
      if (result.data.length !== 1 || result.data[0]?.slug !== slug) {
        slugCache.delete(slug);
        return null;
      }

      try {
        const prepared = validateAndPreparePost(result.data[0]);
        setSlugCache(slug, prepared);
        return prepared;
      } catch (err) {
        console.warn(`[wordpress] Rejected post "${slug}": ${err.message}`);
        slugCache.delete(slug);
        return null;
      }
    } catch (error) {
      const cached = slugCache.get(slug);
      if (cached && error instanceof WordPressFetchError && error.isTransient) {
        console.warn(`[wordpress] Serving stale cache for "${slug}": ${error.message}`);
        return cached.post;
      }
      throw error;
    }
  }

  async function fetchAllPublishedPosts(maxPages = maxCollectionPages, options = {}) {
    const safeMaxPages = Number.isSafeInteger(maxPages) && maxPages >= 1
      ? Math.min(maxPages, 40)
      : maxCollectionPages;

    try {
      const collected = [];
      const seenIds = new Set();
      let page = 1;
      let totalPages = 1;

      // Use bounded page size (20 full posts ~= 0.7 MB) so every response stays
      // well below both the 3 MB API cap and Next.js's 2 MB Data Cache limit.
      while (page <= totalPages && page <= safeMaxPages) {
        const result = await requestPosts(
          {
            per_page: 20,
            page,
            orderby: 'date',
            order: 'desc',
          },
          { ...options, tags: ['wordpress-blogs'] }
        );
        if (result.invalidPage) break;

        for (const post of sanitizeBatch(result.data)) {
          if (seenIds.has(post.id)) continue;
          seenIds.add(post.id);
          collected.push(post);
        }

        totalPages = Math.max(1, result.totalPages ?? 1);
        page++;
      }

      const sorted = sortPostsNewestFirst(collected);
      const validSlugs = new Set(sorted.map((p) => p.slug));

      // Evict slugs that are no longer published in the confirmed full collection.
      for (const cachedSlug of [...slugCache.keys()]) {
        if (!validSlugs.has(cachedSlug)) slugCache.delete(cachedSlug);
      }
      for (const post of sorted) setSlugCache(post.slug, post);

      allPostsCache = { posts: sorted, fetchedAt: Date.now() };
      return sorted;
    } catch (error) {
      if (allPostsCache && error instanceof WordPressFetchError && error.isTransient) {
        console.warn(`[wordpress] Serving stale full collection cache: ${error.message}`);
        return allPostsCache.posts;
      }
      throw error;
    }
  }

  async function fetchSitemapPosts(maxPages = maxCollectionPages, options = {}) {
    const safeMaxPages = Number.isSafeInteger(maxPages) && maxPages >= 1
      ? Math.min(maxPages, 20)
      : maxCollectionPages;

    try {
      const collected = [];
      const seenIds = new Set();
      let page = 1;
      let totalPages = 1;

      // Lightweight query (~12 KB for 78 posts) keeps sitemap fast and tiny.
      while (page <= totalPages && page <= safeMaxPages) {
        const result = await requestPosts(
          {
            per_page: 100,
            page,
            orderby: 'date',
            order: 'desc',
          },
          {
            ...options,
            embed: '',
            fields: WP_SITEMAP_FIELDS_PARAM,
            tags: ['wordpress-blogs'],
          }
        );
        if (result.invalidPage) break;

        for (const raw of result.data) {
          const entry = validateSitemapEntry(raw);
          if (!entry || seenIds.has(entry.id)) continue;
          seenIds.add(entry.id);
          collected.push(entry);
        }

        totalPages = Math.max(1, result.totalPages ?? 1);
        page++;
      }

      const sorted = sortPostsNewestFirst(collected);
      const validSlugs = new Set(sorted.map((p) => p.slug));
      for (const cachedSlug of [...slugCache.keys()]) {
        if (!validSlugs.has(cachedSlug)) slugCache.delete(cachedSlug);
      }
      sitemapCache = { posts: sorted, fetchedAt: Date.now() };
      return sorted;
    } catch (error) {
      if (sitemapCache && error instanceof WordPressFetchError && error.isTransient) {
        console.warn(`[wordpress] Serving stale sitemap cache: ${error.message}`);
        return sitemapCache.posts;
      }
      throw error;
    }
  }

  async function fetchAllBlogSlugs(options = {}) {
    const entries = await fetchSitemapPosts(maxCollectionPages, options);
    return entries.map((entry) => entry.slug);
  }

  async function fetchRecentPosts(excludeSlug = '', limit = 3, options = {}) {
    const safeLimit = Number.isSafeInteger(limit) && limit >= 1 ? Math.min(limit, 12) : 3;
    const result = await fetchBlogPosts(1, Math.min(safeLimit + 2, 12), options);
    return result.posts.filter((p) => p.slug !== excludeSlug).slice(0, safeLimit);
  }

  async function fetchRelatedPosts(post, limit = 3, options = {}) {
    const safeLimit = Number.isSafeInteger(limit) && limit >= 1 ? Math.min(limit, 12) : 3;
    const related = [];
    const seenIds = new Set(post?.id ? [post.id] : []);
    const excludeSlug = post?.slug || '';

    const categoryIds = Array.isArray(post?.categoryIds) && post.categoryIds.length > 0
      ? post.categoryIds
      : (post?._embedded?.['wp:term']?.[0] || [])
          .map((t) => t?.id)
          .filter((id) => Number.isSafeInteger(id) && APPROVED_CATEGORY_IDS.has(id));

    const tagIds = Array.isArray(post?.tagIds) && post.tagIds.length > 0
      ? post.tagIds
      : (post?._embedded?.['wp:term']?.[1] || [])
          .map((t) => t?.id)
          .filter((id) => Number.isSafeInteger(id) && id > 0);

    const addCandidates = (candidates) => {
      for (const item of candidates) {
        if (related.length >= safeLimit) break;
        if (item.slug === excludeSlug || seenIds.has(item.id)) continue;
        seenIds.add(item.id);
        related.push(item);
      }
    };

    if (categoryIds.length > 0) {
      try {
        const res = await requestPosts(
          {
            categories: categoryIds.join(','),
            per_page: Math.min(safeLimit + 2, 12),
            orderby: 'date',
            order: 'desc',
            ...(post?.id ? { exclude: post.id } : {}),
          },
          { ...options, tags: ['wordpress-blogs'] }
        );
        addCandidates(sanitizeBatch(res.data));
      } catch (err) {
        console.warn(`[wordpress] Category related-posts fallback: ${err.message}`);
      }
    }

    if (related.length < safeLimit && tagIds.length > 0) {
      try {
        const res = await requestPosts(
          {
            tags: tagIds.join(','),
            per_page: Math.min(safeLimit + 2, 12),
            orderby: 'date',
            order: 'desc',
            ...(post?.id ? { exclude: post.id } : {}),
          },
          { ...options, tags: ['wordpress-blogs'] }
        );
        addCandidates(sanitizeBatch(res.data));
      } catch (err) {
        console.warn(`[wordpress] Tag related-posts fallback: ${err.message}`);
      }
    }

    if (related.length < safeLimit) {
      try {
        const recent = await fetchRecentPosts(excludeSlug, safeLimit + 2, options);
        addCandidates(recent);
      } catch (err) {
        console.warn(`[wordpress] Recent related-posts fallback failed: ${err.message}`);
      }
    }

    return related.slice(0, safeLimit);
  }

  return {
    fetchBlogPosts,
    fetchPostBySlug,
    fetchRecentPosts,
    fetchRelatedPosts,
    fetchAllBlogSlugs,
    fetchAllPublishedPosts,
    fetchSitemapPosts,
    _caches: { slugCache, listCache },
  };
}

module.exports = {
  BLOG_LIMITS,
  WP_ORIGIN,
  WP_POSTS_ENDPOINT,
  WP_EMBED_PARAM,
  WP_FIELDS_PARAM,
  getWordPressPostCacheTag,
  WordPressFetchError,
  readResponseJsonWithLimit,
  buildPostsUrl,
  validateAndPreparePost,
  createWordPressClient,
};
