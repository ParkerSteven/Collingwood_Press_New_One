import { CheckCircle2, ShieldCheck, BookOpenCheck } from "lucide-react";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FinalCTA from "@/components/sections/FinalCTA";
import { publishingFAQs } from "@/lib/data";
import PublishingDistribution from "@/components/publishing/PublishingDistribution";
import PublishingRoadmap from "@/components/publishing/PublishingRoadmap";
import PublishingFormats from "@/components/publishing/PublishingFormats";
import PublishingAdvantages from "@/components/publishing/PublishingAdvantages";
import RelatedAuthorServices from "@/components/publishing/RelatedAuthorServices";
import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import { publishingBreadcrumbSchema, publishingFaqSchema, publishingOrganizationSchema, publishingProfessionalServiceSchema, publishingServiceSchema, publishingWebPageSchema, publishingWebsiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://www.thecollingwoodpress.com/publishing/",
    },
    title:
        "Book Publishing Services for First-Time Authors | The Collingwood Press",
    description:
        "Turn your manuscript into a published book with our book publishing services, including formatting, cover design, ISBN, Amazon KDP, and global distribution.",
};

// Publishing Page Schema
// const publishingPageSchema = {
//     "@context": "https://schema.org",
//     "@graph": [
//         {
//             "@type": "WebPage",
//             "@id": "https://www.thecollingwoodpress.com/publishing/#webpage",
//             url: "https://www.thecollingwoodpress.com/publishing/",
//             name: "Book Publishing Services for First-Time Authors | The Collingwood Press",
//             description:
//                 "Turn your manuscript into a published book with our book publishing services, including formatting, cover design, ISBN, Amazon KDP, and global distribution.",
//             isPartOf: {
//                 "@type": "WebSite",
//                 "@id": "https://www.thecollingwoodpress.com/#website",
//             },
//             about: {
//                 "@id": "https://www.thecollingwoodpress.com/publishing/#service",
//             },
//             mainEntity: {
//                 "@id": "https://www.thecollingwoodpress.com/publishing/#service",
//             },
//             breadcrumb: {
//                 "@id": "https://www.thecollingwoodpress.com/publishing/#breadcrumb",
//             },
//             inLanguage: "en-US",
//         },
//         {
//             "@type": "BreadcrumbList",
//             "@id": "https://www.thecollingwoodpress.com/publishing/#breadcrumb",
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
//                     name: "Publishing",
//                     item: "https://www.thecollingwoodpress.com/publishing/",
//                 },
//             ],
//         },
//         {
//             "@type": "Service",
//             "@id": "https://www.thecollingwoodpress.com/publishing/#service",
//             name: "Book Publishing Services",
//             alternateName: [
//                 "Self-Publishing Services",
//                 "Amazon Book Publishing",
//             ],
//             serviceType: "Book Publishing",
//             url: "https://www.thecollingwoodpress.com/publishing/",
//             description:
//                 "The Collingwood Press provides book publishing services that take an author's finished manuscript from final draft to published book. Each author works with a dedicated project manager through every step: manuscript review, a publishing strategy built around the author's chosen platforms, professional formatting to industry standards for print and digital, and full setup and quality checks until the book goes live. Books are published in ebook, paperback, and hardcover formats on platforms including Amazon KDP and Barnes & Noble. The team also publishes children's picture books, turning finished illustrations into shelf-ready layouts. Authors receive all their files, full platform access, and keep complete ownership and control of their book.",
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
//                     "Authors with finished manuscripts, self-publishing authors, and children's book authors",
//             },
//             hasOfferCatalog: {
//                 "@type": "OfferCatalog",
//                 name: "Book Publishing Services",
//                 itemListElement: [
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Manuscript Review",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Publishing Platform Strategy",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Book Formatting",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Amazon KDP Publishing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Ebook Publishing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Paperback & Hardcover Publishing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Children's Book Publishing",
//                         },
//                     },
//                 ],
//             },
//         },
//     ],
// };

// Publishing FAQ Schema
// const faqSchema = {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     mainEntity: publishingFAQs.map(({ question, answer }) => ({
//         "@type": "Question",
//         name: question,
//         acceptedAnswer: {
//             "@type": "Answer",
//             text: answer,
//         },
//     })),
// };

const defaultDescription = (
    <>
        Your manuscript deserves a professional publishing journey.
        Our book publishing services turn your raw draft into a retail ready
        hardcover, paperback, and eBook. We handle the full production process.
        <br />
        <span className="text-white text-base font-semibold">
            You retain 100% of your copyright and royalties.
        </span>
    </>
);

const defaultTitle = (
    <>
        Book Publishing Services for{" "}
        <span className="text-[#E7665D] italic font-normal inline">
            First{" "}
        </span>
        <br />
        <span className="text-[#E7665D] italic font-normal inline">
            Time Authors
            <br className="hidden sm:block" />
        </span>
    </>
);

export default function PublishingPage() {
    return (
        <>
            <main className="bg-white text-ink">
                <Hero
                    className="publishing-hero-gradient"
                    eyebrow="Full Service Independent Trade Publishing"
                    title={defaultTitle}
                    highlightText="Ghostwriting Services"
                    titleSuffix=""
                    description={defaultDescription}
                    firstButtonText="Submit Manuscript for Publishing"
                    secondButtonText="Explore The 6 Steps Journey"
                    guarantees={[
                        {
                            text: "Ingram Global Wholesale Distribution",
                            icon: CheckCircle2,
                        },
                        {
                            text: "100% Author Copyright & Royalties",
                            icon: ShieldCheck,
                        },
                        {
                            text: "Custom InDesign Craftsmanship",
                            icon: BookOpenCheck,
                        },
                    ]}
                    showBadges={false}
                />

                <PublishingDistribution />
                <PublishingRoadmap />
                <PublishingFormats />
                <PublishingAdvantages />
                <RelatedAuthorServices />

                <FAQAccordion
                    items={publishingFAQs}
                    eyebrow="Publishing FAQ"
                    title={<>Frequently Asked Questions</>}
                    sectionId="publishing-faq"
                />

                <FinalCTA
                    eyebrow="Start Publishing Today"
                    title={
                        <>
                            Your Manuscript Is Ready.{" "}
                            <span className="block italic font-normal text-[#F08A82] sm:inline">
                                Let Us Publish It.
                            </span>
                        </>
                    }
                    description={
                        <>
                            Send us your manuscript or your opening chapters.
                            A senior editor will review your work and provide
                            a candid, no obligation assessment of where it
                            stands and what it needs. Whether you are weeks
                            from publication or still refining your first
                            draft, our{" "}
                            book publishing services{" "}
                            team will map the clearest path from manuscript
                            to marketplace. The right publishing partner
                            makes all the difference, and we are ready to prove it.
                        </>
                    }
                    buttonText="Submit Manuscript for Free Editorial Review"
                    buttonHref="/contact-us/#manuscript-review"
                />
            </main>


            <script
                id="publishing-organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(publishingOrganizationSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="publishing-website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(publishingWebsiteSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="publishing-professional-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(publishingProfessionalServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="publishing-webpage-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(publishingWebPageSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="publishing-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(publishingServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="publishing-breadcrumb-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(publishingBreadcrumbSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="publishing-faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(publishingFaqSchema).replace(/</g, "\\u003c"),
                }}
            />
        </>
    );
}
