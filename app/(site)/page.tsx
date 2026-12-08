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

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id":
        "https://www.thecollingwoodpress.com/#organization",
      name: "The Collingwood Press",
      legalName: "Hambone Publishers LLC",
      alternateName: "The Collingwood Press",
      url: "https://www.thecollingwoodpress.com/",

      logo: {
        "@type": "ImageObject",
        "@id":
          "https://www.thecollingwoodpress.com/#logo",
        url:
          "https://www.thecollingwoodpress.com/assets/images/Collingwood-Site-Logo.png",
      },

      image: {
        "@type": "ImageObject",
        "@id":
          "https://www.thecollingwoodpress.com/#primaryimage",
        url:
          "https://www.thecollingwoodpress.com/assets/images/Collingwood-Site-Logo.png",
      },

      description:
        "The Collingwood Press is a Fort Worth, Texas-based independent book publishing company and imprint of Hambone Publishers, offering ghostwriting, editing, cover design, book marketing, distribution, and audiobook production.",

      telephone: "+19362233644",
      email: "contact@thecollingwoodpress.com",

      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+19362233644",
        contactType: "customer service",
        areaServed: "US",
        availableLanguage: "English",
      },

      address: {
        "@type": "PostalAddress",
        streetAddress: "6777 Camp Bowie Blvd",
        addressLocality: "Fort Worth",
        addressRegion: "TX",
        postalCode: "76116",
        addressCountry: "US",
      },

      geo: {
        "@type": "GeoCoordinates",
        latitude: 32.72037122788938,
        longitude: -97.4339853448605,
      },

      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],

      areaServed: {
        "@type": "Country",
        name: "United States",
      },

      priceRange: "$$",

      knowsAbout: [
        "Book Publishing",
        "Ghostwriting",
        "Book Editing",
        "Book Marketing",
        "Book Cover Design",
        "Book Distribution",
        "Audiobook Production",
      ],

      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Book Publishing Services",
        itemListElement: [
          ["ghostwriting-service", "Ghostwriting", "ghostwriting"],
          ["editing-service", "Book Editing", "editing"],
          ["publishing-service", "Book Publishing", "publishing"],
          ["marketing-service", "Book Marketing", "marketing"],
          ["audiobook-service", "Audiobook Production", "audiobook"],
        ].map(([id, name, path]) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id":
              `https://www.thecollingwoodpress.com/#${id}`,
            name,
            url:
              `https://www.thecollingwoodpress.com/${path}/`,
          },
        })),
      },

      sameAs: [
        "https://www.facebook.com/theCollingwoodpress",
        "https://www.instagram.com/thecollingwoodpress/",
        "https://www.linkedin.com/company/collingwood-press/",
        "https://www.tiktok.com/@thecollingwoodpress",
        "https://x.com/CollingwoodUS",
        "https://www.g2.com/sellers/collingwood-press",
        "https://www.reviews.io/company-reviews/store/www.thecollingwoodpress.com",
        "https://www.bbb.org/us/tx/livingston/profile/book-publishers/collingwood-press-0825-1000231047/",
        "https://www.trustpilot.com/review/thecollingwoodpress.com",
      ],
    },

    {
      "@type": "WebSite",
      "@id":
        "https://www.thecollingwoodpress.com/#website",
      url: "https://www.thecollingwoodpress.com/",
      name: "The Collingwood Press",
      alternateName: "The Collingwood Press",
      publisher: {
        "@id":
          "https://www.thecollingwoodpress.com/#organization",
      },
      inLanguage: "en-US",
    },

    {
      "@type": "WebPage",
      "@id":
        "https://www.thecollingwoodpress.com/#webpage",
      url: "https://www.thecollingwoodpress.com/",
      name: "The Collingwood Press | Book Publishing Services",
      isPartOf: {
        "@id":
          "https://www.thecollingwoodpress.com/#website",
      },
      about: {
        "@id":
          "https://www.thecollingwoodpress.com/#organization",
      },
      publisher: {
        "@id":
          "https://www.thecollingwoodpress.com/#organization",
      },
      primaryImageOfPage: {
        "@id":
          "https://www.thecollingwoodpress.com/#primaryimage",
      },
      inLanguage: "en-US",
    },

    {
      "@type": "Service",
      "@id":
        "https://www.thecollingwoodpress.com/#book-publishing-service",
      name: "Book Publishing Services",
      description:
        "Complete book publishing services including writing, editing, cover design, distribution, marketing, and audiobook production for authors.",
      serviceType: "Book Publishing",
      provider: {
        "@id":
          "https://www.thecollingwoodpress.com/#organization",
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
      url: "https://www.thecollingwoodpress.com/",
    },
  ],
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
        id="homepage-site-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(siteSchema).replace(/</g, "\\u003c"),
        }}
      />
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
