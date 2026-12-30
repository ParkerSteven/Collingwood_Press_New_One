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

// const siteSchema = {
//   "@context": "https://schema.org",
//   "@graph": [
//     {
//       "@type": "WebPage",
//       "@id": "https://www.thecollingwoodpress.com/#webpage",
//       url: "https://www.thecollingwoodpress.com/",
//       name: "Trusted Book Publishing Company | The Collingwood Press",
//       description:
//         "The Collingwood Press provides professional ghostwriting, book editing, publishing, cover and interior design, book marketing, distribution, and audiobook production services for authors. Authors retain 100% of their copyright and royalties.",
//       isPartOf: {
//         "@id": "https://www.thecollingwoodpress.com/#website",
//       },
//       about: {
//         "@id": "https://www.thecollingwoodpress.com/#organization",
//       },
//       publisher: {
//         "@id": "https://www.thecollingwoodpress.com/#organization",
//       },
//       primaryImageOfPage: {
//         "@id": "https://www.thecollingwoodpress.com/#primaryimage",
//       },
//       inLanguage: "en-US",
//     },
//     {
//       "@type": "WebSite",
//       "@id": "https://www.thecollingwoodpress.com/#website",
//       url: "https://www.thecollingwoodpress.com/",
//       name: "The Collingwood Press",
//       inLanguage: "en-US",
//       publisher: {
//         "@id": "https://www.thecollingwoodpress.com/#organization",
//       },
//     },
//     {
//       "@type": "LocalBusiness",
//       "@id": "https://www.thecollingwoodpress.com/#organization",
//       name: "The Collingwood Press",
//       legalName: "Hambone Publishers LLC",
//       alternateName: "The Collingwood Press",
//       slogan: "Trusted Book Publishing Company & Author Services",
//       url: "https://www.thecollingwoodpress.com/",

//       description:
//         "The Collingwood Press is a Fort Worth, Texas-based independent book publishing company and imprint of Hambone Publishers LLC. Its services include professional ghostwriting; proofreading, copyediting, line editing, and developmental editing; book publishing and production, including cover design, interior design, formatting, ISBN and metadata setup, and distribution; book marketing; and audiobook production. Authors retain ownership of their copyright and royalties.",

//       telephone: "+19362233644",
//       email: "contact@thecollingwoodpress.com",

//       logo: {
//         "@type": "ImageObject",
//         "@id": "https://www.thecollingwoodpress.com/#logo",
//         url: "https://www.thecollingwoodpress.com/assets/images/Collingwood-Site-Logo.png",
//       },

//       image: {
//         "@type": "ImageObject",
//         "@id": "https://www.thecollingwoodpress.com/#primaryimage",
//         url: "https://www.thecollingwoodpress.com/assets/images/Collingwood-Site-Logo.png",
//       },

//       address: {
//         "@type": "PostalAddress",
//         streetAddress: "6777 Camp Bowie Blvd",
//         addressLocality: "Fort Worth",
//         addressRegion: "TX",
//         postalCode: "76116",
//         addressCountry: "US",
//       },

//       geo: {
//         "@type": "GeoCoordinates",
//         latitude: 32.72037122788938,
//         longitude: -97.4339853448605,
//       },

//       areaServed: {
//         "@type": "Country",
//         name: "United States",
//       },

//       contactPoint: {
//         "@type": "ContactPoint",
//         telephone: "+19362233644",
//         email: "contact@thecollingwoodpress.com",
//         contactType: "customer service",
//         areaServed: "US",
//         availableLanguage: "English",
//       },

//       parentOrganization: {
//         "@type": "Organization",
//         name: "Hambone Publishers LLC",
//       },

//       knowsAbout: [
//         "Book Publishing",
//         "Book Ghostwriting",
//         "Proofreading",
//         "Copyediting",
//         "Line Editing",
//         "Developmental Editing",
//         "Book Cover Design",
//         "Book Interior Design",
//         "Book Formatting and Typesetting",
//         "ISBN Registration and Book Metadata",
//         "Book Distribution",
//         "Book Marketing",
//         "Amazon Listing Optimization",
//         "Social Media Marketing",
//         "Email Marketing",
//         "Paid Book Advertising",
//         "Public Relations and Media Outreach",
//         "Audiobook Narration and Production",
//       ],

