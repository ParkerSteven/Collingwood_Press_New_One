# Publishing a Collingwood article

## Live WordPress CMS synchronization (authorized architecture)

Following explicit project-owner authorization, WordPress
(`https://collingwoodblogs.hambonepublishers.com/`) is now the live source of
truth for published blog posts, synchronized automatically via the centralized
server-only service in `lib/wordpress.ts` (backed by `lib/wordpress-client.js`
and `scripts/blog-policy.cjs`).

```text
WordPress CMS -> WP REST API (status=publish) -> Server-side validation &
sanitize-html -> Next.js Data Cache (revalidate: 60s) -> /blogs/, /blogs/[slug]/,
metadata, related posts, and /sitemap.xml
```

- **Time-based revalidation is request-driven:** Next.js refreshes cached blog
  responses after `60` seconds on subsequent incoming requests (it does not
  guarantee an exact wall-clock 60-second publishing deadline).
- **Dynamic slugs:** `dynamicParams = true` allows newly published WordPress
  slugs to render immediately without rebuilding or manual route generation.
- **Drafts, unpublishes, and deletions:** Only `status=publish` posts are
  requested and accepted (`prepare()` rejects any non-`publish` status).
  Confirmed deletions/unpublishes immediately evict the slug from the
  last-known-good cache and return `404` (`notFound()`).
- **Outage resilience:** Temporary API failures (timeouts, network errors,
  HTTP `429`/`5xx`) never treat a post as deleted. Cached data is served when
  available; uncached slug requests throw `WordPressFetchError` and render
  `app/(site)/blogs/[slug]/error.tsx` instead of a misleading `404`.
- **Historical backup preserved:** `content/blog/*.json` and
  `lib/approved-blog.ts` remain intact in Git as a reviewed historical backup
  and rollback source. Do not delete them.

## Security controls retained

- **Single CMS entry point:** Only `lib/wordpress.ts` (via
  `lib/wordpress-client.js`) and the offline `scripts/stage-blog.cjs` utility
  contact the fixed, trusted WordPress origin
  `https://collingwoodblogs.hambonepublishers.com`. Public route files never
  call `wp-json` or raw `fetch()` directly.
- **Zero credentials in browser:** All WordPress requests execute strictly on
  the server with no client-side secrets.
- **Strict validation & allowlists:**
  - Approved category IDs only: `1`, `13`, `14`, `15`, `16`, `17`, `18`, `19`,
    `20`, `21`, `22`.
  - Trusted external link hostname allowlist (untrusted links are stripped to
    plain text).
  - Trusted image host allowlist (`collingwoodblogs.hambonepublishers.com`).
  - Spam keyword, topic relevance, and non-Latin ratio checks.
- **HTML sanitization (`sanitize-html`):**
  - Preserves all safe editorial tags plus `<details>`, `<summary>`, and
    `<button>` (forced `type="button"`).
  - Blocks `<script>`, `<iframe>`, inline JS, event handlers, `javascript:` and
    protocol-relative URLs, arbitrary `class`/`style`/`data-*`, and hidden spam.
  - Converts supported JavaScript-dependent FAQ/accordion structures (Yoast FAQ
    blocks, `.accordion-item`/`.faq-item`, `button[aria-controls]` panels) into
    native `<details>`/`<summary>` HTML.
- **SEO & FAQ safety:**
  - Strips Yoast `robots` (`noindex`), `og_url`, `og_site_name`, and raw
    `schema`; upgrades `http://` to `https://` strictly on the trusted media host.
  - `lib/blog-faq.js` reconciles `post.content.rendered` and `post.faq` so
    visible HTML FAQs are preserved, `post.faq`-only entries render safely after
    the Conclusion, duplicates are suppressed, and `FAQPage` JSON-LD only emits
    accessible Q&A pairs.
  - Note: If a WordPress FAQ plugin stores FAQs outside `content.rendered` and
    does not expose them through the REST API (`acf`/`meta`/inline `FAQPage`
    JSON-LD), expose them via a read-only WP REST field before they can sync.

## Shared limits (`BLOG_LIMITS` in `scripts/blog-policy.cjs`)

| Configuration | Value |
|---|---|
| Maximum blog slug length | 250 characters |
| Maximum blog HTML content length | 300,000 characters |
| Maximum WordPress API response size | 3,000,000 bytes (3 MB) |
| WordPress API request timeout | 30,000 ms (30 s) |
| Cache revalidation interval | 60 seconds |
| Blogs per listing page | 12 |
| Bounded collection pagination | Up to 10 pages (1,000 posts) |

Oversized responses and articles are rejected with explicit error messages and
are never silently truncated.

## Optional local backup staging CLI

You can still snapshot an individual published post locally for backup or diff
inspection:

```bash
npm run blog:stage -- article-slug
```

Set `BLOG_IMPORT_DISABLED=1` to pause staging.

## Rollback procedure (revert to Git-reviewed static snapshots)

Because `content/blog/*.json` and `lib/approved-blog.ts` are preserved intact:

1. Switch imports in `app/(site)/blogs/page.tsx`,
   `app/(site)/blogs/[slug]/page.tsx`, and `app/sitemap.ts` back from
   `@/lib/wordpress` to `approvedPosts` from `@/lib/approved-blog`.
2. Remove `export const revalidate = 60;` and restore the static-only test in
   `scripts/blog.test.cjs` (or simply `git revert` the live-sync commit).
3. Run `npm run test:blog`, `npm run lint`, and `npm run build`, then redeploy.
