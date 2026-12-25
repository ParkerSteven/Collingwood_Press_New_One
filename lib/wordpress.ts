// Server-only centralized WordPress CMS service for all public blog routes.
// Never import this module into Client Components.
import { cache } from 'react';
import {
  BLOG_LIMITS,
  createWordPressClient,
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

const client = createWordPressClient();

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

export const fetchBlogPosts = cache(
  async (page = 1, perPage: number = BLOGS_PER_PAGE): Promise<BlogListResult> =>
    client.fetchBlogPosts(page, perPage)
);

export const fetchPostBySlug = cache(
  async (slug: string): Promise<WordPressPost | null> =>
    client.fetchPostBySlug(slug)
);

export async function fetchRecentPosts(
  excludeSlug = '',
  limit = 3
): Promise<WordPressPost[]> {
  return client.fetchRecentPosts(excludeSlug, limit);
}

export async function fetchRelatedPosts(
  post: WordPressPost,
  limit = 3
): Promise<WordPressPost[]> {
  return client.fetchRelatedPosts(post, limit);
}

export async function fetchAllBlogSlugs(): Promise<string[]> {
  return client.fetchAllBlogSlugs();
}

export async function fetchAllPublishedPosts(maxPages?: number): Promise<WordPressPost[]> {
  return client.fetchAllPublishedPosts(maxPages);
}

export async function fetchSitemapPosts(maxPages?: number): Promise<WordPressSitemapEntry[]> {
  return client.fetchSitemapPosts(maxPages);
}