//       sameAs: [
//         "https://www.facebook.com/theCollingwoodpress",
//         "https://www.instagram.com/thecollingwoodpress/",
//         "https://www.linkedin.com/company/collingwood-press/",
//         "https://www.tiktok.com/@thecollingwoodpress",
//         "https://x.com/CollingwoodUS",
//         "https://www.g2.com/sellers/the-collingwood-press",
//         "https://www.reviews.io/company-reviews/store/www.thecollingwoodpress.com",
//         "https://www.bbb.org/us/tx/fort-worth/profile/publishers-book/the-collingwood-press-0825-1000231047",
//         "https://www.trustpilot.com/review/thecollingwoodpress.com",
//       ],

//       hasOfferCatalog: {
//         "@type": "OfferCatalog",
//         name: "Book Publishing Services",
//         itemListElement: [
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               "@id": "https://www.thecollingwoodpress.com/ghostwriting/#service",
//               name: "Professional Ghostwriting Services",
//               serviceType: "Book Ghostwriting",
//               url: "https://www.thecollingwoodpress.com/ghostwriting/",
//               provider: {
//                 "@id": "https://www.thecollingwoodpress.com/#organization",
//               },
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               "@id": "https://www.thecollingwoodpress.com/editing/#service",
//               name: "Book Editing & Proofreading Services",
//               serviceType:
//                 "Proofreading, Copyediting, Line Editing, and Developmental Editing",
//               url: "https://www.thecollingwoodpress.com/editing/",
//               provider: {
//                 "@id": "https://www.thecollingwoodpress.com/#organization",
//               },
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               "@id": "https://www.thecollingwoodpress.com/publishing/#service",
//               name: "Book Publishing Services for First-Time Authors",
//               serviceType: "Book Publishing and Production",
//               url: "https://www.thecollingwoodpress.com/publishing/",
//               provider: {
//                 "@id": "https://www.thecollingwoodpress.com/#organization",
//               },
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               "@id": "https://www.thecollingwoodpress.com/marketing/#service",
//               name: "Book Marketing Services for Self-Published Authors",
//               serviceType: "Book Marketing and Promotion",
//               url: "https://www.thecollingwoodpress.com/marketing/",
//               provider: {
//                 "@id": "https://www.thecollingwoodpress.com/#organization",
//               },
//             },
//           },
//           {
//             "@type": "Offer",
//             itemOffered: {
//               "@type": "Service",
//               "@id": "https://www.thecollingwoodpress.com/audiobook/#service",
//               name: "Audiobook Production Services for Authors",
//               serviceType: "Audiobook Recording and Production",
//               url: "https://www.thecollingwoodpress.com/audiobook/",
//               provider: {
//                 "@id": "https://www.thecollingwoodpress.com/#organization",
//               },
//             },
//           },
//         ],
//       },
//     },
//   ],
// };



