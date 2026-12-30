const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { Readable } = require('node:stream');
const {
  BLOG_LIMITS,
  ALLOWED_TAGS,
  APPROVED_CATEGORY_IDS,
  isValidSlug,
  prepare,
  cleanHTML,
  extractVerifiedFaqs,
  safeURL,
} = require('./blog-policy.cjs');
const { readJsonWithLimit, fetchPostBySlug } = require('./stage-blog.cjs');
const { formatBlogHtml, reconcileBlogFaqs } = require('../lib/blog-faq.js');
const {
  createWordPressClient,
  getWordPressPostCacheTag,
  WordPressFetchError,
} = require('../lib/wordpress-client.js');

function makeJsonResponse(body, { status = 200, headers = {} } = {}) {
  const text = typeof body === 'string' ? body : JSON.stringify(body);
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: new Headers({
      'content-type': 'application/json; charset=UTF-8',
      ...headers,
    }),
    body: Readable.from([Buffer.from(text, 'utf8')]),
  };
}

function makeWpPost(overrides = {}) {
  return {
    id: 100,
    slug: 'sample-book-guide',
    status: 'publish',
    date: '2026-12-20T10:00:00',
    modified: '2026-12-20T12:00:00',
    categories: [15],
    tags: [7],
    title: { rendered: 'Sample Book Editing Guide' },
    excerpt: { rendered: 'A guide to book editing.' },
    content: { rendered: '<p>Book editing advice for authors.</p><h2>Conclusion</h2><p>Edit wisely.</p>' },
    yoast_head_json: {
      title: 'Sample Book Editing Guide | SEO',
      description: 'Learn book editing fundamentals.',
      author: 'The Collingwood Press',
      robots: { index: 'noindex', follow: 'follow' },
    },
    _embedded: {
      author: [{}],
      'wp:featuredmedia': [{
        source_url: 'https://collingwoodblogs.hambonepublishers.com/wp-content/uploads/2026/12/sample.png',
        alt_text: 'Sample editing cover',
      }],
      'wp:term': [
        [{ id: 15, name: 'Book Editing', slug: 'editing-formatting', taxonomy: 'category' }],
        [{ id: 7, name: 'Editing', slug: 'editing', taxonomy: 'post_tag' }],
      ],
    },
    ...overrides,
  };
}

const sample = {
  id: 10,
  slug: 'writing-books',
  date: '2026-01-01T00:00:00',
  modified: '2026-01-01T00:00:00',
  title: { rendered: 'Writing books' },
  excerpt: { rendered: 'Book publishing' },
  categories: [1],
  content: { rendered: '<p>Book publishing guide</p>' },
};

test('shared blog limits match updated configuration', () => {
  assert.equal(BLOG_LIMITS.MAX_SLUG_LENGTH, 250);
  assert.equal(BLOG_LIMITS.MAX_CONTENT_LENGTH, 300_000);
  assert.equal(BLOG_LIMITS.MAX_API_RESPONSE_BYTES, 3_000_000);
  assert.equal(BLOG_LIMITS.API_TIMEOUT_MS, 30_000);
  assert.equal(BLOG_LIMITS.REVALIDATE_SECONDS, 60);
  assert.equal(BLOG_LIMITS.POSTS_PER_PAGE, 12);
  assert.ok(getWordPressPostCacheTag('a'.repeat(BLOG_LIMITS.MAX_SLUG_LENGTH)).length < 256);
  assert.ok(ALLOWED_TAGS.includes('details'));
  assert.ok(ALLOWED_TAGS.includes('summary'));
  assert.ok(ALLOWED_TAGS.includes('button'));
});

test('slug length boundary conditions (250 allowed, 251 rejected)', () => {
  const slug250 = 'a'.repeat(250);
  const slug251 = 'a'.repeat(251);
  assert.equal(isValidSlug(slug250), true);
  assert.equal(isValidSlug(slug251), false);
  assert.equal(prepare({ ...sample, slug: slug250 }).slug, slug250);
  assert.throws(() => prepare({ ...sample, slug: slug251 }));
});

