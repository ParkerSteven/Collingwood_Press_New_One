import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    CalendarDays,
    ArrowRight,
    ArrowLeft,
    ChevronRight,
    BookOpen,
    CheckCircle2,
    Sparkles,
    PhoneCall,
} from 'lucide-react';
import { decodeHTMLEntities } from '@/lib/util';
import Container from '@/components/ui/Container';
import BlogBreadcrumbs from '@/components/sections/BlogBreadcrumbs';
import Button from '@/components/ui/Button';
import BlogArticleActions from '@/components/sections/BlogArticleSections';
import Image from 'next/image';

import {
    fetchPostBySlug,
    fetchRelatedPosts,
    type WordPressPost,
} from '@/lib/wordpress';
import { formatBlogHtml, reconcileBlogFaqs } from '@/lib/blog-faq';

export const revalidate = 60;
export const dynamicParams = true;

type BlogSlugPageProps = {
    params: { slug: string } | Promise<{ slug: string }>;
};

const plainText = (html = ''): string =>
    decodeHTMLEntities(html.replace(/<[^>]*>/g, '').trim());

const formatDate = (dateString: string): string => {
    try {
        const parsed = new Date(dateString);
        if (Number.isNaN(parsed.getTime())) return dateString;
        const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        return parsed.toLocaleDateString('en-US', options);
    } catch {
        return dateString;
    }
};

const getImageUrl = (post: WordPressPost): string => {
    const featured = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    const contentImage = post.content?.rendered?.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
    return featured || contentImage || 'https://images.unsplash.com/photo-1455390582262-044cdead2708?q=80&w=1200&auto=format&fit=crop';
};

const getImageAlt = (post: WordPressPost, fallbackTitle: string): string =>
    post._embedded?.['wp:featuredmedia']?.[0]?.alt_text?.trim() || fallbackTitle;

// Generate dynamic SEO metadata from WordPress, prioritizing Yoast SEO fields.
export async function generateMetadata({ params }: BlogSlugPageProps): Promise<Metadata> {
    const { slug } = await Promise.resolve(params);
    let post: WordPressPost | null = null;
    try {
        post = await fetchPostBySlug(slug);
    } catch {
        return { title: 'Article Temporarily Unavailable | The Collingwood Press' };
    }

    if (!post) {
        return { title: 'Post Not Found | The Collingwood Press' };
    }

    const yoast = post.yoast_head_json;
    const title = plainText(post.title.rendered);
    const seoTitle = yoast?.title || title;
    const seoDescription = yoast?.description || plainText(post.excerpt?.rendered || '').slice(0, 160);
    const ogImage = yoast?.og_image?.[0]?.url || getImageUrl(post);
    const ogImageAlt = getImageAlt(post, title);
    const authorName = post._embedded?.author?.[0]?.name || yoast?.author;
    const tags = (post._embedded?.['wp:term']?.[1] || [])
        .map((tag) => tag.name)
        .filter((name): name is string => Boolean(name));

    return {
        title: seoTitle,
        description: seoDescription,
        ...(tags.length > 0 ? { keywords: tags.join(', ') } : {}),
        ...(authorName ? { authors: [{ name: authorName }] } : {}),
        alternates: {
            canonical: `https://www.thecollingwoodpress.com/blogs/${encodeURIComponent(post.slug)}/`,
        },
        openGraph: {
            title: yoast?.og_title || seoTitle,
            description: yoast?.og_description || seoDescription,
            images: [{ url: ogImage, alt: ogImageAlt }],
            type: 'article',
            publishedTime: post.date,
            modifiedTime: post.modified || post.date,
        },
        twitter: {
            card: 'summary_large_image',
            title: yoast?.twitter_title || seoTitle,
            description: yoast?.twitter_description || seoDescription,
            images: [ogImage],
        },
    };
}


