// Public server-only routes read reviewed Git content. Never fall back to the CMS.
import { approvedPosts } from "@/lib/approved-blog";
import updates from "@/content/reviewed-updates.json";
import { cache } from 'react';
import {
  BLOG_LIMITS,
  WordPressFetchError,
  type WordPressPost,
  type WordPressSitemapEntry,
  type BlogListResult,
  type BlogFaqItem,
  type WordPressTerm,
  type WordPressAuthor,
  type WordPressFeaturedMedia,
  type YoastHeadJson,
} from '@/lib/wordpress-client';

if (typeof window !== 'undefined') {
  throw new Error('lib/wordpress.ts is server-only and must not run in the browser.');
}


export const BLOG_REVALIDATE_SECONDS: number = BLOG_LIMITS.REVALIDATE_SECONDS;
export const BLOGS_PER_PAGE: number = BLOG_LIMITS.POSTS_PER_PAGE;

export {
  WordPressFetchError,
  type WordPressPost,
  type WordPressSitemapEntry,
  type BlogListResult,
  type BlogFaqItem,
  type WordPressTerm,
  type WordPressAuthor,
  type WordPressFeaturedMedia,
  type YoastHeadJson,
};

// Preserve the December migration's edits without duplicating unchanged article bodies.
// For a new article, stage and review one JSON in content/blog/. For an edit,
// replace the full JSON there and remove its migration entry in the same PR.
// To withdraw an article remove it from both sources. Redeploy after review.
const bySlug = new Map<string, WordPressPost>(approvedPosts.map(p => [p.slug, p]));
const revisions = updates as Record<string, { baseModified: string | null; fields: Partial<WordPressPost> }>;
for (const [slug, revision] of Object.entries(revisions)) {
  const base = bySlug.get(slug);
  if ((base?.modified ?? null) !== revision.baseModified) {
    throw new Error('Review the migration entry for ' + slug);
  }
  const post = { ...base, ...revision.fields };
  if (post.slug !== slug || !post.id || !post.title?.rendered || !post.content?.rendered ||
      !post.excerpt || !post.date || !post.modified || !post._embedded || post.status !== 'publish') {
    throw new Error('Invalid approved article ' + slug);
  }
  bySlug.set(slug, post as WordPressPost);
}
const posts = Array.from(bySlug.values()).sort((a, b) =>
  b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug)
);
if (!posts.length || new Set(posts.map(p => p.id)).size !== posts.length) {
  throw new Error('Empty blog or duplicate approved article ID');
}

export const fetchBlogPosts = cache(async (page = 1, perPage: number = BLOGS_PER_PAGE): Promise<BlogListResult> => {
  page = Number.isSafeInteger(page) && page > 0 ? page : 1;
  perPage = Number.isSafeInteger(perPage) && perPage > 0 ? Math.min(100, perPage) : BLOGS_PER_PAGE;
  const totalPages = Math.ceil(posts.length / perPage);
  return {
    posts: posts.slice((page - 1) * perPage, page * perPage),
    page, perPage, total: posts.length, totalPages,
    outOfRange: page > totalPages, fromStaleCache: false,
  };
});

export const fetchPostBySlug = cache(async (slug: string): Promise<WordPressPost | null> =>
  bySlug.get(slug) ?? null
);

export async function fetchRecentPosts(excludeSlug = '', limit = 3): Promise<WordPressPost[]> {
  return posts.filter(p => p.slug !== excludeSlug).slice(0, limit);
}

export async function fetchRelatedPosts(post: WordPressPost, limit = 3): Promise<WordPressPost[]> {
  const score = (p: WordPressPost) =>
    p.categoryIds?.some(id => post.categoryIds?.includes(id)) ? 2 :
    p.tagIds?.some(id => post.tagIds?.includes(id)) ? 1 : 0;
  return posts.filter(p => p.id !== post.id).sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export async function fetchAllBlogSlugs(): Promise<string[]> {
  return posts.map(p => p.slug);
}

export async function fetchAllPublishedPosts(): Promise<WordPressPost[]> {
  return posts.slice();
}

export async function fetchSitemapPosts(): Promise<WordPressSitemapEntry[]> {
  return posts.map(({ id, slug, date, modified, categoryIds }) =>
    ({ id, slug, date, modified, categoryIds: categoryIds ?? [], status: 'publish' }));
}