test('HTML content length boundary conditions (300,000 allowed, 300,001 rejected)', () => {
  const prefix = '<p>Book publishing ';
  const suffix = '</p>';
  const body300k = prefix + 'x'.repeat(BLOG_LIMITS.MAX_CONTENT_LENGTH - prefix.length - suffix.length) + suffix;
  assert.equal(body300k.length, 300_000);
  assert.equal(prepare({ ...sample, content: { rendered: body300k } }).content.rendered.length, 300_000);

  const body300k1 = body300k + ' ';
  assert.equal(body300k1.length, 300_001);
  assert.throws(() => prepare({ ...sample, content: { rendered: body300k1 } }), /300000/);
});

test('reject off-topic content, unknown categories and malformed paths', () => {
  for (const change of [
    { slug: 'uk-casino' },
    { categories: [99] },
    { categories: [] },
    { slug: '../x' },
    { content: { rendered: '<p>Sports betting</p>' } },
    { title: { rendered: 'Bingo' } },
  ]) {
    assert.throws(() => prepare({ ...sample, ...change }));
  }
});

test('allow approved WordPress editorial categories', () => {
  for (const catId of [1, 13, 15, 16, 22]) {
    assert.ok(APPROVED_CATEGORY_IDS.has(catId));
    assert.equal(prepare({ ...sample, categories: [catId] }).id, sample.id);
  }
});

test('strip active markup, hidden styling and unapproved destinations', () => {
  const html = cleanHTML('<script>spam</script><script async src="https://embed.reddit.com/widgets.js"></script><iframe src="https://example.org"></iframe><a href="https://example.org" style="display:none">Text</a><p onclick="x">OK</p>');
  assert.equal(html, '<span>Text</span><p>OK</p>');
  for (const url of ['//example.org', 'https://www.thecollingwoodpress.com.example.org', 'javascript:void(0)']) {
    assert.equal(safeURL(url), '');
  }
  assert.equal(safeURL('/blogs/'), 'https://www.thecollingwoodpress.com/blogs/');
});

test('preserve safe details, summary, and forced-type button attributes', () => {
  const html = cleanHTML(
    '<details open class="wp-faq" style="color:red" data-x="1" aria-label="FAQ item"><summary aria-expanded="true" aria-controls="ans-1" onclick="evil()">Question?</summary><p>Answer.</p></details>' +
    '<details open="false"><summary>Closed?</summary><p>Still accessible.</p></details>' +
    '<button type="submit" formaction="https://evil.example" onclick="evil()" aria-expanded="false" aria-controls="panel-1" class="btn">Toggle</button>'
  );
  assert.match(html, /<details aria-label="FAQ item" open="open">/);
  assert.doesNotMatch(html, /wp-faq|style=|data-x=|onclick=|formaction=|evil/);
  assert.match(html, /<summary aria-expanded="true" aria-controls="ans-1">Question\?<\/summary>/);
  assert.match(html, /<details><summary>Closed\?<\/summary><p>Still accessible\.<\/p><\/details>/);
  assert.match(html, /<button aria-expanded="false" aria-controls="panel-1" type="button">Toggle<\/button>/);
});

test('convert JS-dependent accordion HTML into native details/summary preserving full Q&A', () => {
  const yoastFaq = '<div class="schema-faq wp-block-yoast-faq-block"><div class="schema-faq-section"><strong class="schema-faq-question">What is editing?</strong><p class="schema-faq-answer">Editing improves your book.</p></div></div>';
  assert.match(cleanHTML(yoastFaq), /<details><summary>What is editing\?<\/summary><div><p>Editing improves your book\.<\/p><\/div><\/details>/);

  const genericFaq = '<div class="faq-item"><button onclick="toggle()" type="submit">How long?</button><div class="faq-answer" style="display:none"><p>Four to eight weeks.</p></div></div>';
  assert.match(cleanHTML(genericFaq), /<details><summary>How long\?<\/summary><div><p>Four to eight weeks\.<\/p><\/div><\/details>/);

  const ariaAccordion = '<button aria-controls="faq-panel-1" aria-expanded="false">Cost?</button><div id="faq-panel-1" style="display:none"><p>$2,400 to $2,800.</p></div>';
  assert.match(cleanHTML(ariaAccordion), /<details><summary>Cost\?<\/summary><div><p>\$2,400 to \$2,800\.<\/p><\/div><\/details>/);
});