export default async function BlogPostPage({ params }: BlogSlugPageProps) {
    const resolvedParams = await Promise.resolve(params);
    const post = await fetchPostBySlug(resolvedParams.slug);

    if (!post) {
        notFound();
    }

    const recentPosts = await fetchRelatedPosts(post, 3);
    const title = plainText(post.title.rendered);
    const featuredImage = getImageUrl(post);
    const authorName = post._embedded?.author?.[0]?.name || post.yoast_head_json?.author || 'The Collingwood Press Editorial Team';
    const canonicalUrl = `https://www.thecollingwoodpress.com/blogs/${encodeURIComponent(post.slug.replace(/\/+$/, ''))}/`;
    
    // Sanitize outdated internal URLs in article HTML to point directly to canonical destinations
    const sanitizedRawContent = post.content.rendered
        .replace(
            /https?:\/\/(?:www\.)?thecollingwoodpress\.com\/blogs\/dont-judge-a-book-by-its-co\/?/g,
            'https://www.thecollingwoodpress.com/blogs/dont-judge-a-book-by-its-cover/'
        )
        .replace(
            /(href=["'])\/blogs\/dont-judge-a-book-by-its-co\/?/g,
            '$1/blogs/dont-judge-a-book-by-its-cover/'
        )
        .replace(
            /https?:\/\/(?:www\.)?thecollingwoodpress\.com\/blogs\/how-professional-book-edits-transforms-rough-drafts-into-bestsellers\/?/g,
            'https://www.thecollingwoodpress.com/blogs/book-edits-turn-drafts-into-bestsellers/'
        )
        .replace(
            /(href=["'])\/blogs\/how-professional-book-edits-transforms-rough-drafts-into-bestsellers\/?/g,
            '$1/blogs/book-edits-turn-drafts-into-bestsellers/'
        )
        .replace(
            /https?:\/\/(?:www\.)?thecollingwoodpress\.com\/audiobook-services\/?/g,
            'https://www.thecollingwoodpress.com/audiobook/'
        )
        .replace(
            /(href=["'])\/audiobook-services\/?/g,
            '$1/audiobook/'
        );

    const articleContent = post.slug === 'audiobook-distribution-platforms'
        ? sanitizedRawContent.replace(
            '<a href="https://thecollingwoodpress.com/audiobook-services">The Collingwood Press</a>',
            '<a href="https://www.thecollingwoodpress.com/audiobook/">The Collingwood Press</a>',
        )
        : post.slug === 'book-editing-guide'
            ? sanitizedRawContent.replace(
                '<a href="https://www.thecollingwoodpress.com/blogs/how-professional-book-edits-transforms-rough-drafts-into-bestsellers/">professional book editing can transform rough drafts into polished books</a>',
                '<a href="https://www.thecollingwoodpress.com/blogs/book-edits-turn-drafts-into-bestsellers/">professional book editing can transform rough drafts into polished books</a>',
            )
            : post.slug === 'smart-ways-to-make-a-book-cover'
                ? sanitizedRawContent.replace(
                    '<a href="https://www.thecollingwoodpress.com/blogs/dont-judge-a-book-by-its-co">judge a book by its cover</a>',
                    '<a href="https://www.thecollingwoodpress.com/blogs/dont-judge-a-book-by-its-cover/">judge a book by its cover</a>',
                )
                : sanitizedRawContent;

    // Extract categories & tags
    const categories = post._embedded?.['wp:term']?.[0]?.map((term) => term.name).filter((name): name is string => Boolean(name)) || [];
    const primaryCategory = categories[0] || 'Publishing Insights';
    const tagNames = post._embedded?.['wp:term']?.[1]?.map((term) => term.name).filter((name): name is string => Boolean(name)) || [];
    const { fallbackFaqs, schemaFaqs } = reconcileBlogFaqs(post.faq, articleContent);

    // JSON-LD structured data
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description: post.yoast_head_json?.description || plainText(post.excerpt.rendered),
        image: [featuredImage],
        datePublished: post.date,
        dateModified: post.modified || post.date,
        articleSection: primaryCategory,
        ...(tagNames.length > 0 ? { keywords: tagNames.join(', ') } : {}),
        author: {
            '@type': 'Organization',
            name: authorName,
            url: 'https://www.thecollingwoodpress.com/',
        },
        publisher: {
            '@type': 'Organization',
            name: 'The Collingwood Press',
            url: 'https://www.thecollingwoodpress.com/',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.thecollingwoodpress.com/Collingwood-Logo.png',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
        },
    };

    const faqJsonLd = schemaFaqs.length > 0
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: schemaFaqs.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.answer,
                },
            })),
        }
        : null;

    return (
        <>
            {/* JSON-LD for Search Engines */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
            />
            {faqJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
                />
            )}
            <main className="min-h-screen bg-[#faf8f5] text-[#181511]">
                {/* Scoped rules for the HTML coming from WordPress */}
                <style>{`
                    .blog-article-content {
                        min-width: 0;
                        overflow-wrap: break-word;
                        /* Standalone WP tables can scroll on narrow screens. */
                        overflow-x: auto;
                    }
                    .blog-article-content img,
                    .blog-article-content figure img {
                        display: block;
                        max-width: 100% !important;
                        height: auto !important;
                        object-fit: contain !important;
                    }
                    .blog-article-content .blog-tldr-label {
                        display: inline !important;
                        color: #E7665D;
                        font-weight: 700;
                        margin-right: 0.3rem;
                    }
                    .blog-article-content figure {
                        max-width: 100%;
                        margin-left: 0;
                        margin-right: 0;
                    }
                    .blog-article-content .wp-block-table {
                        width: 100% !important;
                        max-width: 100%;
                        overflow-x: auto;
                        -webkit-overflow-scrolling: touch;
                    }
                    .blog-article-content table {
                        /* Keep native table layout: columns follow their content. */
                        display: table !important;
                        width: 100% !important;
                        min-width: 100%;
                        table-layout: auto !important;
                        border-collapse: collapse !important;
                        border-spacing: 0;
                        border: 1px solid #e8e0dc !important;
                        margin: 1rem 0;
                    }
                    .blog-article-content .wp-block-table table {
                        margin: 0;
                    }
                    .blog-article-content table th,
                    .blog-article-content table td {
                        min-width: 0 !important;
                        width: auto !important;
                        padding: 12px 14px;
                        vertical-align: top;
                        text-align: left;
                        white-space: normal;
                        word-break: normal;
                        overflow-wrap: break-word;
                        border: 1px solid #e8e0dc !important;
                    }
                    .blog-article-content table th {
                        font-weight: 600;
                        background-color: #faf8f5;
                    }
                    .blog-article-content table tbody tr:nth-child(even) {
                        background-color: #fcfaf8;
                    }
                    @media (max-width: 639px) {
                        .blog-article-content table th,
                        .blog-article-content table td {
                            padding: 10px 12px;
                            font-size: 13px;
                        }
                    }
                    .blog-article-content :is(h2, h3, h4):has(+ p) { scroll-margin-top: 100px; }
                    .blog-article-content details {
                        margin: 0.9rem 0;
                        border: 1px solid #e8e0dc;
                        border-radius: 10px;
                        background-color: #faf8f5;
                        overflow: hidden;
                        transition: border-color 0.2s ease, box-shadow 0.2s ease;
                    }
                    .blog-article-content details[open] {
                        border-color: #E7665D;
                        background-color: #ffffff;
                        box-shadow: 0 6px 20px rgba(24, 21, 17, 0.06);
                    }
                    .blog-article-content summary {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 1rem;
                        padding: 1rem 1.25rem;
                        font-weight: 600;
                        color: #10182b;
                        cursor: pointer;
                        list-style: none;
                    }
                    .blog-article-content summary::-webkit-details-marker {
                        display: none;
                    }
                    .blog-article-content summary::after {
                        content: '+';
                        flex-shrink: 0;
                        font-size: 1.25rem;
                        font-weight: 500;
                        line-height: 1;
                        color: #E7665D;
                    }
                    .blog-article-content details[open] summary {
                        border-bottom: 1px solid #ebe4df;
                    }
                    .blog-article-content details[open] summary::after {
                        content: '−';
                    }
                    .blog-article-content details > :not(summary) {
                        padding: 1rem 1.25rem;
                    }
                    .blog-article-content details > :not(summary) > p:last-child {
                        margin-bottom: 0;
                    }
                    .blog-article-content button {
                        font: inherit;
                        color: #10182b;
                        background: transparent;
                        border: 1px solid #e8e0dc;
                        border-radius: 6px;
                        padding: 0.5rem 0.9rem;
                        cursor: pointer;
                    }
                    .blog-article-content button:hover {
                        border-color: #E7665D;
                        color: #E7665D;
                    }
                `}</style>
                {/* Hero / Header Section */}
                <section className="relative overflow-hidden bg-[#0d1527] pt-12 pb-16 text-white sm:pt-16 sm:pb-24 border-b border-white/10">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#1d2b4f]/60 via-[#0d1527] to-[#070b14] pointer-events-none" />

                    <Container className="relative z-10 max-w-4xl">
                        <BlogBreadcrumbs
                            currentTitle={title}
                            currentUrl={canonicalUrl}
                            variant="hero"
                        />

                        {/* Category Badge */}
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E7665D]/30 bg-[#E7665D]/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#F08A82]">
                            <BookOpen className="h-3.5 w-3.5" />
                            {primaryCategory}
                        </div>

                        {/* Article Title */}
                        <h1 className="font-serif text-2xl font-bold leading-[1.2] text-white sm:text-[2.4rem] max-w-3xl">
                            {title}
                        </h1>
                    </Container>
                </section>

                {/* Main Content Area */}
                <section className="mx-auto max-w-[1500px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 xl:gap-10">
                        {/* Article Body Column */}
                        <article className="min-w-0 lg:col-span-9">
                            {/* Rendered WordPress HTML Content */}
                            <div
                                className="blog-article-content rounded-xl border border-[#ebe4df] bg-white p-5 sm:p-7 lg:p-8"
                                dangerouslySetInnerHTML={{
                                    __html: formatBlogHtml(articleContent),
                                }}
                            />

                            {/* Fallback FAQ section for entries stored only in post.faq (never duplicates HTML FAQs) */}
                            {fallbackFaqs.length > 0 && (
                                <section
                                    aria-labelledby="blog-faq-heading"
                                    className="blog-article-content mt-8 rounded-xl border border-[#ebe4df] bg-white p-5 sm:p-7 lg:p-8"
                                >
                                    <h2 id="blog-faq-heading" className="!mt-0">
                                        FAQs
                                    </h2>
                                    <div className="mt-4">
                                        {fallbackFaqs.map((item, idx) => (
                                            <details key={`${idx}-${item.question}`} open={idx === 0}>
                                                <summary>{item.question}</summary>
                                                <div>
                                                    <p>{item.answer}</p>
                                                </div>
                                            </details>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* Interactive share controls stay inside a Client Component */}
                            <BlogArticleActions title={title} url={canonicalUrl} />

                            {/* Author Bio Box */}
                            <div className="mt-8 flex flex-col sm:flex-row gap-5 rounded-xl border border-[#e8e0dc] bg-[#fffefa] p-7 shadow-sm">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0d1527] text-white font-serif text-xl font-bold shadow-md">
                                    CP
                                </div>
                                <div>
                                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#E7665D]">
                                        Editorial Authority
                                    </div>
                                    <h3 className="font-serif text-xl font-bold text-ink">
                                        {authorName === 'The Collingwood Press' ? 'The Collingwood Press Editorial Team' : authorName}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                                        The Collingwood Press is an author-first hybrid publishing house dedicated to bringing transformative fiction, non-fiction, and memoirs into the global literary marketplace. Authors retain 100% rights, creative ownership, and royalty earnings while working with seasoned editors, book designers, and marketing strategists.
                                    </p>
                                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#E7665D]">
                                        <Link href="/about-us/" className="inline-flex items-center gap-1 hover:underline">
                                            Learn About Our Editorial Standards <ArrowRight className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Back to Blog Button */}
                            <div className="mt-10">
                                <Link
                                    href="/blogs/"
                                    className="inline-flex items-center gap-2 rounded-sm border border-line bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink transition hover:border-[#E7665D] hover:text-[#E7665D] shadow-subtle"
                                >
                                    <ArrowLeft className="h-4 w-4" /> Back to All Articles
                                </Link>
                            </div>
                        </article>

                        {/* Sidebar Column */}
                        <aside className="min-w-0 space-y-8 lg:col-span-3">
                            {/* Sticky Manuscript Consultation Card */}
                            <div className="sticky top-28 space-y-6">
                                <div className="rounded-xl border border-[#E7665D]/30 bg-gradient-to-b from-[#fffefe] to-[#fbf7f4] p-6 shadow-[0_10px_30px_rgba(231,102,93,0.08)]">
                                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E7665D]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E7665D]">
                                        <Sparkles className="h-3 w-3" /> Manuscript Review
                                    </div>

                                    <h3 className="mt-4 font-serif text-2xl font-bold text-ink leading-snug">
                                        Ready to Publish Your Book?
                                    </h3>

                                    <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                                        Get a professional assessment of your manuscript from our senior editorial team. We review structure, market positioning, and publishing readiness with zero obligation.
                                    </p>

                                    <ul className="mt-5 space-y-2.5 text-xs text-ink-soft">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E7665D] mt-0.5" />
                                            <span>Keep 100% of your copyright and royalties</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E7665D] mt-0.5" />
                                            <span>Full editorial, cover design, and formatting</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E7665D] mt-0.5" />
                                            <span>Global distribution to Amazon, B&N, IngramSpark</span>
                                        </li>
                                    </ul>

                                    <div className="mt-6 pt-5 border-t border-line/60">
                                        <Button
                                            href="/contact-us/"
                                            variant="primary"
                                            size="sm"
                                            className="w-full justify-center text-xs font-semibold py-3"
                                        >
                                            Get Free Manuscript Review <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                                        </Button>

                                        <div className="mt-3.5 flex items-center justify-center gap-2 text-[11px] text-ink-muted">
                                            <PhoneCall className="h-3 w-3 text-[#E7665D]" />
                                            <span>Direct Press Line: </span>
                                            <a href="tel:+19362233644" className="font-semibold text-ink hover:text-[#E7665D]">
                                                +1 (936) 223-3644
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Navigation / Category Info */}
                                <div className="rounded-xl border border-line bg-white p-6 shadow-card">
                                    <h4 className="font-serif text-lg font-bold text-ink border-b border-line pb-3">
                                        Publishing Resources
                                    </h4>
                                    <div className="mt-4 flex flex-col divide-y divide-line/60 text-xs">
                                        <Link href="/publishing/" className="py-2.5 font-medium text-ink-soft hover:text-[#E7665D] transition flex items-center justify-between">
                                            <span>Book Publishing Services</span>
                                            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
                                        </Link>
                                        <Link href="/editing/" className="py-2.5 font-medium text-ink-soft hover:text-[#E7665D] transition flex items-center justify-between">
                                            <span>Developmental & Copy Editing</span>
                                            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
                                        </Link>
                                        <Link href="/ghostwriting/" className="py-2.5 font-medium text-ink-soft hover:text-[#E7665D] transition flex items-center justify-between">
                                            <span>Professional Ghostwriting</span>
                                            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
                                        </Link>
                                        <Link href="/marketing/" className="py-2.5 font-medium text-ink-soft hover:text-[#E7665D] transition flex items-center justify-between">
                                            <span>Book Launch & Marketing</span>
                                            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
                                        </Link>
                                        <Link href="/audiobook/" className="py-2.5 font-medium text-ink-soft hover:text-[#E7665D] transition flex items-center justify-between">
                                            <span>Audiobook Production</span>
                                            <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>

                {/* Related Articles Section */}
                {recentPosts.length > 0 && (
                    <section className="border-t border-[#ded8d3] bg-[#f5f0e9]/50 py-16 sm:py-20">
                        <Container className="max-w-6xl">
                            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                                <div>
                                    <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#E7665D]">
                                        Continue Reading
                                    </div>
                                    <h2 className="font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                                        More Publishing Insights
                                    </h2>
                                </div>
                                <Link
                                    href="/blogs/"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E7665D] hover:underline"
                                >
                                    View All Articles <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
                                {recentPosts.map((relatedPost) => (
                                    <Link
                                        key={relatedPost.id}
                                        href={`/blogs/${relatedPost.slug}/`}
                                        className="group flex h-full flex-col overflow-hidden rounded-md border border-[#eae4df] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
                                    >
                                        <div className="relative aspect-[16/10] overflow-hidden bg-[#eeece8]">
                                            <Image
                                                src={getImageUrl(relatedPost)}
                                                alt={getImageAlt(relatedPost, plainText(relatedPost.title.rendered))}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                loading="lazy"
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />

                                            <span className="absolute bottom-0 left-0 h-1 w-0 bg-[#E7665D] transition-all duration-500 group-hover:w-full" />
                                        </div>
                                        <div className="flex flex-1 flex-col p-6">
                                            <span className="mb-3 flex items-center gap-1.5 text-xs text-ink-muted">
                                                <CalendarDays className="h-3.5 w-3.5 text-[#E7665D]" />{' '}
                                                {formatDate(relatedPost.date)}
                                            </span>
                                            <h3 className="line-clamp-2 font-serif text-lg font-bold leading-snug text-ink transition-colors group-hover:text-[#E7665D]">
                                                {plainText(relatedPost.title.rendered)}
                                            </h3>
                                            <p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-ink-soft">
                                                {plainText(relatedPost.excerpt.rendered)}
                                            </p>
                                            <span className="mt-5 inline-flex items-center gap-1.5 border-t border-line/60 pt-4 text-[11px] font-bold uppercase tracking-wider text-[#E7665D]">
                                                Read Article <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </Container>
                    </section>
                )}

                {/* Bottom Call to Action */}
                <section className="relative overflow-hidden bg-[#10182b] px-5 py-16 text-center text-white sm:px-8 sm:py-20">
                    <div className="relative mx-auto max-w-2xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#ef8279]">
                            Your Author Journey Starts Here
                        </p>
                        <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                            Ready to Turn Your Manuscript into a Published Book?
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#c4ccda]">
                            Speak with our publishing strategists about editing, cover design, global distribution, and marketing tailored to your book.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                            <Button
                                href="/contact-us/"
                                variant="primary"
                                size="md"
                                className="font-semibold px-7 py-3.5 text-xs uppercase tracking-wider"
                            >
                                Get My Free Manuscript Review <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                            <Link
                                href="/about-us/"
                                className="inline-flex items-center gap-2 rounded-xs border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white/10"
                            >
                                Why Authors Choose Us
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
