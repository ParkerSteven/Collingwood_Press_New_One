# Publishing a Collingwood article

## Live WordPress CMS synchronization (authorized architecture)

Following explicit project-owner authorization, WordPress
(`https://collingwoodblogs.hambonepublishers.com/`) is now the live source of
truth for published blog posts, synchronized automatically via the centralized
server-only service in `lib/wordpress.ts` (backed by `lib/wordpress-client.js`
and `scripts/blog-policy.cjs`).

```text
WordPress CMS -> WP REST API (status=publish) -> Server-side validation &
sanitize-html -> tagged Next.js Data Cache (revalidate: 60s) -> /blogs/,
/blogs/[slug]/, metadata, related posts, and /sitemap.xml
```

- **WordPress endpoint:** `https://collingwoodblogs.hambonepublishers.com/wp-json/wp/v2/posts`.
  The server-side client requests post content, featured media, terms, Yoast
  metadata, and the optional `faq`, `faqs`, `acf`, and `meta` REST fields.
- **Automatic webhook invalidation:** Configure a WordPress post create/update/
  trash/status-change webhook to `POST
  https://www.thecollingwoodpress.com/api/wordpress/revalidate/`. Send the
  current post slug as `{"slug":"article-slug"}` (or `{"post":{"slug":"article-slug"}}`)
  and set `Authorization: Bearer <WORDPRESS_REVALIDATION_SECRET>`. Set that
  secret as a server-only environment variable on the Next.js hosting
  environment; use a long random value and never expose it to browser code.
  The handler invalidates the post, blog listing, all tagged WordPress data,
  and `/sitemap.xml`. The same hook should fire for unpublishing and deletion
  so previously cached pages are invalidated and the route can return `404`.
- **Time-based fallback:** Next.js Data Cache and the article, listing, and
  sitemap route caches revalidate every `60` seconds on the next request.
  This is a fallback if the webhook is unavailable, not an exact wall-clock
  publishing deadline.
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
  - FAQ Q&A is read from standard FAQ headings in `content.rendered`, inline
    Yoast FAQ blocks/FAQPage data, or exposed `faq`/`faqs`/`acf`/`meta` fields.
    Standard question headings are rendered as the article's native
    `<details>/<summary>` accordions; field-only FAQs use the existing FAQ
    accordion section.
  - The rendered FAQ data is deduplicated and is the sole source for the
    separate FAQPage JSON-LD. Removing FAQs from the current published REST
    response removes both visible FAQ entries and their schema. BreadcrumbList
    and BlogPosting remain separate.
  - If a WordPress FAQ plugin stores FAQs outside `content.rendered`, register
    its fields for the public post REST response (for example ACF REST support
    or a read-only `faq` field) so the server client can retrieve them.

## Deployment checklist

1. Add `WORDPRESS_REVALIDATION_SECRET` to the Next.js hosting environment. The
   same secret must be configured as the webhook's Bearer token.
2. Configure the WordPress webhook for published post edits and publish,
   unpublish, trash, and delete status changes. Send a POST JSON body with the
   post's current slug and do not follow redirects to a different host.
3. Confirm the hosting platform supports Next.js 14 route handlers,
   `revalidateTag`, `revalidatePath`, and persistent ISR/Data Cache. If a
   separate CDN caches HTML beyond Next.js, configure it to honor purge/
   revalidation responses or set its HTML TTL no longer than the 60-second
   fallback.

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
