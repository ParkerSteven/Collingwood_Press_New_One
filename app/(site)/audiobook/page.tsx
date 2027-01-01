import NarratorSelectionSection from "@/components/audiobook/NarratorSelectionSection";
import ProductionStepsSection from "@/components/audiobook/ProductionStepsSection";
import AudiobookDeliverablesSection from "@/components/audiobook/AudiobookDeliverablesSection";
import StudioStandardsSection from "@/components/audiobook/StudioStandardsSection";
import AudiobookDistributionSection from "@/components/audiobook/AudiobookDistributionSection";
import FAQAccordion from "@/components/sections/FAQAccordion";
import { audiobookFAQs } from "@/lib/data";
import FinalCTA from "@/components/sections/FinalCTA";
import Hero from "@/components/sections/Hero";
import type { Metadata } from "next";
import { audiobookBreadcrumbSchema, audiobookFaqSchema, audiobookOrganizationSchema, audiobookProfessionalServiceSchema, audiobookServiceSchema, audiobookWebPageSchema, audiobookWebsiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.thecollingwoodpress.com/audiobook/",
  },
  title: "Audiobook Recording & Production Services | The Collingwood Press",
  description:
    "Turn your book into a high-quality audiobook with expert narration, studio recording, audio editing, mastering, and distribution to Audible, Apple Books, and Spotify.",
};


// Audiobook Page Schema
// const audiobookPageSchema = {
//   "@context": "https://schema.org",
//   "@graph": [
//     {
//       "@type": "WebPage",
//       "@id": "https://www.thecollingwoodpress.com/audiobook/#webpage",
//       url: "https://www.thecollingwoodpress.com/audiobook/",
//       name: "Audiobook Recording & Production Services | The Collingwood Press",
//       description:
//         "Expand your reach with audiobook production services, with expert narration, studio recording, audio editing, mastering, and distribution to Audible, Apple Books, and Spotify.",
//       isPartOf: {
//         "@type": "WebSite",
//         "@id": "https://www.thecollingwoodpress.com/#website",
//       },
//       about: {
//         "@id": "https://www.thecollingwoodpress.com/audiobook/#service",
//       },
//       mainEntity: {
//         "@id": "https://www.thecollingwoodpress.com/audiobook/#service",
//       },
//       breadcrumb: {
//         "@id": "https://www.thecollingwoodpress.com/audiobook/#breadcrumb",
//       },
//       inLanguage: "en-US",
//     },
//     {
//       "@type": "BreadcrumbList",
//       "@id": "https://www.thecollingwoodpress.com/audiobook/#breadcrumb",
//       itemListElement: [
//         {
//           "@type": "ListItem",
//           position: 1,
//           name: "Home",
//           item: "https://www.thecollingwoodpress.com/",
//         },
//         {
//           "@type": "ListItem",
//           position: 2,
//           name: "Audiobook",
//           item: "https://www.thecollingwoodpress.com/audiobook/",
//         },
//       ],
//     },
//     {
//       "@type": "Service",
//       "@id": "https://www.thecollingwoodpress.com/audiobook/#service",
//       name: "Audiobook Production Services",
//       alternateName: [
//         "Audiobook Production",
//         "Professional Audiobook Narration",
//       ],
//       serviceType: "Audiobook Production",
//       url: "https://www.thecollingwoodpress.com/audiobook/",
//       description:
//         "The Collingwood Press provides professional audiobook production that turns an author's finished manuscript into a studio-quality audiobook. The process includes a manuscript review to understand the book's tone and style, casting a voice actor who fits the book and its audience with male, female, or multiple narrators for different characters, professional studio recording, audio editing and proofing to remove mistakes, pauses, and background noise, and mastering and formatting to industry standards for platforms such as Audible and Apple Books. Authors receive a complete, release-ready audiobook with chapter exports and support to upload and distribute it across their chosen platforms. The service is available for both self-published and traditionally published authors.",
//       provider: {
//         "@type": "LocalBusiness",
//         "@id": "https://www.thecollingwoodpress.com/#organization",
//       },
//       areaServed: {
//         "@type": "Country",
//         name: "United States",
//       },
//       audience: {
//         "@type": "Audience",
//         audienceType:
//           "Self-published and traditionally published authors with finished manuscripts",
//       },
//       hasOfferCatalog: {
//         "@type": "OfferCatalog",
//         name: "Audiobook Production Services",
//         itemListElement: [
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               name: "Manuscript Review",
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               name: "Narrator Casting",
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               name: "Studio Audiobook Recording",
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               name: "Audio Editing and Proofing",
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               name: "Audiobook Mastering and Formatting",
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               name: "Audiobook Distribution Support",
//             },
//           },
//         ],
//       },
//     },
//   ],
// };



