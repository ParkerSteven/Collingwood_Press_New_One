# Publishing a Collingwood article

WordPress is an editorial source only. Visitors, metadata, and the sitemap all use
`content/blog/*.json` from the deployed Git commit. WordPress edits or deletions
never replace the currently published copy automatically. Uploaded images still use
their approved WordPress URLs. A change to the image bytes at those URLs is outside
this control.

## Current workflow (Git-reviewed publishing)

1. In a clean branch run `npm ci` and `npm run blog:stage -- article-slug`.
   The importer requests one published record (`status=publish`), never a batch,
   with `_embed=wp:featuredmedia,wp:term,author` and `yoast_head_json`. It has no
   write credentials. Set `BLOG_IMPORT_DISABLED=1` in the importer's environment
   to pause staging. There is no background sync or webhook to disable.
2. Review `.blog-review/article-slug.json` as text. Confirm the author, categories,
   Yoast SEO fields, full article body, FAQs, image sources/alt text, links, date,
   and ID. Check changes against the current file in `content/blog/`. Unapproved
   external links are converted to plain text. To keep a legitimate citation, review
   its destination and add the exact hostname to `scripts/blog-policy.cjs` before
   staging again.
3. Copy the checked file into `content/blog/` and open a pull request. Run
   `npm run test:blog`, `npm run lint`, and `npm run build`. Verify the preview
   including the article, FAQs, recent posts, listing, and sitemap. A trusted
   reviewer should approve the actual diff. Require PR review on the production
   branch in GitHub for enforced separation. Never give WordPress a GitHub token
   or deploy hook.
4. Merge only reviewed changes. To withdraw a post, remove its JSON in a PR and
   redeploy. Revert the content commit to restore a previous revision. Check both
   `/blogs/:slug/` and `/blog/:slug/` URL variants, caches, sitemap, and search
   results after removal.

## Updated importer limits (`BLOG_LIMITS` in `scripts/blog-policy.cjs`)

| Configuration | Previous limit | Current limit |
|---|---|---|
| Maximum blog slug length | 180 characters | 250 characters |
| Maximum blog HTML content length | 250,000 characters | 300,000 characters |
| Maximum WordPress API response size | 1,500,000 bytes (1.5 MB) | 3,000,000 bytes (3 MB) |
| WordPress API request timeout | 15,000 ms (15 s) | 30,000 ms (30 s) |

Oversized responses and articles are rejected with explicit error messages and
are never silently truncated.

## HTML sanitization and FAQ support

- Preserves all existing safe editorial HTML tags and additionally supports
  `<details>`, `<summary>`, and `<button>` (with `type` forced to `"button"`).
- Allows `open` on `<details>`, `disabled` on `<button>`, `scope` on `<th>`, and
  safe `aria-label`, `aria-labelledby`, `aria-expanded`, and `aria-controls`
  attributes. Arbitrary classes, inline styles, `data-*` attributes, scripts,
  iframes, event handlers, and unsafe URLs remain blocked.
- Converts supported JavaScript-dependent FAQ/accordion structures (Yoast FAQ
  blocks, `.accordion-item`/`.faq-item` containers, and `button[aria-controls]`
  panels) into native `<details>`/`<summary>` elements before sanitization so FAQ
  content stays visible and functional without WordPress JavaScript.
- Extracts verified `FAQPage` Q&A pairs from inline `application/ld+json` blocks
  into the JSON `faq` field **only** when each question appears visibly in the
  sanitized HTML. Raw `<script>` tags are always stripped. Next.js safely emits
  the `FAQPage` JSON-LD only for visible questions and answers.

## Preserved metadata and approved WordPress categories

- Preserves allowlisted Yoast SEO fields (`title`, `description`, `og_title`,
  `og_description`, `og_image`, `twitter_title`, `twitter_description`, `author`),
  featured image `alt_text`, author metadata (with fallback to
  `yoast_head_json.author` when `/users` is restricted), categories, and tags.
- Intentionally omits Yoast `robots` (the WordPress subdomain emits `noindex`),
  `og_url`, `og_site_name`, and raw `schema` so production SEO is never polluted
  by the CMS subdomain. Upgrades `http://` to `https://` strictly for Yoast
  `og_image` URLs on `collingwoodblogs.hambonepublishers.com`.
- Approved WordPress category IDs in `scripts/blog-policy.cjs`:
  `1` (Uncategorized), `13` (Book Publishing), `14` (Book Marketing),
  `15` (Book Editing), `16` (Ghostwriting), `17` (Audiobook Production),
  `18` (Book Design & Formatting), `19` (Publishing Industry Insights),
  `20` (Author Branding), `21` (Writing Tips), `22` (Seasonal Reads).

## Synchronization note

The initial snapshot contains 76 pre-incident publishing slugs in
`content/blog/`. Human review in Git remains the publication gate. Any move to
automatic live WordPress synchronization (e.g., server-side fetch with 60s ISR or
signed draft-PR automation) requires explicit security and editorial approval.