test('preserve visible FAQs and extract only verified FAQPage structured data', () => {
  const raw =
    '<p>Book publishing guide</p>' +
    '<h2><strong>FAQs</strong></h2>' +
    '<h3><strong>1. What does a ghostwriter do?</strong></h3>' +
    '<p>A ghostwriter writes your book.</p>' +
    '<script type="application/ld+json">' +
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What does a ghostwriter do?',
          acceptedAnswer: { '@type': 'Answer', text: 'A ghostwriter writes your book.' },
        },
        {
          '@type': 'Question',
          name: 'Unrelated hidden question not on page?',
          acceptedAnswer: { '@type': 'Answer', text: 'Should not be emitted.' },
        },
      ],
    }) +
    '</script>';

  const prepared = prepare({ ...sample, content: { rendered: raw } });
  assert.doesNotMatch(prepared.content.rendered, /<script/i);
  assert.match(prepared.content.rendered, /What does a ghostwriter do\?/);
  assert.match(prepared.content.rendered, /A ghostwriter writes your book\./);
  assert.deepEqual(prepared.faq, [
    { question: '1. What does a ghostwriter do?', answer: 'A ghostwriter writes your book.' },
  ]);
  assert.equal(extractVerifiedFaqs('<script type="application/ld+json">not json</script>', '<p>Safe</p>').length, 0);
});

test('preserve Yoast SEO (excluding noindex robots), author, alt_text, categories, and tags', () => {
  const prepared = prepare({
    ...sample,
    categories: [16],
    yoast_head_json: {
      title: 'Ghostwriter Guide',
      description: 'Learn how ghostwriting works for books.',
      og_title: 'Ghostwriter OG Title',
      og_description: 'Ghostwriter OG Description',
      og_image: [{
        url: 'http://collingwoodblogs.hambonepublishers.com/wp-content/uploads/2026/09/cover.png',
        width: 1200,
        height: 630,
        type: 'image/png',
      }],
      author: 'The Collingwood Press',
      robots: { index: 'noindex', follow: 'follow' },
      og_url: 'https://collingwoodblogs.hambonepublishers.com/ghostwriter/',
      og_site_name: 'My WordPress',
    },
    _embedded: {
      author: [{}],
      'wp:featuredmedia': [{
        source_url: 'https://collingwoodblogs.hambonepublishers.com/wp-content/uploads/2026/09/cover.png',
        alt_text: 'Ghostwriter reviewing a book manuscript',
      }],
      'wp:term': [
        [{ id: 16, name: 'Ghostwriting', slug: 'ghostwriting', taxonomy: 'category' }],
        [{ id: 9, name: 'Nonfiction', slug: 'nonfiction', taxonomy: 'post_tag' }],
      ],
    },
  });

  assert.equal(prepared.yoast_head_json.title, 'Ghostwriter Guide');
  assert.equal(
    prepared.yoast_head_json.og_image[0].url,
    'https://collingwoodblogs.hambonepublishers.com/wp-content/uploads/2026/09/cover.png'
  );
  assert.equal('robots' in prepared.yoast_head_json, false);
  assert.equal('og_url' in prepared.yoast_head_json, false);
  assert.equal('og_site_name' in prepared.yoast_head_json, false);
  assert.equal(prepared._embedded.author[0].name, 'The Collingwood Press');
  assert.equal(prepared._embedded['wp:featuredmedia'][0].alt_text, 'Ghostwriter reviewing a book manuscript');
  assert.equal(prepared._embedded['wp:term'][0][0].name, 'Ghostwriting');
  assert.equal(prepared._embedded['wp:term'][1][0].name, 'Nonfiction');
});

test('enforce API response size limit (3 MB) and timeout (30s)', async () => {
  const exactOk = JSON.stringify({ ok: true, pad: 'a'.repeat(BLOG_LIMITS.MAX_API_RESPONSE_BYTES - 20) });
  assert.equal(Buffer.byteLength(exactOk, 'utf8'), BLOG_LIMITS.MAX_API_RESPONSE_BYTES);
  const okRes = {
    headers: new Headers({ 'content-length': String(BLOG_LIMITS.MAX_API_RESPONSE_BYTES) }),
    body: Readable.from([Buffer.from(exactOk)]),
  };
  const parsed = await readJsonWithLimit(okRes, BLOG_LIMITS.MAX_API_RESPONSE_BYTES);
  assert.equal(parsed.ok, true);

  const overHeaderRes = {
    headers: new Headers({ 'content-length': String(BLOG_LIMITS.MAX_API_RESPONSE_BYTES + 1) }),
    body: Readable.from([Buffer.from('{}')]),
  };
  await assert.rejects(
    () => readJsonWithLimit(overHeaderRes, BLOG_LIMITS.MAX_API_RESPONSE_BYTES),
    /3000000 bytes/
  );

  const overStreamRes = {
    headers: new Headers(),
    body: Readable.from([Buffer.alloc(BLOG_LIMITS.MAX_API_RESPONSE_BYTES + 1, 'a')]),
  };
  await assert.rejects(
    () => readJsonWithLimit(overStreamRes, BLOG_LIMITS.MAX_API_RESPONSE_BYTES),
    /3000000 bytes/
  );

  const timeoutFetch = async () => {
    const err = new Error('The operation was aborted due to timeout');
    err.name = 'TimeoutError';
    throw err;
  };
  await assert.rejects(
    () => fetchPostBySlug('writing-books', { fetchImpl: timeoutFetch, timeoutMs: BLOG_LIMITS.API_TIMEOUT_MS }),
    /30000 ms/
  );
});

