import { faqs } from "./data";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  "name": "The Collingwood Press",
  "legalName": "Hambone Publishers LLC",
  "url": "https://www.thecollingwoodpress.com/",
  "logo": "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  "description": "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  "telephone": "+1-936-223-3644",
  "email": "contact@thecollingwoodpress.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "6777 Camp Bowie Blvd",
    "addressLocality": "Fort Worth",
    "addressRegion": "TX",
    "postalCode": "76116",
    "addressCountry": "US"
  },
  "parentOrganization": {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    "name": "Hambone Publishers LLC",
    "url": "https://hambonepublishers.com/"
  },
  "sameAs": [
    "https://www.facebook.com/theCollingwoodpress/",
    "https://www.instagram.com/thecollingwoodpress/",
    "https://x.com/CollingwoodUS",
    "https://www.linkedin.com/company/the-collingwood-press/",
    "https://www.youtube.com/@TheCollingwoodPress",
    "https://www.tiktok.com/@thecollingwoodpress",
    "https://www.pinterest.com/Thecollingwoodpress/",
    "https://www.bbb.org/us/tx/livingston/profile/book-publishers/collingwood-press-0825-1000231047"
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  "name": "The Collingwood Press",
  "url": "https://www.thecollingwoodpress.com/",
  "inLanguage": "en-US",
  "publisher": {
    "@id": "https://www.thecollingwoodpress.com/#organization"
  }
};

export const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  "name": "The Collingwood Press",
  "url": "https://www.thecollingwoodpress.com/",
  "image": "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  "logo": "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  "description": "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  "telephone": "+1-936-223-3644",
  "email": "contact@thecollingwoodpress.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "6777 Camp Bowie Blvd",
    "addressLocality": "Fort Worth",
    "addressRegion": "TX",
    "postalCode": "76116",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 32.7203435933,
    "longitude": -97.4339477784
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    }
  ],
  "areaServed": "Worldwide",
  "sameAs": [
    "https://www.facebook.com/theCollingwoodpress/",
    "https://www.instagram.com/thecollingwoodpress/",
    "https://x.com/CollingwoodUS",
    "https://www.linkedin.com/company/the-collingwood-press/",
    "https://www.youtube.com/@TheCollingwoodPress",
    "https://www.tiktok.com/@thecollingwoodpress",
    "https://www.pinterest.com/Thecollingwoodpress/",
    "https://www.bbb.org/us/tx/livingston/profile/book-publishers/collingwood-press-0825-1000231047"
  ],
  "knowsAbout": [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution"
  ]
};

export const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/#webpage",
  "url": "https://www.thecollingwoodpress.com/",
  "name": "Trusted Book Publishing Company | The Collingwood Press",
  "description": "Looking for a book publishing company? Get writing, editing, publishing, marketing, distribution, and audiobook production with The Collingwood Press.",
  "inLanguage": "en-US"
};

// FAQ schema uses the same data as the visible homepage FAQ
export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.thecollingwoodpress.com/#faq",
  "mainEntity": faqs.map(({ question, answer }) => ({
    "@type": "Question",
    "name": question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": answer
    }
  }))
};
