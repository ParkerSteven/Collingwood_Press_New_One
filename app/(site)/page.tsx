import Hero from "@/components/sections/Hero";
import StatBar from "@/components/sections/StatBar";
import PlatformLogos from "@/components/sections/PlatformLogos";
import Testimonials from "@/components/sections/Testimonials";
import TrustBand from "@/components/sections/TrustBand";
import ServicesGrid from "@/components/sections/ServicesGrid";
import MarketingServices from "@/components/sections/MarketingServices";
import ManuscriptCTA from "@/components/sections/ManuscriptCTA";
import FinalCTA from "@/components/sections/FinalCTA";
import FAQAccordion from "@/components/sections/FAQAccordion";
import { faqs, stats } from "@/lib/data";
import HomeBlogs from "@/components/sections/HomeBlogs";
import BookCarousel from "@/components/sections/BookCovers";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "Trusted Book Publishing Company | The Collingwood Press",

  description:
    "Looking for a book publishing company? Get writing, editing, publishing, marketing, distribution, and audiobook production with The Collingwood Press.",

  alternates: {
    canonical: "https://www.thecollingwoodpress.com/",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        href="/heroSec_bg.webp"
        as="image"
        media="(min-width: 1024px)"
        fetchPriority="high"
      />
      <main>
        <Hero className="hero-section-background"
          firstButtonText="Get a Free Publishing Consultation"
          secondButtonText="Talk to a Senior Editor"
        />
        <StatBar stats={stats} />
        <PlatformLogos />
        <Testimonials />
        <TrustBand />
        <ServicesGrid />
        <BookCarousel />
        <MarketingServices />
        <ManuscriptCTA />
        <FAQAccordion
          items={faqs}
          eyebrow="What Authors Want to Know"
          title={
            <>
              Book Publishing FAQs:{" "}
              <span className="italic text-[#E7665D]">
                What Authors Ask Before They Start
              </span>
            </>
          }
          sectionId="faq"
        />
        <HomeBlogs />
        <FinalCTA />
      </main>
      <script
        id="homepage-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