// Audiobook FAQ Schema
// const faqSchema = {
//   "@context": "https://schema.org",
//   "@type": "FAQPage",
//   mainEntity: audiobookFAQs.map(({ question, answer }) => ({
//     "@type": "Question",
//     name: question,
//     acceptedAnswer: {
//       "@type": "Answer",
//       text: answer,
//     },
//   })),
// };

const defaultGuarantees = [
  "Professional Voice Actor Narrators",
  "ACX/Audible-Compliant Files",
  "Distribution to Audible, Spotify and Libraries",
];

const defaultDescription = (
  <>
    Most self produced audiobooks lose listeners early because of flat
    narration, background noise, or files that fail platform checks.
    Our services cover narrator casting, studio recording, editing,
    mastering and distribution. You provide the manuscript.
    <br />
    <span className="text-white text-base font-semibold">
      Professional narration. Studio quality sound. Distribution-ready audiobooks.
    </span>
  </>
);

const defaultTitle = (
  <>
    Audiobook Production {''}
    <span className="text-[#E7665D] italic font-normal inline">
      Services for Authors
      <br className="hidden sm:block" />
    </span>
  </>
);

export default function AudiobookPage() {
  return (
    <>
      <main className="bg-white text-ink">
        <Hero
          className="audiobook-hero-gradient border-white/10 text-white"
          eyebrow="Studio-Grade Audiobook Production"
          title={defaultTitle}
          highlightText="Services for Authors"
          description={defaultDescription}
          firstButtonText="Get an Audiobook Quote"
          secondButtonText="Schedule a Consultation"
          guarantees={defaultGuarantees}
          showBadges={false}
        />

        <AudiobookDistributionSection />

        {/* <ProductionIntroductionSection /> */}

        <NarratorSelectionSection />
        <ProductionStepsSection />
        <AudiobookDeliverablesSection />
        <StudioStandardsSection />

        <FAQAccordion
          items={audiobookFAQs}
          eyebrow="Audiobook FAQ"
          title={
            <>
              Frequently Asked Questions{" "}
            </>
          }
          sectionId="audiobook-faq"
        />

        <FinalCTA
          eyebrow="Start Production"
          title={
            <>
              Ready to Turn Your Book into{" "}
              <span className="block italic font-normal text-[#F08A82] sm:inline">
                an Audiobook?
              </span>
            </>
          }
          description={
            <>
              Send us your manuscript. We’ll recommend the right narration
              approach and give you a quote with a clear timeline and fixed price.
            </>
          }
          buttonText="Get a Custom Production Quote"
          buttonHref="/contact-us/#manuscript-review"
        />
      </main>

      <script
        id="audiobook-organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(audiobookOrganizationSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        id="audiobook-website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(audiobookWebsiteSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        id="audiobook-professional-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(audiobookProfessionalServiceSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        id="audiobook-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(audiobookWebPageSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        id="audiobook-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(audiobookServiceSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        id="audiobook-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(audiobookBreadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        id="audiobook-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(audiobookFaqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
