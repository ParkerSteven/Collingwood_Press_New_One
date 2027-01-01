import { ghostwritingFAQs } from "@/lib/data";
import WhoWeWriteFor from "@/components/ghostwriting/WhoWeWriteFor";
import GhostwritingGenres from "@/components/ghostwriting/GhostwritingGenres";
import GhostwritingProcess from "@/components/ghostwriting/GhostwritingProcess";
import GhostwritingDeliverables from "@/components/ghostwriting/GhostwritingDeliverables";
import HumanGhostwriting from "@/components/ghostwriting/HumanGhostwriting";
import GhostwritingPricing from "@/components/ghostwriting/GhostwritingPricing";
import type { Metadata } from "next";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FinalCTA from "@/components/sections/FinalCTA";
import Hero from "@/components/sections/Hero";
import { ghostwritingBreadcrumbSchema, ghostwritingFaqSchema, ghostwritingOrganizationSchema, ghostwritingProfessionalServiceSchema, ghostwritingServiceSchema, ghostwritingWebPageSchema, ghostwritingWebsiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://www.thecollingwoodpress.com/ghostwriting/",
    },
    title:
        "Professional Ghostwriting Services | The Collingwood Press",
    description:
        "Turn your ideas into a book with professional ghostwriting services. Work with experienced writers, retain full rights, and keep your story confidential.",
};

// Ghostwriting FAQ Schema
// const faqSchema = {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     mainEntity: ghostwritingFAQs.map(({ question, answer }) => ({
//         "@type": "Question",
//         name: question,
//         acceptedAnswer: {
//             "@type": "Answer",
//             text: answer,
//         },
//     })),
// };


// const ghostwritingPageSchema = {
//     "@context": "https://schema.org",
//     "@graph": [
//         {
//             "@type": "WebPage",
//             "@id": "https://www.thecollingwoodpress.com/ghostwriting/#webpage",
//             url: "https://www.thecollingwoodpress.com/ghostwriting/",
//             name: "Professional Ghostwriting Services | The Collingwood Press",
//             description:
//                 "Turn your ideas into a book with professional ghostwriting services. Work with experienced writers, retain full rights, and keep your story confidential.",
//             isPartOf: {
//                 "@type": "WebSite",
//                 "@id": "https://www.thecollingwoodpress.com/#website",
//             },
//             about: {
//                 "@id": "https://www.thecollingwoodpress.com/ghostwriting/#service",
//             },
//             mainEntity: {
//                 "@id": "https://www.thecollingwoodpress.com/ghostwriting/#service",
//             },
//             breadcrumb: {
//                 "@id": "https://www.thecollingwoodpress.com/ghostwriting/#breadcrumb",
//             },
//             inLanguage: "en-US",
//         },
//         {
//             "@type": "BreadcrumbList",
//             "@id": "https://www.thecollingwoodpress.com/ghostwriting/#breadcrumb",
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
//                     name: "Ghostwriting",
//                     item: "https://www.thecollingwoodpress.com/ghostwriting/",
//                 },
//             ],
//         },
//         {
//             "@type": "Service",
//             "@id": "https://www.thecollingwoodpress.com/ghostwriting/#service",
//             name: "Ghostwriting Services",
//             alternateName: [
//                 "Book Ghostwriting",
//                 "Professional Ghostwriting Services",
//             ],
//             serviceType: "Book Ghostwriting",
//             url: "https://www.thecollingwoodpress.com/ghostwriting/",
//             description:
//                 "The Collingwood Press provides professional ghostwriting services that turn an author's ideas, life story, or expertise into a complete, publish-ready book written in their own voice. The process includes an author questionnaire, an interview call, recorded chapter-by-chapter conversations, a chapter outline, full manuscript writing, and revision rounds until the book sounds like the author. Ghostwriters cover self-help, business and finance, health and wellness, memoirs and biographies, thrillers and mysteries, and romance and contemporary fiction. Authors keep full credit, their name on the cover, and 100% of their royalties.",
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
//                     "Aspiring authors, business owners, experts, and individuals writing memoirs",
//             },
//             hasOfferCatalog: {
//                 "@type": "OfferCatalog",
//                 name: "Ghostwriting Services",
//                 itemListElement: [
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Self-Help & Personal Development Ghostwriting",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Business & Finance Ghostwriting",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Health & Wellness Ghostwriting",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Memoir & Biography Ghostwriting",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Thriller & Mystery Novel Ghostwriting",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Romance & Contemporary Fiction Ghostwriting",
//                         },
//                     },
//                 ],
//             },
//         },
//     ],
// };


const defaultGuarantees = [
    "100% Confidential",
    "Professional Ghostwriters",
    "Full Copyright Ownership",
];

const defaultTitle = (
    <>
        Professional <br />
        <span className="text-[#E7665D] italic font-normal inline">
            Ghostwriting Services
            <br className="hidden sm:block" />
        </span>
    </>
);

const defaultDescription = (
    <>
        <br />
        <p className="relative bottom-6">
            Bring your book idea to life with professional ghostwriting
            services. Work with experienced writers who understand your
            vision, capture your voice, and help turn your ideas into a
            professionally written manuscript.
            <br />
            <span className="text-white font-semibold text-base">
                {" "}Your vision. Your voice. A professionally written manuscript.
            </span>
        </p>
    </>
);

export default function Page() {
    return (
        <>
            <main className="bg-white text-ink">
                <Hero
                    className="ghost-hero-gradient border-white/10 text-white"
                    eyebrow="Confidential Collaborative Ghostwriting"
                    title={defaultTitle}
                    highlightText="Ghostwriting Services"
                    titleSuffix=""
                    description={defaultDescription}
                    firstButtonText="Get a Ghostwriting Quote"
                    secondButtonText="Schedule a Consultation"
                    guarantees={defaultGuarantees}
                    showBadges={false}
                />

                <WhoWeWriteFor />
                <GhostwritingGenres />
                <GhostwritingProcess />
                <GhostwritingDeliverables />
                <HumanGhostwriting />
                <GhostwritingPricing />

                <FAQAccordion
                    items={ghostwritingFAQs}
                    eyebrow="Ghostwriting FAQ"
                    title={<>Frequently Asked Questions </>}
                    sectionId="editing-faq"
                />

                <FinalCTA
                    eyebrow="Start Your Book"
                    title={
                        <>
                            Ready to Hire a Ghostwriter{" "}
                            <span className="block italic font-normal text-[#F08A82] sm:inline">
                                for Your Book?
                            </span>
                        </>
                    }
                    description={
                        <>
                            Tell us about your project. A consultation call will cover
                            your subject, your goals, your timeline, and how involved
                            you want to be in the writing process. From there, we
                            will recommend the right ghostwriter, scope the project,
                            and provide a clear quote. The conversation is free and
                            confidential.
                        </>
                    }
                    buttonText="Get a Ghostwriting Quote"
                    buttonHref="/contact-us/#manuscript-review"
                />
            </main>

            <script
                id="ghostwriting-organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(ghostwritingOrganizationSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="ghostwriting-website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(ghostwritingWebsiteSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="ghostwriting-professional-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(ghostwritingProfessionalServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="ghostwriting-webpage-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(ghostwritingWebPageSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="ghostwriting-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(ghostwritingServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="ghostwriting-breadcrumb-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(ghostwritingBreadcrumbSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="ghostwriting-faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(ghostwritingFaqSchema).replace(/</g, "\\u003c"),
                }}
            />
        </>
    );
}
