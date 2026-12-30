import type { ApprovedPost, BlogFaqItem, WordPressAuthor, WordPressFeaturedMedia, WordPressTerm, YoastHeadJson } from './approved-blog';

export type { ApprovedPost, BlogFaqItem, WordPressAuthor, WordPressFeaturedMedia, WordPressTerm, YoastHeadJson };

export type WordPressPost = ApprovedPost & {
  status?: 'publish';
  categoryIds?: number[];
  tagIds?: number[];
};

export type WordPressSitemapEntry = {
  id: number;
  slug: string;
  status: 'publish';
  date: string;
  modified: string;
  categoryIds: number[];
};

export type BlogListResult = {
  posts: WordPressPost[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  outOfRange: boolean;
  fromStaleCache: boolean;
};

export class WordPressFetchError extends Error {
  code: string;
  status: number | null;
  isTransient: boolean;
  constructor(message: string, opts?: { code?: string; status?: number | null; isTransient?: boolean; cause?: unknown });
}

export const BLOG_LIMITS: Readonly<{
  MAX_SLUG_LENGTH: number;
  MAX_CONTENT_LENGTH: number;
  MAX_API_RESPONSE_BYTES: number;
  API_TIMEOUT_MS: number;
  REVALIDATE_SECONDS: number;
  POSTS_PER_PAGE: number;
  MAX_COLLECTION_PAGES: number;
}>;
export const WP_ORIGIN: string;
export const WP_POSTS_ENDPOINT: string;
export const WP_EMBED_PARAM: string;
export const WP_FIELDS_PARAM: string;
export function getWordPressPostCacheTag(slug: string): string;

export function readResponseJsonWithLimit(response: Response, maxBytes?: number): Promise<unknown>;
export function buildPostsUrl(params?: Record<string, string | number | undefined | null>): URL;
export function validateAndPreparePost(rawPost: unknown): WordPressPost;
export function createWordPressClient(defaultOptions?: {
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  maxBytes?: number;
  revalidateSeconds?: number;
  postsPerPage?: number;
  maxCollectionPages?: number;
}): {
  fetchBlogPosts: (page?: number, perPage?: number) => Promise<BlogListResult>;
  fetchPostBySlug: (slug: string) => Promise<WordPressPost | null>;
  fetchRecentPosts: (excludeSlug?: string, limit?: number) => Promise<WordPressPost[]>;
  fetchRelatedPosts: (post: WordPressPost, limit?: number) => Promise<WordPressPost[]>;
  fetchAllBlogSlugs: () => Promise<string[]>;
  fetchAllPublishedPosts: (maxPages?: number) => Promise<WordPressPost[]>;
  fetchSitemapPosts: (maxPages?: number) => Promise<WordPressSitemapEntry[]>;
};
