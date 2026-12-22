# Publishing a Collingwood article

WordPress is an editorial source only. Visitors, metadata and the sitemap all use
content/blog/*.json from the deployed Git commit. WordPress edits or deletions
never replace the currently published copy. Uploaded images still use their
approved WordPress URLs. A change to the image bytes at those URLs is outside this control.

1. In a clean branch run npm ci and npm run blog:stage -- article-slug.
   The importer requests one published record, never a batch. It has no write
   credentials. Set BLOG_IMPORT_DISABLED=1 in the importer's environment to
   stop staging. There is no background sync or webhook to disable.
2. Review .blog-review/article-slug.json as text. Confirm the author separately,
   inspect the full article, image sources, links, date and ID. Check changes
   against the current file. Unapproved links are converted to plain text.
   To keep a legitimate citation, review its destination and update the exact
   hostname in scripts/blog-policy.cjs before staging again.
3. Copy the checked file into content/blog/ and open a pull request. Run
   npm run test:blog and npm run build. Verify the preview including the
   article, recent posts, listing and sitemap. A trusted reviewer should approve
   the actual diff. Require PR review on the production branch in GitHub for
   enforced separation. Never give WordPress a GitHub token or deploy hook.
4. Merge only reviewed changes. To withdraw a post remove its JSON in a PR
   and redeploy. Revert the content commit to restore a previous revision.
   Check both blog URL variants, caches, sitemap and search results after removal.

The initial set contains the 76 pre-incident publishing slugs matched to the
production sitemap and filtered through the importer policy. Review in preview
before promotion. The category ID is currently 1 (Uncategorized). This is
only a consistency check. Human review in Git is the publication gate.
No external AI services, email notifications or automatic publishing are used.