const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.thecollingwoodpress.com/#webpage",
      url: "https://www.thecollingwoodpress.com/",
      name: "Trusted Book Publishing Company | The Collingwood Press",
      description:
        "The Collingwood Press provides professional ghostwriting, book editing, publishing, cover and interior design, book marketing, distribution, and audiobook production services for authors. Authors retain 100% of their copyright and royalties.",
      isPartOf: {
        "@id": "https://www.thecollingwoodpress.com/#website",
      },
      about: {
        "@id": "https://www.thecollingwoodpress.com/#organization",
      },
      publisher: {
        "@id": "https://www.thecollingwoodpress.com/#organization",
      },
      primaryImageOfPage: {
        "@id": "https://www.thecollingwoodpress.com/#primaryimage",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.thecollingwoodpress.com/#website",
      name: "The Collingwood Press",
      url: "https://www.thecollingwoodpress.com/",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://www.thecollingwoodpress.com/#organization",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://www.thecollingwoodpress.com/#organization",
      name: "The Collingwood Press",
      legalName: "Hambone Publishers LLC",
      alternateName: "The Collingwood Press",
      slogan: "Trusted Book Publishing Company & Author Services",
      url: "https://www.thecollingwoodpress.com/",
      description:
        "The Collingwood Press provides full-service book publishing with professional writing, senior editorial support, original cover design, and worldwide marketing and distribution.",
      telephone: "+1-936-223-3644",
      email: "contact@thecollingwoodpress.com",

      logo: {
        "@type": "ImageObject",
        "@id": "https://www.thecollingwoodpress.com/#logo",
        url: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
      },

      image: {
        "@id": "https://www.thecollingwoodpress.com/#primaryimage",
      },

      address: {
        "@type": "PostalAddress",
        streetAddress: "6777 Camp Bowie Blvd",
        addressLocality: "Fort Worth",
        addressRegion: "Texas",
        postalCode: "76116",
        addressCountry: "US",
      },

      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-936-223-3644",
        email: "contact@thecollingwoodpress.com",
        contactType: "customer service",
        areaServed: "Worldwide",
        availableLanguage: "English",
      },

      sameAs: [
        "https://www.facebook.com/theCollingwoodpress",
        "https://www.instagram.com/thecollingwoodpress/",
        "https://www.linkedin.com/company/collingwood-press/",
        "https://www.tiktok.com/@thecollingwoodpress",
        "https://x.com/CollingwoodUS",
        "https://www.g2.com/sellers/the-collingwood-press",
        "https://www.reviews.io/company-reviews/store/www.thecollingwoodpress.com",
        "https://www.bbb.org/us/tx/fort-worth/profile/publishers-book/the-collingwood-press-0825-1000231047",
        "https://www.trustpilot.com/review/thecollingwoodpress.com",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.thecollingwoodpress.com/#localbusiness",
      name: "The Collingwood Press",
      url: "https://www.thecollingwoodpress.com/",

      logo: {
        "@id": "https://www.thecollingwoodpress.com/#logo",
      },

      image: {
        "@id": "https://www.thecollingwoodpress.com/#primaryimage",
      },

      description:
        "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",

      foundingDate: "2009",
      telephone: "+1-936-223-3644",
      email: "contact@thecollingwoodpress.com",

      address: {
        "@type": "PostalAddress",
        streetAddress: "6777 Camp Bowie Blvd",
        addressLocality: "Fort Worth",
        addressRegion: "Texas",
        postalCode: "76116",
        addressCountry: "US",
      },

      geo: {
        "@type": "GeoCoordinates",
        latitude: 32.72037122788938,
        longitude: -97.4339853448605,
      },

      areaServed: "Worldwide",

      parentOrganization: {
        "@id": "https://www.thecollingwoodpress.com/#organization",
      },

      knowsAbout: [
        "Book publishing",
        "Ghostwriting",
        "Book editing",
        "Proofreading",
        "Copyediting",
        "Line editing",
        "Developmental editing",
        "Book cover design",
        "Book interior formatting and typesetting",
        "ISBN registration and book metadata",
        "Book marketing and publicity",
        "Amazon listing optimization",
        "Social media marketing",
        "Email marketing",
        "Paid book advertising",
        "Public relations and media outreach",
        "Audiobook production",
        "Book distribution",
      ],

      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Book Publishing Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": "https://www.thecollingwoodpress.com/ghostwriting/#service",
              name: "Professional Ghostwriting Services",
              serviceType: "Book Ghostwriting",
              url: "https://www.thecollingwoodpress.com/ghostwriting/",
              provider: {
                "@id": "https://www.thecollingwoodpress.com/#organization",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": "https://www.thecollingwoodpress.com/editing/#service",
              name: "Book Editing & Proofreading Services",
              serviceType:
                "Proofreading, Copyediting, Line Editing, and Developmental Editing",
              url: "https://www.thecollingwoodpress.com/editing/",
              provider: {
                "@id": "https://www.thecollingwoodpress.com/#organization",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": "https://www.thecollingwoodpress.com/publishing/#service",
              name: "Book Publishing Services for First-Time Authors",
              serviceType: "Book Publishing and Production",
              url: "https://www.thecollingwoodpress.com/publishing/",
              provider: {
                "@id": "https://www.thecollingwoodpress.com/#organization",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": "https://www.thecollingwoodpress.com/marketing/#service",
              name: "Book Marketing Services for Self-Published Authors",
              serviceType: "Book Marketing and Promotion",
              url: "https://www.thecollingwoodpress.com/marketing/",
              provider: {
                "@id": "https://www.thecollingwoodpress.com/#organization",
              },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": "https://www.thecollingwoodpress.com/audiobook/#service",
              name: "Audiobook Production Services for Authors",
              serviceType: "Audiobook Recording and Production",
              url: "https://www.thecollingwoodpress.com/audiobook/",
              provider: {
                "@id": "https://www.thecollingwoodpress.com/#organization",
              },
            },
          },
        ],
      },
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.thecollingwoodpress.com/#primaryimage",
      url: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
      caption: "The Collingwood Press",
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
