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

const wordpress = createWordPressClient();

export const fetchBlogPosts = cache(async (
  page = 1,
  perPage: number = BLOGS_PER_PAGE
): Promise<BlogListResult> => wordpress.fetchBlogPosts(page, perPage));

export const fetchPostBySlug = cache(async (
  slug: string
): Promise<WordPressPost | null> => wordpress.fetchPostBySlug(slug));

export const fetchRecentPosts = cache(async (
  excludeSlug = '',
  limit = 3
): Promise<WordPressPost[]> => wordpress.fetchRecentPosts(excludeSlug, limit));

export const fetchRelatedPosts = cache(async (
  post: WordPressPost,
  limit = 3
): Promise<WordPressPost[]> => wordpress.fetchRelatedPosts(post, limit));

export const fetchAllBlogSlugs = cache(async (): Promise<string[]> =>
  wordpress.fetchAllBlogSlugs());

export const fetchAllPublishedPosts = cache(async (): Promise<WordPressPost[]> =>
  wordpress.fetchAllPublishedPosts());

export const fetchSitemapPosts = cache(async (): Promise<WordPressSitemapEntry[]> =>
  wordpress.fetchSitemapPosts());
