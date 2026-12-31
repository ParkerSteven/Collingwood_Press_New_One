
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.thecollingwoodpress.com/#website",
      "name": "The Collingwood Press",
      "url": "https://www.thecollingwoodpress.com/",
      "publisher": {
        "@type": "Organization",
        "@id": "https://www.thecollingwoodpress.com/#organization",
        "name": "The Collingwood Press",
        "legalName": "Hambone Publishers LLC",
        "url": "https://www.thecollingwoodpress.com/",
        "logo": "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
        "description": "The Collingwood Press provides full-service book publishing with professional writing, senior editorial support, original cover design, and worldwide marketing and distribution.",
        "telephone": "+1-936-223-3644",
        "email": "contact@thecollingwoodpress.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "6777 Camp Bowie Blvd",
          "addressLocality": "Fort Worth",
          "addressRegion": "Texas",
          "postalCode": "76116",
          "addressCountry": "US"
        }
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.thecollingwoodpress.com/#localbusiness",
      "name": "The Collingwood Press",
      "url": "https://www.thecollingwoodpress.com/",
      "image": "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
      "logo": "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
      "description": "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
      "telephone": "+1-936-223-3644",
      "email": "contact@thecollingwoodpress.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "6777 Camp Bowie Blvd",
        "addressLocality": "Fort Worth",
        "addressRegion": "Texas",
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
      "parentOrganization": {
        "@type": "Organization",
        "@id": "https://www.thecollingwoodpress.com/#hambone-publishers",
        "name": "Hambone Publishers LLC"
      },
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
    }
  ]
} as const;