test('all published files match the sanitized schema and have unique IDs', () => {
  const ids = new Set();
  for (const file of fs.readdirSync('content/blog').filter(f => f.endsWith('.json'))) {
    const post = JSON.parse(fs.readFileSync('content/blog/' + file, 'utf8'));
    assert.equal(post.slug + '.json', file);
    assert.ok(!ids.has(post.id), file);
    ids.add(post.id);
    const prepared = prepare({ ...post, categories: [1] });
    assert.deepEqual(prepare({ ...prepared, categories: [1] }), prepared, file);
  }
  assert.ok(ids.size);
});

test('public blog routes use centralized sanitized WordPress service only', () => {
  for (const file of [
    'app/(site)/blogs/page.tsx',
    'app/(site)/blogs/[slug]/page.tsx',
    'app/(site)/blog/[slug]/page.tsx',
    'app/sitemap.ts',
  ]) {
    const source = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(source, /wp-json|rest_route|\bfetch\s*\(/i, file);
  }
  const wpWrapper = fs.readFileSync('lib/wordpress.ts', 'utf8');
  assert.match(wpWrapper, /server-only/);
  assert.match(fs.readFileSync('app/(site)/blogs/page.tsx', 'utf8'), /export const revalidate = 60/);
  assert.match(fs.readFileSync('app/(site)/blogs/[slug]/page.tsx', 'utf8'), /export const revalidate = 60/);
  assert.match(fs.readFileSync('app/sitemap.ts', 'utf8'), /export const revalidate = 60/);
  assert.match(fs.readFileSync('lib/approved-blog.ts', 'utf8'), /Duplicate approved blog post ID/);
});

test('prepare rejects unpublished/draft posts and extracts Yoast FAQ block Q&A', () => {
  assert.throws(() => prepare({ ...sample, status: 'draft' }), /status rejected/i);
  assert.throws(() => prepare({ ...sample, status: 'private' }), /status rejected/i);

  const yoastBlock =
    '<p>Book editing guide</p>' +
    '<div class="schema-faq wp-block-yoast-faq-block">' +
    '<div class="schema-faq-section">' +
    '<strong class="schema-faq-question">What is copy editing?</strong>' +
    '<p class="schema-faq-answer">Polishing grammar and consistency in your book.</p>' +
    '</div></div>';

  const prepared = prepare({ ...sample, status: 'publish', content: { rendered: yoastBlock } });
  assert.match(prepared.content.rendered, /<details><summary>What is copy editing\?<\/summary>/);
  assert.deepEqual(prepared.faq, [
    {
      question: 'What is copy editing?',
      answer: 'Polishing grammar and consistency in your book.',
    },
  ]);
});

test('prepare turns standard WordPress FAQ sections into accordions and merges ACF FAQs once', () => {
  const rawContent =
    '<p>Book publishing guide.</p>' +
    '<h2>FAQs</h2>' +
    '<h3>1. What is a revised edition?</h3><p>A book updated after publication.</p>' +
    '<h3>2. Should I change the cover?</h3><p>A new cover helps distinguish editions.</p>';
  const prepared = prepare({
    ...sample,
    content: { rendered: rawContent },
    acf: {
      faqs: [
        { question: '1. What is a revised edition?', answer: 'Duplicate should be removed.' },
        { faq_question: 'Can FAQs be removed?', faq_answer: 'Yes, the API response is the source of truth.' },
      ],
    },
  });

  assert.deepEqual(prepared.faq, [
    { question: '1. What is a revised edition?', answer: 'A book updated after publication.' },
    { question: '2. Should I change the cover?', answer: 'A new cover helps distinguish editions.' },
    { question: 'Can FAQs be removed?', answer: 'Yes, the API response is the source of truth.' },
  ]);
  assert.match(prepared.content.rendered, /<details><summary>1\. What is a revised edition\?<\/summary>/);
  assert.match(prepared.content.rendered, /<summary>2\. Should I change the cover\?<\/summary>/);

  const removed = prepare({
    ...sample,
    content: { rendered: '<p>Book publishing guide without FAQs.</p>' },
  });
  assert.equal(removed.faq, undefined);
});

test('updated WordPress FAQ payload replaces changed answers and removes deleted FAQs', async () => {
  let state = 'initial';
  const mockFetch = async () => {
    const content = state === 'removed'
      ? '<p>Book publishing guidance.</p>'
      : `<p>Book publishing guidance.</p><h2>FAQs</h2><h3>What does the edition update include?</h3><p>${state === 'changed' ? 'The revised text, cover, and metadata.' : 'The revised text and cover.'}</p>`;
    return makeJsonResponse([
      makeWpPost({
        slug: 'faq-sync-test',
        content: { rendered: content },
      }),
    ]);
  };
  const wp = createWordPressClient({ fetchImpl: mockFetch });

  const initial = await wp.fetchPostBySlug('faq-sync-test');
  assert.equal(initial.faq[0].answer, 'The revised text and cover.');

  state = 'changed';
  const changed = await wp.fetchPostBySlug('faq-sync-test');
  assert.equal(changed.faq[0].answer, 'The revised text, cover, and metadata.');

  state = 'removed';
  const removed = await wp.fetchPostBySlug('faq-sync-test');
  assert.equal(removed.faq, undefined);
});

test('wordpress client handles publishing, updates, drafts, deletions, outages, and pagination', async () => {
  let state = 'initial';
  const calls = [];

  const mockFetch = async (url, init) => {
    calls.push({ url, revalidate: init?.next?.revalidate });
    const parsed = new URL(url);
    const slug = parsed.searchParams.get('slug');
    const page = parsed.searchParams.get('page');

    if (state === 'outage') {
      return makeJsonResponse({ message: 'down' }, { status: 503 });
    }
    if (state === 'timeout') {
      const err = new Error('timeout');
      err.name = 'TimeoutError';
      throw err;
    }
    if (state === 'oversized') {
      return makeJsonResponse([], {
        headers: { 'content-length': String(BLOG_LIMITS.MAX_API_RESPONSE_BYTES + 10) },
      });
    }

    if (slug === 'brand-new-book-post') {
      if (state === 'deleted') return makeJsonResponse([]);
      if (state === 'draft') return makeJsonResponse([makeWpPost({ slug, status: 'draft' })]);
      if (state === 'updated') {
        return makeJsonResponse([
          makeWpPost({
            id: 201,
            slug,
            content: {
              rendered: '<p>Updated book guide.</p><h2>FAQs</h2><h3>1. New question?</h3><p>New answer.</p>',
            },
          }),
        ]);
      }
      return makeJsonResponse([makeWpPost({ id: 201, slug })]);
    }

    if (slug === 'never-existed') {
      return makeJsonResponse([]);
    }

    if (page === '99') {
      return makeJsonResponse({ code: 'rest_post_invalid_page_number' }, { status: 400 });
    }

    if (page === '1') {
      return makeJsonResponse([makeWpPost({ id: 201, slug: 'brand-new-book-post' })], {
        headers: { 'x-wp-total': '13', 'x-wp-totalpages': '2' },
      });
    }
    if (page === '2') {
      return makeJsonResponse([makeWpPost({ id: 202, slug: 'second-page-book-post' })], {
        headers: { 'x-wp-total': '13', 'x-wp-totalpages': '2' },
      });
    }
    return makeJsonResponse([]);
  };

  const wp = createWordPressClient({ fetchImpl: mockFetch });

  // 1. Listing & pagination
  const list1 = await wp.fetchBlogPosts(1, 12);
  assert.equal(list1.posts.length, 1);
  assert.equal(list1.total, 13);
  assert.equal(list1.totalPages, 2);
  assert.equal(calls[0].revalidate, 60);

  const outOfRange = await wp.fetchBlogPosts(99, 12);
  assert.equal(outOfRange.outOfRange, true);
  assert.equal(outOfRange.posts.length, 0);

  // 2. New slug fetched & cached
  const initialPost = await wp.fetchPostBySlug('brand-new-book-post');
  assert.equal(initialPost.id, 201);
  assert.equal(initialPost.yoast_head_json.robots, undefined);

  // 3. Updated content & FAQs reflected automatically
  state = 'updated';
  const updatedPost = await wp.fetchPostBySlug('brand-new-book-post');
  assert.match(updatedPost.content.rendered, /New question\?/);

  // 4. Temporary outage serves last-known-good cache (never treats as deletion)
  state = 'outage';
  const cachedDuringOutage = await wp.fetchPostBySlug('brand-new-book-post');
  assert.equal(cachedDuringOutage.id, 201);
  const listDuringOutage = await wp.fetchBlogPosts(1, 12);
  assert.equal(listDuringOutage.fromStaleCache, true);
  assert.equal(listDuringOutage.posts.length, 1);

  // 5. Uncached slug during outage throws WordPressFetchError (not null / misleading 404)
  await assert.rejects(
    () => wp.fetchPostBySlug('uncached-slug-outage'),
    (err) => err instanceof WordPressFetchError && err.isTransient === true
  );

  // 6. Timeout and oversized response rejected cleanly
  state = 'timeout';
  await assert.rejects(() => wp.fetchPostBySlug('timeout-slug'), /30000 ms/);
  state = 'oversized';
  await assert.rejects(() => wp.fetchPostBySlug('oversized-slug'), /3000000 bytes/);

  // 7. Draft posts are rejected and never returned
  state = 'draft';
  assert.equal(await wp.fetchPostBySlug('brand-new-book-post'), null);

  // 8. Confirmed deletion returns null and evicts stale cache
  state = 'initial';
  assert.equal((await wp.fetchPostBySlug('brand-new-book-post')).id, 201);
  state = 'deleted';
  assert.equal(await wp.fetchPostBySlug('brand-new-book-post'), null);
  state = 'outage';
  await assert.rejects(() => wp.fetchPostBySlug('brand-new-book-post'), WordPressFetchError);

  // 9. Multi-page full collection & slugs
  state = 'initial';
  const slugs = await wp.fetchAllBlogSlugs();
  assert.deepEqual(slugs, ['brand-new-book-post', 'second-page-book-post']);

  // 10. Malformed slug never hits WordPress
  const beforeMalformed = calls.length;
  assert.equal(await wp.fetchPostBySlug('../bad-slug'), null);
  assert.equal(calls.length, beforeMalformed);
});

test('fetchRelatedPosts prioritizes category, excludes current post, caps at 3, falls back to recent', async () => {
  const current = makeWpPost({ id: 1, slug: 'current-book', categories: [15], categoryIds: [15] });
  const catMatch = makeWpPost({ id: 2, slug: 'same-category-book', categories: [15] });
  const recent1 = makeWpPost({ id: 3, slug: 'recent-book-1', categories: [16] });
  const recent2 = makeWpPost({ id: 4, slug: 'recent-book-2', categories: [14] });
  const recent3 = makeWpPost({ id: 5, slug: 'recent-book-3', categories: [13] });

  const mockFetch = async (url) => {
    const parsed = new URL(url);
    if (parsed.searchParams.get('categories') === '15') {
      return makeJsonResponse([current, catMatch]);
    }
    return makeJsonResponse([current, recent1, recent2, recent3]);
  };

  const wp = createWordPressClient({ fetchImpl: mockFetch });
  const related = await wp.fetchRelatedPosts(current, 3);
  assert.equal(related.length, 3);
  assert.deepEqual(
    related.map((p) => p.slug),
    ['same-category-book', 'recent-book-1', 'recent-book-2']
  );
});

test('formatBlogHtml preserves complete FAQ sections without removal or truncation', () => {
  const html =
    '<p><strong>TL;DR</strong></p><p>Summary paragraph.</p>' +
    '<h2><strong>Conclusion</strong></h2><p>Final thoughts.</p>' +
    '<h2><strong>FAQs</strong></h2>' +
    '<h3><strong>1. What is a developmental edit?</strong></h3><p>Big-picture editing.</p>' +
    '<h3><strong>2. What\u2019s the cost?</strong></h3><p>Usually $2,400 to $2,800.</p>';

  const formatted = formatBlogHtml(html);
  assert.match(formatted, /blog-tldr-inline/);
  assert.match(formatted, /Summary paragraph\./);
  assert.match(formatted, /Conclusion/);
  assert.match(formatted, /FAQs/);
  assert.match(formatted, /1\. What is a developmental edit\?/);
  assert.match(formatted, /Big-picture editing\./);
  assert.match(formatted, /2\. What\u2019s the cost\?/);
  assert.match(formatted, /Usually \$2,400 to \$2,800\./);
});

test('reconcileBlogFaqs handles HTML-only, post.faq-only, both sources without duplicates, and partial overlap', () => {
  // 1. HTML-only (no post.faq array)
  const htmlOnly = reconcileBlogFaqs(
    undefined,
    '<h2>FAQs</h2><h3>1. Question A?</h3><p>Answer A.</p>'
  );
  assert.equal(htmlOnly.inHtmlFaqs.length, 0);
  assert.equal(htmlOnly.fallbackFaqs.length, 0);
  assert.equal(htmlOnly.schemaFaqs.length, 0);

  // 2. post.faq-only (fallback rendered)
  const faqOnly = reconcileBlogFaqs(
    [{ question: 'What is editing?', answer: 'Improving a manuscript.' }],
    '<h2>Conclusion</h2><p>That is all.</p>'
  );
  assert.equal(faqOnly.inHtmlFaqs.length, 0);
  assert.deepEqual(faqOnly.fallbackFaqs, [{ question: 'What is editing?', answer: 'Improving a manuscript.' }]);
  assert.equal(faqOnly.schemaFaqs.length, 1);

  // 3. Both sources containing the same Q&A (curly vs straight apostrophe) -> zero duplicates
  const bothSame = reconcileBlogFaqs(
    [
      { question: "What's a ghostwriter?", answer: 'A writer for hire.' },
      { question: 'Is ghostwriting legal?', answer: 'Yes, for books.' },
    ],
    '<h2><strong>FAQs</strong></h2><h3><strong>1. What\u2019s a ghostwriter?</strong></h3><p>A writer for hire.</p><h3><strong>2. Is ghostwriting legal?</strong></h3><p>Yes, for books.</p>'
  );
  assert.equal(bothSame.inHtmlFaqs.length, 2);
  assert.equal(bothSame.fallbackFaqs.length, 0);
  assert.equal(bothSame.schemaFaqs.length, 2);

  // 4. Partial overlap -> only missing entry falls back
  const partial = reconcileBlogFaqs(
    [
      { question: 'Question One?', answer: 'Answer One.' },
      { question: 'Question Two?', answer: 'Answer Two.' },
    ],
    '<h2>FAQs</h2><h3>1. Question One?</h3><p>Answer One.</p>'
  );
  assert.equal(partial.inHtmlFaqs.length, 1);
  assert.deepEqual(partial.fallbackFaqs, [{ question: 'Question Two?', answer: 'Answer Two.' }]);
  assert.equal(partial.schemaFaqs.length, 2);
});

test('approved reference articles contain complete Conclusion and all 5 FAQs without duplicates', () => {
  const expected = [
    { slug: 'developmental-edit', minLen: 27000 },
    { slug: 'what-is-a-ghostwriter', minLen: 21000 },
  ];
  for (const { slug, minLen } of expected) {
    const post = JSON.parse(fs.readFileSync('content/blog/' + slug + '.json', 'utf8'));
    assert.ok(post.content.rendered.length >= minLen, slug);
    assert.ok(post.content.rendered.length <= BLOG_LIMITS.MAX_CONTENT_LENGTH, slug);
    const conclusionIdx = post.content.rendered.search(/<h2[^>]*>(?:<[^>]+>)*\s*Conclusion/i);
    const faqIdx = post.content.rendered.search(/<h2[^>]*>(?:<[^>]+>)*\s*FAQs?/i);
    assert.ok(conclusionIdx >= 0 && faqIdx > conclusionIdx, `${slug}: FAQs should follow Conclusion`);
    assert.equal(post.faq.length, 5, slug);
    const formatted = formatBlogHtml(post.content.rendered);
    const reconciled = reconcileBlogFaqs(post.faq, formatted);
    assert.equal(reconciled.inHtmlFaqs.length, 5, slug);
    assert.equal(reconciled.fallbackFaqs.length, 0, slug);
    assert.equal(reconciled.schemaFaqs.length, 5, slug);
  }
});
