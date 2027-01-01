import HeroSection from "@/components/sections/HeroSection";
import FAQAccordion from "@/components/sections/FAQAccordion";
import FinalCTA from "@/components/sections/FinalCTA";
import { editingFAQs } from "@/lib/data";
import { CheckCircle2, ShieldCheck, FileCheck2 } from "lucide-react";
import SelfPublishedAuthors from "@/components/editing/SelfPublishedAuthors";
import EditingTiers from "@/components/editing/EditingTiers";
import EditingProcess from "@/components/editing/EditingProcess";
import EditingDeliverables from "@/components/editing/EditingDeliverables";
import type { Metadata } from "next";
import { editingBreadcrumbSchema, editingFaqSchema, editingOrganizationSchema, editingProfessionalServiceSchema, editingServiceSchema, editingWebPageSchema, editingWebsiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://www.thecollingwoodpress.com/editing/",
    },
    title: "Professional Book Editing Services | The Collingwood Press",
    description:
        "Professional book editing services including developmental editing, copyediting, line editing, and proofreading. Get a free sample edit and a clear quote.",
};


// Editing Page Schema
// const editingPageSchema = {
//     "@context": "https://schema.org",
//     "@graph": [
//         {
//             "@type": "WebPage",
//             "@id": "https://www.thecollingwoodpress.com/editing/#webpage",
//             url: "https://www.thecollingwoodpress.com/editing/",
//             name: "Professional Book Editing Services | The Collingwood Press",
//             description:
//                 "Professional book editing services including developmental editing, copyediting, line editing, and proofreading. Get a free sample edit and a clear quote.",
//             isPartOf: {
//                 "@type": "WebSite",
//                 "@id": "https://www.thecollingwoodpress.com/#website",
//             },
//             about: {
//                 "@id": "https://www.thecollingwoodpress.com/editing/#service",
//             },
//             mainEntity: {
//                 "@id": "https://www.thecollingwoodpress.com/editing/#service",
//             },
//             breadcrumb: {
//                 "@id": "https://www.thecollingwoodpress.com/editing/#breadcrumb",
//             },
//             inLanguage: "en-US",
//         },
//         {
//             "@type": "BreadcrumbList",
//             "@id": "https://www.thecollingwoodpress.com/editing/#breadcrumb",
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
//                     name: "Editing",
//                     item: "https://www.thecollingwoodpress.com/editing/",
//                 },
//             ],
//         },
//         {
//             "@type": "Service",
//             "@id": "https://www.thecollingwoodpress.com/editing/#service",
//             name: "Book Editing Services",
//             alternateName: [
//                 "Manuscript Editing",
//                 "Professional Book Editing Services",
//             ],
//             serviceType: "Book Editing",
//             url: "https://www.thecollingwoodpress.com/editing/",
//             description:
//                 "The Collingwood Press provides professional book editing services that refine a manuscript's structure, flow, clarity, and accuracy while preserving the author's voice. Services include developmental editing for structure, pacing, and chapter flow; line editing for sentence flow, tone, and readability; copy editing for grammar, punctuation, spelling, and consistency; proofreading as the final check for typos and formatting issues; and comprehensive book editing that combines multiple editing layers from early draft to final version. Authors receive a fully edited manuscript with tracked changes, a detailed editorial note explaining key improvements, and clear guidance for applying feedback, with open communication throughout the process.",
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
//                     "Authors with completed or draft manuscripts preparing for publication",
//             },
//             hasOfferCatalog: {
//                 "@type": "OfferCatalog",
//                 name: "Book Editing Services",
//                 itemListElement: [
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Developmental Editing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Line Editing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Copy Editing",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Proofreading",
//                         },
//                     },
//                     {
//                         "@type": "Offer",
//                         itemOffered: {
//                             "@type": "Service",
//                             name: "Comprehensive Book Editing",
//                         },
//                     },
//                 ],
//             },
//         },
//     ],
// };


// Editing FAQ Schema
// const faqSchema = {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     mainEntity: editingFAQs.map(({ question, answer }) => ({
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
        <span className="text-white font-semibold">
            Great books deserve more than a basic proofread.
        </span>
        <br />
        Need more than a spell check before readers see your book? At The
        Collingwood Press, we offer proofreading, copyediting, line editing,
        and developmental editing so your book gets exactly what it needs.
        <br />
        <span className="text-white font-semibold">
            {" "}Every word refined. Every chapter strengthened. Your story perfected.
        </span>
    </>
);

export default function Page() {
    return (
        <>
            <main className="bg-white text-ink">
                <HeroSection
                    className="editing-hero-gradient"
                    eyebrow="BOOK EDITING & PUBLISHING EXPERTS"
                    title="Book Editing"
                    highlightText="& Proofreading Services"
                    description={defaultDescription}
                    firstButtonText="Get a Editing Quote"
                    secondButtonText="Schedule a Consultation"
                    guarantees={[
                        {
                            text: "Experienced Trade Press Editors",
                            icon: CheckCircle2,
                        },
                        {
                            text: "Chicago Manual of Style current edition",
                            icon: ShieldCheck,
                        },
                        {
                            text: "Track Changes & Direct Phone Consultations",
                            icon: FileCheck2,
                        },
                    ]}
                />

                <SelfPublishedAuthors />
                <EditingTiers />
                <EditingProcess />
                <EditingDeliverables />

                <FAQAccordion
                    items={editingFAQs}
                    eyebrow="Editing FAQ"
                    title={<>Frequently Asked Questions</>}
                    sectionId="editing-faq"
                />

                <FinalCTA
                    eyebrow="Start Your Edit"
                    title={
                        <>
                            Your Manuscript Is Ready{" "}
                            <span className="block italic font-normal text-[#F08A82] sm:inline">
                                for a Professional Editor.
                            </span>
                        </>
                    }
                    description={
                        <>
                            Send us your manuscript or your first 1,000 words.
                            A senior editor will review the opening pages,
                            tell you which editing levels your book needs,
                            and provide a quote with a fixed price and a
                            clear timeline. The sample edit is free.
                            The quote is free. The conversation starts
                            when you are ready.
                        </>
                    }
                    buttonText="Get a Quote for Your Manuscript"
                    buttonHref="/contact-us/#manuscript-review"
                />
            </main>

            <script
                id="editing-organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(editingOrganizationSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="editing-website-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(editingWebsiteSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="editing-professional-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(editingProfessionalServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="editing-webpage-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(editingWebPageSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="editing-service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(editingServiceSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="editing-breadcrumb-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(editingBreadcrumbSchema).replace(/</g, "\\u003c"),
                }}
            />

            <script
                id="editing-faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(editingFaqSchema).replace(/</g, "\\u003c"),
                }}
            />
        </>
    );
}
