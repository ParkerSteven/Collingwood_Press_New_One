// Only Git-reviewed copies are visible. Never fall back to a live CMS response.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

type ApprovedPost = {
    id: number;
    slug: string;
    date: string;
    modified: string;
    title: { rendered: string };
    excerpt: { rendered: string };
    content: { rendered: string };
    _embedded: { 'wp:featuredmedia': Array<{source_url: string}> };
};

const directory = join(process.cwd(), 'content', 'blog');
export const approvedPosts: ApprovedPost[] = readdirSync(directory)
    .filter(name => name.endsWith('.json'))
    .map(name => {
        const post: ApprovedPost = JSON.parse(readFileSync(join(directory, name), 'utf8'));
        if (name !== post.slug + '.json') throw new Error('Mismatched approved blog filename');
        return post;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
