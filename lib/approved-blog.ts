// Preserved historical Git-reviewed blog snapshot loader & shared types.
// Public routes now use the authorized live WordPress service in lib/wordpress.ts.
// Keep content/blog/*.json intact as a reviewed backup and rollback source.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export type WordPressTerm = {
    id?: number;
    name?: string;
    slug?: string;
    taxonomy?: 'category' | 'post_tag';
};

export type WordPressAuthor = {
    id?: number;
    name?: string;
    description?: string;
    avatar_urls?: Record<string, string>;
};

export type WordPressFeaturedMedia = {
    source_url: string;
    alt_text?: string;
};

export type YoastHeadJson = {
    title?: string;
    description?: string;
    og_title?: string;
    og_description?: string;
    og_image?: Array<{
        url?: string;
        width?: number;
        height?: number;
        type?: string;
    }>;
    twitter_title?: string;
    twitter_description?: string;
    author?: string;
};

export type BlogFaqItem = {
    question: string;
    answer: string;
};

export type ApprovedPost = {
    id: number;
    slug: string;
    date: string;
    modified: string;
    yoast_head_json?: YoastHeadJson;
    faq?: BlogFaqItem[];
    title: { rendered: string };
    excerpt: { rendered: string };
    content: { rendered: string };
    _embedded: {
        author?: WordPressAuthor[];
        'wp:featuredmedia': WordPressFeaturedMedia[];
        'wp:term'?: WordPressTerm[][];
    };
};

const directory = join(process.cwd(), 'content', 'blog');
const seenIds = new Set<number>();

export const approvedPosts: ApprovedPost[] = readdirSync(directory)
    .filter(name => name.endsWith('.json'))
    .map(name => {
        const post: ApprovedPost = JSON.parse(readFileSync(join(directory, name), 'utf8'));
        if (name !== post.slug + '.json') {
            throw new Error(`Mismatched approved blog filename: ${name}`);
        }
        if (seenIds.has(post.id)) {
            throw new Error(`Duplicate approved blog post ID: ${post.id} (${name})`);
        }
        seenIds.add(post.id);
        return post;
    })
    .sort((a, b) => {
        const timeDiff = Date.parse(b.date) - Date.parse(a.date);
        if (Number.isFinite(timeDiff) && timeDiff !== 0) {
            return timeDiff;
        }
        return a.slug.localeCompare(b.slug);
    });
