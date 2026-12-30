import type { MetadataRoute } from 'next';

import { fetchSitemapPosts } from '@/lib/wordpress';

export const revalidate = 60;

const siteUrl = 'https://www.thecollingwoodpress.com';

const withTrailingSlash = (path: string): string => {
    const cleanPath = path.replace(/^\/+|\/+$/g, '');

    return cleanPath
        ? `${siteUrl}/${cleanPath}/`
        : `${siteUrl}/`;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();

    // 1. Static Pages
    const staticRoutes = [
        { path: '', priority: 1.0 },
        { path: '/about-us', priority: 0.8 },
        { path: '/contact-us', priority: 0.8 },
        { path: '/blogs', priority: 0.8 },
        { path: '/publishing', priority: 0.9 },
        { path: '/editing', priority: 0.9 },
        { path: '/ghostwriting', priority: 0.9 },
        { path: '/marketing', priority: 0.9 },
        { path: '/audiobook', priority: 0.9 },
        { path: '/privacy-policy', priority: 0.3 },
        { path: '/terms-and-conditions', priority: 0.3 },
        { path: '/ai-and-llm-resources', priority: 0.8 },
    ];

    const staticPages: MetadataRoute.Sitemap =
        staticRoutes.map(({ path, priority }) => ({
            url: withTrailingSlash(path),
            lastModified: now,
            changeFrequency: 'weekly',
            priority,
        }));

    let blogPosts: MetadataRoute.Sitemap = [];
    try {
        const posts = await fetchSitemapPosts();
        blogPosts = posts
            .filter(post => post.slug !== 'the-wrong-edition-of-the-book-hurts-sales')
            .map(post => ({
                url: withTrailingSlash('/blogs/' + post.slug),
                lastModified: new Date(post.modified || post.date),
                changeFrequency: 'weekly',
                priority: 0.7,
            }));
    } catch (error) {
        console.error('[sitemap] Unable to fetch live WordPress posts:', error);
    }

    return [...staticPages, ...blogPosts];
}
