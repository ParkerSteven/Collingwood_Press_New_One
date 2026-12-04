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

export const metadata: Metadata = {
    alternates: {
        canonical: "https://www.thecollingwoodpress.com/editing/",
    },
    title: "Professional Book Editing Services | The Collingwood Press",
    description:
        "Professional book editing services including developmental editing, copyediting, line editing, and proofreading. Get a free sample edit and a clear quote.",
};

// Editing FAQ Schema
const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: editingFAQs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
            "@type": "Answer",
            text: answer,
        },
    })),
};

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

            {/* Editing FAQ JSON-LD Schema */}
            <script
                id="editing-faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema).replace(
                        /</g,
                        "\\u003c"
                    ),
                }}
            />
        </>
    );
}
