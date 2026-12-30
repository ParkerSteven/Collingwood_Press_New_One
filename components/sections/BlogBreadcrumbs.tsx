import Link from "next/link";
import { ChevronRight } from "lucide-react";

const siteUrl = "https://www.thecollingwoodpress.com";

type BlogBreadcrumbsProps = {
    currentTitle: string;
    currentUrl: string;
    isBlogIndex?: boolean;
    variant?: "default" | "hero";
    className?: string;
};

type BreadcrumbItem =
    | { name: string; href: string; url: string; current: false }
    | { name: string; url: string; current: true };

export default function BlogBreadcrumbs({
    currentTitle,
    currentUrl,
    isBlogIndex = false,
    variant = "default",
    className = "",
}: BlogBreadcrumbsProps) {
    const isHero = variant === "hero";
    const items: BreadcrumbItem[] = [
        { name: "Home", href: "/", url: `${siteUrl}/`, current: false },
        ...(isBlogIndex
            ? []
            : [{ name: "Blog", href: "/blogs/", url: `${siteUrl}/blogs/`, current: false }]),
        { name: currentTitle, url: currentUrl, current: true },
    ];

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };

    return (
        <>
            <nav
                aria-label="Breadcrumb"
                className={`${isHero ? "mb-5 w-full" : "mx-auto w-full px-5 py-4 sm:px-8 lg:px-12"} ${className}`}
            >
                <ol className={`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 ${isHero ? "text-xs sm:text-[13px]" : "text-sm"}`}>
                    {items.map((item, index) => {
                        return (
                            <li
                                key={`${item.url}-${index}`}
                                className="flex min-w-0 max-w-full items-center gap-2"
                            >
                                {index > 0 && (
                                    <ChevronRight
                                        aria-hidden="true"
                                        className={`h-4 w-4 shrink-0 ${isHero ? "text-white/45" : "text-[#9a9da4]"}`}
                                    />
                                )}
                                {item.current ? (
                                    <span
                                        aria-current="page"
                                        className={`min-w-0 break-words [overflow-wrap:anywhere] font-semibold ${isHero ? "text-white/95" : "text-[#18233a]"}`}
                                    >
                                        {item.name}
                                    </span>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className={`shrink-0 transition-colors ${isHero ? "text-white/70 hover:text-[#F08A82]" : "text-[#697180] hover:text-[#d85b53]"}`}
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </nav>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
                }}
            />
        </>
    );
}
