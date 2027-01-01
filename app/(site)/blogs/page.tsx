import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { decodeHTMLEntities, formatBlogDate } from '@/lib/util';
import BlogBreadcrumbs from '@/components/sections/BlogBreadcrumbs';
import HeroSection from '@/components/sections/HeroSection';
import {
    BLOGS_PER_PAGE,
    fetchBlogPosts,
    type BlogListResult,
    type WordPressPost,
} from '@/lib/wordpress';
import { blogsBreadcrumbSchema, blogsCollectionPageSchema, blogsOrganizationSchema, blogsProfessionalServiceSchema, blogsWebsiteSchema } from '@/lib/schemas';

export const revalidate = 60;

type BlogSearchParams = {
    page?: string | string[];
};

type BlogsPageProps = {
    searchParams?: BlogSearchParams | Promise<BlogSearchParams>;
};

const POSTS_PER_PAGE = BLOGS_PER_PAGE;

/**
 * Safely parses and validates the `page` query parameter.
 * Defaults to 1 for missing, negative, non-numeric, or invalid values.
 */
async function parseCurrentPage(
    searchParams?: BlogSearchParams | Promise<BlogSearchParams>
): Promise<number> {
    const resolved = searchParams ? await Promise.resolve(searchParams) : undefined;
    const rawPage = Array.isArray(resolved?.page)
        ? resolved.page[0]
        : resolved?.page;

    if (!rawPage || typeof rawPage !== 'string') {
        return 1;
    }

    const trimmed = rawPage.trim();
    if (!/^\d+$/.test(trimmed)) {
        return 1;
    }

    const parsed = Number.parseInt(trimmed, 10);
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

export async function generateMetadata({ searchParams }: BlogsPageProps): Promise<Metadata> {
    const parsedPage = await parseCurrentPage(searchParams);
    let currentPage = parsedPage;

    try {
        const result = await fetchBlogPosts(parsedPage, POSTS_PER_PAGE);
        if (result.outOfRange || parsedPage > result.totalPages) {
            currentPage = 1;
        }
    } catch {
        // Keep safe canonical even during transient WordPress outages.
        currentPage = parsedPage;
    }

    const canonicalUrl = currentPage > 1
        ? `https://www.thecollingwoodpress.com/blogs/?page=${currentPage}`
        : 'https://www.thecollingwoodpress.com/blogs/';

    return {
        alternates: {
            canonical: canonicalUrl,
        },
        title: currentPage > 1
            ? `The Publishing Blueprint (Page ${currentPage}) | The Collingwood Press`
            : 'The Publishing Blueprint | The Collingwood Press',
        description: 'Mastering the art of modern publishing. Expert strategies, industry trends, and exclusive stories to elevate your book.',
    };
}

function buildBlogPageHref(page: number): string {
    if (page <= 1) {
        return '/blogs/';
    }

    return `/blogs/?page=${page}`;
}

function getVisiblePages(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | 'ellipsis')[] = [];
    pages.push(1);

    if (currentPage > 3) {
        pages.push('ellipsis');
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
        pages.push(i);
    }

    if (currentPage < totalPages - 2) {
        pages.push('ellipsis');
    }

    pages.push(totalPages);
    return pages;
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
    let currentPage = await parseCurrentPage(searchParams);
    let listResult: BlogListResult | null = null;
    let loadError = false;

    try {
        listResult = await fetchBlogPosts(currentPage, POSTS_PER_PAGE);
        if (listResult.outOfRange || currentPage > listResult.totalPages) {
            currentPage = 1;
            listResult = await fetchBlogPosts(1, POSTS_PER_PAGE);
        }
    } catch (error) {
        console.error('[blogs] Failed to load blog listing from WordPress:', error);
        loadError = true;
    }

    const totalPages = listResult ? Math.max(1, listResult.totalPages) : 1;
    const posts: WordPressPost[] = listResult ? listResult.posts : [];

    // Prefer WordPress featured media; fall back to the first image in post content.
    const getImageUrl = (post: WordPressPost): string => {
        const featured = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
        const contentImage = post.content?.rendered?.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
        return featured || contentImage || 'https://images.unsplash.com/photo-1455390582262-044cdead2708?q=80&w=1200&auto=format&fit=crop';
    };

    const getImageAlt = (post: WordPressPost): string =>
        post._embedded?.['wp:featuredmedia']?.[0]?.alt_text?.trim() || plainText(post.title.rendered);

    const plainText = (html: string): string =>
        decodeHTMLEntities(html.replace(/<[^>]*>/g, '').trim());

    return (
        <>
            <main className="min-h-screen bg-[#faf8f5] text-[#18233a]">
                <HeroSection
                    className="about-hero-gradient relative overflow-hidden paper-grain pt-14 pb-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-white/10 text-white"
                    topContent={
                        <BlogBreadcrumbs
                            currentTitle="Blog"
                            currentUrl={`https://www.thecollingwoodpress.com/blogs/${currentPage > 1 ? `?page=${currentPage}` : ''}`}
                            isBlogIndex
                            variant="hero"
                            className="text-left"
                        />
                    }
                    eyebrow="The Collingwood Press Journal"
                    title="Stories, Ideas &"
                    highlightText="Publishing Insights."
                    description={
                        <p>
                            Expert advice, author success stories, and practical
                            guidance to help you write, publish, and share your
                            story with the world.
                        </p>
                    }
                    buttons={[
                        {
                            text: 'Explore Articles',
                            href: '#latest-articles',
                        },
                    ]}
                    guarantees={[]}
                />

                <section id="latest-articles" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
                    <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#dededb] pb-7 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.19em] text-[#e76860]">
                                From Our Journal
                            </div>
                            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#18233a] sm:text-4xl">
                                {currentPage === 1 ? 'Latest Publishing Articles' : `Publishing Articles – Page ${currentPage}`}
                            </h2>
                            <p className="mt-3 text-sm leading-7 text-[#697180]">
                                Insights and inspiration for every chapter of your author journey.
                            </p>
                        </div>
                    </div>

                    {loadError && (
                        <div className="rounded-lg border border-[#e8e0dc] bg-white px-8 py-20 text-center">
                            <BookOpen className="mx-auto h-8 w-8 text-[#e76860]" />
                            <h3 className="mt-5 font-serif text-2xl font-bold">Articles are temporarily unavailable</h3>
                            <p className="mt-3 text-sm text-[#697180]">
                                We are having trouble reaching our publishing feed right now. Please refresh in a moment.
                            </p>
                        </div>
                    )}

                    {!loadError && posts.length === 0 && (
                        <div className="rounded-lg border border-[#e8e0dc] bg-white px-8 py-20 text-center">
                            <BookOpen className="mx-auto h-8 w-8 text-[#e76860]" />
                            <h3 className="mt-5 font-serif text-2xl font-bold">No articles found</h3>
                            <p className="mt-3 text-sm text-[#697180]">Check back soon for new publishing insights.</p>
                        </div>
                    )}


                    {/* ALL BLOG POSTS - LATEST FIRST */}
                    {posts.length > 0 && (
                        <div
                            className="
      grid grid-cols-1
      gap-5
      sm:grid-cols-2
      lg:grid-cols-3
      xl:grid-cols-4
    "
                        >
                            {posts.map((post) => (
                                <Link
                                    key={post.id}
                                    href={`/blogs/${post.slug}/`}
                                    className="
          group flex h-full flex-col
          overflow-hidden rounded-md
          border border-[#eae4df]
          bg-white
          shadow-[0_6px_20px_rgba(17,24,39,0.035)]
          transition-all duration-300
          hover:-translate-y-1
          hover:border-[#eb6c63]/40
          hover:shadow-[0_16px_36px_rgba(17,24,39,0.1)]
        "
                                >
                                    {/* BLOG IMAGE */}
                                    <div
                                        className="
            relative aspect-[16/10]
            overflow-hidden bg-[#eeece8]
          "
                                    >
                                        <Image
                                            src={getImageUrl(post)}
                                            alt={getImageAlt(post)}
                                            fill
                                            loading="lazy"
                                            sizes="
              (min-width: 1280px) 25vw,
              (min-width: 1024px) 33vw,
              (min-width: 640px) 50vw,
              100vw
            "
                                            className="
              object-cover
              transition-transform duration-500
              group-hover:scale-105
            "
                                        />

                                        {/* HOVER ACCENT */}
                                        <span
                                            className="
              absolute bottom-0 left-0
              h-1 w-0 bg-[#eb6c63]
              transition-all duration-500
              group-hover:w-full
            "
                                        />
                                    </div>

                                    {/* BLOG CONTENT */}
                                    <div className="flex flex-1 flex-col p-5">
                                        {/* DATE */}
                                        <span
                                            className="
              mb-3 flex items-center gap-2
              text-[11px] text-[#838995]
            "
                                        >
                                            <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#e96961]" />
                                            {formatBlogDate(post.date)}
                                        </span>

                                        {/* TITLE */}
                                        <h3
                                            className="
              line-clamp-3
              font-serif text-[19px] font-bold
              leading-[1.35] text-[#172238]
              transition-colors
              group-hover:text-[#d85b53]
            "
                                        >
                                            {plainText(post.title.rendered)}
                                        </h3>

                                        {/* EXCERPT */}
                                        <p
                                            className="
              mt-3 line-clamp-3 flex-1
              text-[13px] leading-6
              text-[#737a85]
            "
                                        >
                                            {plainText(post.excerpt.rendered)}
                                        </p>

                                        {/* READ MORE */}
                                        <span
                                            className="
              mt-5 inline-flex items-center gap-2
              border-t border-[#eee9e6]
              pt-4 text-[10px] font-bold
              uppercase tracking-widest
              text-[#e26860]
            "
                                        >
                                            Read More
                                            <ArrowRight
                                                className="
                h-4 w-4
                transition-transform duration-300
                group-hover:translate-x-1
              "
                                            />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {posts.length > 0 && totalPages > 1 && (
                        <nav aria-label="Blog pagination" className="mt-14 flex flex-wrap items-center justify-center gap-2">
                            {/* Previous Page Button */}
                            <Link
                                href={buildBlogPageHref(Math.max(1, currentPage - 1))}
                                aria-disabled={currentPage === 1}
                                tabIndex={currentPage === 1 ? -1 : undefined}
                                className={`inline-flex h-11 items-center gap-1 rounded-sm border px-4 text-xs font-bold transition-colors ${currentPage === 1
                                    ? 'pointer-events-none border-[#e4e0dd] text-[#b3b5b8]'
                                    : 'border-[#ded8d3] bg-white text-[#172238] hover:border-[#eb6c63] hover:text-[#eb6c63]'
                                    }`}
                            >
                                <ChevronLeft className="h-4 w-4" /> Previous
                            </Link>

                            {/* Page Number Buttons */}
                            {getVisiblePages(currentPage, totalPages).map((pageItem, idx) => {
                                if (pageItem === 'ellipsis') {
                                    return (
                                        <span
                                            key={`ellipsis-${idx}`}
                                            className="inline-flex h-11 min-w-11 items-center justify-center px-2 text-xs font-bold text-[#8d929b]"
                                        >
                                            …
                                        </span>
                                    );
                                }

                                const pageNumber = pageItem as number;
                                const isCurrent = pageNumber === currentPage;

                                return (
                                    <Link
                                        key={pageNumber}
                                        href={buildBlogPageHref(pageNumber)}
                                        aria-current={isCurrent ? 'page' : undefined}
                                        className={`inline-flex h-11 min-w-11 items-center justify-center rounded-sm border px-3 text-xs font-bold transition-colors ${isCurrent
                                            ? 'border-[#eb6c63] bg-[#eb6c63] text-white shadow-sm'
                                            : 'border-[#ded8d3] bg-white text-[#172238] hover:border-[#eb6c63] hover:text-[#eb6c63]'
                                            }`}
                                    >
                                        {pageNumber}
                                    </Link>
                                );
                            })}

                            {/* Next Page Button */}
                            <Link
                                href={buildBlogPageHref(Math.min(totalPages, currentPage + 1))}
                                aria-disabled={currentPage === totalPages}
                                tabIndex={currentPage === totalPages ? -1 : undefined}
                                className={`inline-flex h-11 items-center gap-1 rounded-sm border px-4 text-xs font-bold transition-colors ${currentPage === totalPages
                                    ? 'pointer-events-none border-[#e4e0dd] text-[#b3b5b8]'
                                    : 'border-[#ded8d3] bg-white text-[#172238] hover:border-[#eb6c63] hover:text-[#eb6c63]'
                                    }`}
                            >
                                Next <ChevronRight className="h-4 w-4" />
                            </Link>
                        </nav>
                    )}
                </section>

                <section className="relative overflow-hidden bg-[#10182b] px-5 py-16 text-center text-white sm:px-8 sm:py-20">
                    <div className="relative mx-auto max-w-2xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#ef8279]">Your Story Matters</p>
                        <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">Ready to Publish Your Book?</h2>
                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#c4ccda]">
                            Turn your manuscript into a published book with a team that understands your vision.
                        </p>
                        <Link
                            href="/contact-us/"
                            className="mt-7 inline-flex items-center gap-2 rounded-sm bg-[#eb6c63] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#d85850]"
                        >
                            Let&apos;s Talk About Your Book <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </section>
            </main>

            <script
                id="blogs-organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(blogsOrganizationSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="blogs-website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(blogsWebsiteSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="blogs-professional-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(blogsProfessionalServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="blogs-collection-page-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(blogsCollectionPageSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="blogs-breadcrumb-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(blogsBreadcrumbSchema).replace(/</g, "\\u003c"),
                }}
            />
        </>
    );
}
