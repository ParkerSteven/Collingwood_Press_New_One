import HeroSection from "@/components/sections/HeroSection";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FinalCTA from "@/components/sections/FinalCTA";
import MarketingServicesSection from "@/components/marketing/MarketingServicesSection";
import MarketingProcessSection from "@/components/marketing/MarketingProcessSection";
import AuthorBrandingSection from "@/components/marketing/AuthorBrandingSection";
import MarketingPackagesSection from "@/components/marketing/MarketingPackagesSection";
import type { Metadata } from "next";
import { marketingFAQs, marketingHeroProps } from "@/lib/marketingData";
import { marketingBreadcrumbSchema, marketingFaqSchema, marketingOrganizationSchema, marketingProfessionalServiceSchema, marketingServiceSchema, marketingWebPageSchema, marketingWebsiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://www.thecollingwoodpress.com/marketing/",
    },
    title: "Book Marketing Services for Self Published Authors | The Collingwood Press",
    description:
        "Book marketing services built to sell more copies: Amazon Ads, BookTok, media PR, and launch campaigns. Get your custom marketing plan today.",
};


// Marketing Page Schema
// const marketingPageSchema = {
//     "@context": "https://schema.org",
//     "@graph": [
//         {
//             "@type": "WebPage",
//             "@id": "https://www.thecollingwoodpress.com/marketing/#webpage",
//             url: "https://www.thecollingwoodpress.com/marketing/",
//             name: "Book Marketing Services for Self Published Authors | The Collingwood Press",
//             description:
//                 "Book marketing services built to sell more copies: Amazon Ads, BookTok, media PR, and launch campaigns. Get your custom marketing plan today.",
//             isPartOf: {
//                 "@type": "WebSite",
//                 "@id": "https://www.thecollingwoodpress.com/#website",
//             },
//             about: {
//                 "@id": "https://www.thecollingwoodpress.com/marketing/#service",
//             },
//             mainEntity: {
//                 "@id": "https://www.thecollingwoodpress.com/marketing/#service",
//             },
//             breadcrumb: {
//                 "@id": "https://www.thecollingwoodpress.com/marketing/#breadcrumb",
//             },
//             inLanguage: "en-US",
//         },
//         {
//             "@type": "BreadcrumbList",
//             "@id": "https://www.thecollingwoodpress.com/marketing/#breadcrumb",
//             itemListElement: [
//                 {
//                     "@type": "ListItem",
//                     position: 1,
//                     name: "Home",
//                     item: "https://www.thecollingwoodpress.com/",
//                 },
//                 {
//                     "@type": "ListItem",
//                     position: 2,
//                     name: "Marketing",
//                     item: "https://www.thecollingwoodpress.com/marketing/",
//                 },
//             ],
//         },
//         {
//             "@type": "Service",
//             "@id": "https://www.thecollingwoodpress.com/marketing/#service",
//             name: "Book Marketing Services",
//             alternateName: [
//                 "Book Promotion Services",
//                 "Book Marketing for Authors",
//             ],
//             serviceType: "Book Marketing",
//             url: "https://www.thecollingwoodpress.com/marketing/",
//             description:
//                 "The Collingwood Press provides book marketing services that increase a published book's visibility and turn readers into buyers. Services include Amazon listing optimization, organic hype building through reader groups and word-of-mouth campaigns, social media advertising on Facebook, Instagram, and TikTok, influencer marketing with BookTokers, Bookstagrammers, YouTube reviewers, and podcast hosts, video marketing and cinematic book trailers, author website development, billboard advertising in locations such as Times Square and Los Angeles, email marketing campaigns, press releases and media features, SEO content marketing, book fair and literary event placement, and book launch events such as virtual launches and live readings. Campaigns are built around each book's genre and audience and tracked for conversions and royalties.",
//             provider: {
//                 "@type": "LocalBusiness",
//                 "@id": "https://www.thecollingwoodpress.com/#organization",
//             },
//             areaServed: {
//                 "@type": "Country",
//                 name: "United States",
//             },
//             audience: {
//                 "@type": "Audience",
//                 audienceType:
//                     "Self-published, indie, and traditionally published authors looking to grow book sales",
//             },
//             hasOfferCatalog: {
//                 "@type": "OfferCatalog",
//                 name: "Book Marketing Services",
//                 itemListElement: [
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Amazon Book Listing Optimization",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Organic Hype Building",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Social Media Advertising",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Influencer Marketing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Video Marketing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Book Video Trailers",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Author Website Development",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Billboard Advertising",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Email Marketing Campaigns",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Press Releases and Media Features",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Content Marketing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Book Fairs and Events",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Book Announcement Events",
//                         },
//                     },
//                 ],
//             },
//         },
//     ],
// };


// Marketing FAQ Schema
// const faqSchema = {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     mainEntity: marketingFAQs.map(({ question, answer }) => ({
//         "@type": "Question",
//         name: question,
//         acceptedAnswer: {
//             "@type": "Answer",
//             text: answer,
//         },
//     })),
// };

export default function Page() {
    return (
        <>
            <main className="bg-white text-ink">
                {/* Shared Hero - marketing props */}
                <HeroSection {...marketingHeroProps} />

                <MarketingServicesSection />
                <MarketingProcessSection />
                <AuthorBrandingSection />
                <MarketingPackagesSection />

                {/* Shared FAQ */}
                <FAQAccordion
                    items={marketingFAQs}
                    eyebrow="Marketing FAQ"
                    title="Frequently Asked Questions"
                    sectionId="marketing-faq"
                />

                {/* Shared CTA - marketing props */}
                <FinalCTA
                    eyebrow="Start Your Campaign"
                    title={
                        <>
                            Your Book Needs Readers.{" "}
                            <span className="block italic font-normal text-[#F08A82] sm:inline">
                                Let&apos;s Build the Plan.
                            </span>
                        </>
                    }
                    description={
                        <>
                            Send us your book or tell us about the title you are
                            preparing to launch. A{" "}
                            book marketing consultant
                            on our team will review your genre positioning, your
                            current market presence, and your goals, then deliver
                            a clear assessment of what a results driven campaign
                            would look like for your title. The plan is free.
                            The conversation starts when you are ready.
                        </>
                    }
                    buttonText="Get Your Custom Marketing Plan"
                    buttonHref="/contact-us/#manuscript-review"
                />
            </main>

            <script
                id="marketing-organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(marketingOrganizationSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="marketing-website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(marketingWebsiteSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="marketing-professional-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(marketingProfessionalServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="marketing-webpage-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(marketingWebPageSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="marketing-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(marketingServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="marketing-breadcrumb-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(marketingBreadcrumbSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="marketing-faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(marketingFaqSchema).replace(/</g, "\\u003c"),
                }}
            />
        </>
    );
}
