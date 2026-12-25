// Fetch one explicit candidate. No credentials, publishing, bulk imports or automatic replacement.
const fs = require('node:fs');
const { BLOG_LIMITS, isValidSlug, prepare } = require('./blog-policy.cjs');

const WP_POSTS_ENDPOINT = 'https://collingwoodblogs.hambonepublishers.com/wp-json/wp/v2/posts';
const WP_EMBED_PARAM = 'wp:featuredmedia,wp:term,author';
const WP_FIELDS_PARAM = 'id,slug,status,title,content,excerpt,date,modified,categories,tags,author,yoast_head_json,_links,_embedded';

async function readJsonWithLimit(response, maxBytes = BLOG_LIMITS.MAX_API_RESPONSE_BYTES) {
  const contentLength = response.headers.get('content-length');
  if (contentLength !== null) {
    const declared = Number.parseInt(contentLength, 10);
    if (Number.isFinite(declared) && declared > maxBytes) {
      throw Error(`Post response too large: ${declared} bytes exceeds limit of ${maxBytes} bytes (3 MB)`);
    }
  }

  if (!response.body) {
    throw Error('CMS response body is empty');
  }

  let size = 0;
  const chunks = [];
  for await (const chunk of response.body) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buf.length;
    if (size > maxBytes) {
      throw Error(`Post response too large: exceeded limit of ${maxBytes} bytes (3 MB)`);
    }
    chunks.push(buf);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

async function fetchPostBySlug(slug, options = {}) {
  const fetchImpl = options.fetchImpl || fetch;
  const timeoutMs = options.timeoutMs ?? BLOG_LIMITS.API_TIMEOUT_MS;
  const maxBytes = options.maxBytes ?? BLOG_LIMITS.MAX_API_RESPONSE_BYTES;

  const endpoint = new URL(WP_POSTS_ENDPOINT);
  endpoint.search = new URLSearchParams({
    slug,
    status: 'publish',
    _embed: WP_EMBED_PARAM,
    _fields: WP_FIELDS_PARAM,
  }).toString();

  let response;
  try {
    response = await fetchImpl(endpoint, {
      redirect: 'error',
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    if (error && (error.name === 'TimeoutError' || error.name === 'AbortError')) {
      throw Error(`CMS request timed out after ${timeoutMs} ms`);
    }
    throw error;
  }

  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
    throw Error('CMS response rejected: ' + response.status);
  }

  const posts = await readJsonWithLimit(response, maxBytes);
  if (!Array.isArray(posts) || posts.length !== 1 || posts[0].slug !== slug) {
    throw Error('No unique published match');
  }
  return posts[0];
}

async function stage(slug) {
  if (process.env.BLOG_IMPORT_DISABLED === '1') throw Error('Blog import paused');
  if (!isValidSlug(slug)) {
    throw Error(`Usage: npm run blog:stage -- article-slug (lowercase letters, digits, hyphens; max ${BLOG_LIMITS.MAX_SLUG_LENGTH} chars)`);
  }

  const rawPost = await fetchPostBySlug(slug);
  const dropped = new Set();
  const candidate = prepare(rawPost, dropped);
  const dest = 'content/blog/' + slug + '.json';
  const saved = JSON.stringify(candidate, null, 2) + '\n';

  if (fs.existsSync(dest)) {
    const current = fs.readFileSync(dest, 'utf8');
    if (current === saved) return console.log('No changes.');
    if (JSON.parse(current).id !== candidate.id) throw Error('Unexpected post ID for existing slug');
    console.warn('Changed existing article. Inspect the full diff before approval.');
  } else if (Math.abs(Date.parse(candidate.date + 'Z') - Date.now()) > 7 * 86400000) {
    console.warn('Date outside the last week. Check for backdating before approval.');
  }

  const categoryNames = candidate._embedded?.['wp:term']?.[0]?.map((t) => t.name) || [];
  console.log('Categories:', categoryNames.length ? categoryNames.join(', ') : `IDs [${rawPost.categories.join(', ')}]`);
  console.log('Author:', candidate._embedded?.author?.[0]?.name || '(not provided)');
  console.log('Yoast SEO title:', candidate.yoast_head_json?.title ? 'present' : 'absent');
  console.log('Featured image alt text:', candidate._embedded?.['wp:featuredmedia']?.[0]?.alt_text ? 'present' : 'absent');
  console.log('Verified FAQs extracted:', candidate.faq?.length || 0);
  console.log('Unapproved links removed:', dropped.size);
  if (dropped.size > 0) {
    console.log('Removed link URLs:', [...dropped]);
  }

  fs.mkdirSync('.blog-review', { recursive: true });
  fs.writeFileSync('.blog-review/' + slug + '.json', saved);
  console.log('Staged only. Review .blog-review/' + slug + '.json before copying into content/blog in a PR.');
}

if (require.main === module) {
  stage(process.argv[2]).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = {
  WP_POSTS_ENDPOINT,
  WP_EMBED_PARAM,
  WP_FIELDS_PARAM,
  readJsonWithLimit,
  fetchPostBySlug,
  stage,
};
