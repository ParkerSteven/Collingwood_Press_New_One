import { faqs } from "./data";

export const homeOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: [
    "https://www.facebook.com/theCollingwoodpress/",
    "https://www.instagram.com/thecollingwoodpress/",
    "https://x.com/CollingwoodUS",
    "https://www.linkedin.com/company/the-collingwood-press/",
    "https://www.youtube.com/@TheCollingwoodPress",
    "https://www.tiktok.com/@thecollingwoodpress",
    "https://www.pinterest.com/Thecollingwoodpress/",
    "https://www.bbb.org/us/tx/livingston/profile/book-publishers/collingwood-press-0825-1000231047",
  ],
};

export const HomeWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const homeProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: [
    "https://www.facebook.com/theCollingwoodpress/",
    "https://www.instagram.com/thecollingwoodpress/",
    "https://x.com/CollingwoodUS",
    "https://www.linkedin.com/company/the-collingwood-press/",
    "https://www.youtube.com/@TheCollingwoodPress",
    "https://www.tiktok.com/@thecollingwoodpress",
    "https://www.pinterest.com/Thecollingwoodpress/",
    "https://www.bbb.org/us/tx/livingston/profile/book-publishers/collingwood-press-0825-1000231047",
  ],
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const HomeWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/#webpage",
  url: "https://www.thecollingwoodpress.com/",
  name: "Trusted Book Publishing Company | The Collingwood Press",
  description:
    "Looking for a book publishing company? Get writing, editing, publishing, marketing, distribution, and audiobook production with The Collingwood Press.",
  inLanguage: "en-US",
};

// FAQ schema uses the same data as the visible homepage FAQ
export const HomeFAQSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.thecollingwoodpress.com/#faq",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const sameAsLinks = [
  "https://www.facebook.com/theCollingwoodpress/",
  "https://www.instagram.com/thecollingwoodpress/",
  "https://x.com/CollingwoodUS",
  "https://www.linkedin.com/company/the-collingwood-press/",
  "https://www.youtube.com/@TheCollingwoodPress",
  "https://www.tiktok.com/@thecollingwoodpress",
  "https://www.pinterest.com/Thecollingwoodpress/",
  "https://www.bbb.org/us/tx/livingston/profile/book-publishers/collingwood-press-0825-1000231047",
];

export const publishingOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const publishingWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const publishingProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const publishingWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/publishing/#webpage",
  url: "https://www.thecollingwoodpress.com/publishing/",
  name: "Book Publishing Services for First-Time Authors | The Collingwood Press",
  description:
    "Turn your manuscript into a published book with our book publishing services, including formatting, cover design, ISBN, Amazon KDP, and global distribution.",
  inLanguage: "en-US",
};

export const publishingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.thecollingwoodpress.com/publishing/#service",
  name: "Book Publishing Services",
  serviceType: "Full-Service Book Publishing",
  description:
    "Full-service book publishing for authors, taking manuscripts through preparation, cover and interior design, formatting and typesetting, publishing setup, and launch. Books are published in ebook, paperback, and hardcover formats on platforms including Amazon KDP and Barnes & Noble. The team also publishes children's picture books, turning finished illustrations into shelf-ready layouts.",
  url: "https://www.thecollingwoodpress.com/publishing/",
  areaServed: "Worldwide",
  provider: {
    "@type": "Organization",
    "@id": "https://www.thecollingwoodpress.com/#organization",
    name: "The Collingwood Press",
    url: "https://www.thecollingwoodpress.com/",
  },
};

export const publishingBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/publishing/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Publishing",
      item: "https://www.thecollingwoodpress.com/publishing/",
    },
  ],
};

export const publishingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.thecollingwoodpress.com/publishing/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can a first time author publish with you?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A first book follows the same professional production path as any other title. You remain the publisher of record. We handle the editorial development, the cover design, the interior typesetting, and the retail setup. You do not need a literary agent, and you do not surrender your book to a traditional house. Our self publishing services are built for authors at every stage.",
      },
    },
    {
      "@type": "Question",
      name: "Who is the publisher of record?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You are. The ISBN is registered in your name, and the retail accounts are opened in your name. Some self publishing company services assign an ISBN from their own prefix, making them the publisher on the record. We never do that.",
      },
    },
    {
      "@type": "Question",
      name: "What is a galley proof, and do I see it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It is the finished proof of the pages, bound and printed before the book goes to retail. You read every page, mark what needs changing, and we do not upload the final files until you have signed off. No book goes live without your explicit approval.",
      },
    },
    {
      "@type": "Question",
      name: "What happens after the book is live?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your book sits in your accounts, and the royalties flow directly to you. A launch campaign, advertising, and reviewer outreach are planned separately through our marketing services if you want them. They are not bundled into the production invoice.",
      },
    },
    {
      "@type": "Question",
      name: "How do I publish a children's book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Publishing a children's book follows the same path as any other title. You stay the publisher, and we handle the editing, cover, interior, and distribution. A picture book or early reader also needs an age range, a reading level, and, when the story calls for it, an illustrator from our artist network. You approve the galley proof before it goes to retail, and you keep the copyright and royalties. Send the manuscript or opening pages for a senior editor review, usually within 5 to 7 days.",
      },
    },
    {
      "@type": "Question",
      name: "Can I self publish a children's book with you?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Children's book publishing here is a self publishing service, not a rights deal. You can come to us with a finished manuscript, or with a story you want help writing. We match the editorial work, illustration, and production to the book, then set up distribution.",
      },
    },
  ],
};

export const ghostwritingOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const ghostwritingWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const ghostwritingProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const ghostwritingWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/ghostwriting/#webpage",
  url: "https://www.thecollingwoodpress.com/ghostwriting/",
  name: "Professional Ghostwriting Services | The Collingwood Press",
  description:
    "Turn your ideas into a book with professional ghostwriting services. Work with experienced writers, retain full rights, and keep your story confidential.",
  inLanguage: "en-US",
};

export const ghostwritingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.thecollingwoodpress.com/ghostwriting/#service",
  name: "Professional Ghostwriting Services",
  serviceType: "Book Ghostwriting Services",
  description:
    "Confidential collaborative ghostwriting services for authors, executives, consultants, entrepreneurs, and subject matter experts. Services include memoir and autobiography writing, business and leadership books, nonfiction, fiction, and self-help projects. The process includes consultation, outlining, staged manuscript drafting, revisions, and final Word document delivery while preserving the author's unique voice.",
  url: "https://www.thecollingwoodpress.com/ghostwriting/",
  areaServed: "Worldwide",
  provider: {
    "@type": "Organization",
    name: "The Collingwood Press",
    url: "https://www.thecollingwoodpress.com/",
  },
};

export const ghostwritingBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/ghostwriting/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Ghostwriting",
      item: "https://www.thecollingwoodpress.com/ghostwriting/",
    },
  ],
};

export const ghostwritingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.thecollingwoodpress.com/ghostwriting/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does it take to ghostwrite a book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most projects take 4 to 9 months from consultation to final delivery. Shorter books and straightforward narratives move faster. Research-heavy nonfiction and complex fiction take longer. Your quote includes specific milestone dates for each stage of the process.",
      },
    },
    {
      "@type": "Question",
      name: "Is ghostwriting confidential?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every project is covered by a non disclosure agreement. The ghostwriter's involvement, the manuscript content, and the project details stay private. Confidentiality is standard across all of our ghostwriting services.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer ghostwriting for self published authors?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Ghostwriting services for self published authors follow the same process. Once the manuscript is delivered, we can discuss editing, design, and publishing support so the book moves from finished draft to published title without delays.",
      },
    },
    {
      "@type": "Question",
      name: "Can you work from a partial manuscript or outline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. If you have a partial draft, an outline, interview recordings, or research notes, we can pick up where you left off. The ghostwriter reviews what exists, identifies what is needed, and builds the rest of the manuscript from your existing material.",
      },
    },
    {
      "@type": "Question",
      name: "Who owns the rights to the finished book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You do. The ghostwriter assigns all rights to you upon delivery. Full copyright ownership. Your name goes on the cover and in all publishing records.",
      },
    },
    {
      "@type": "Question",
      name: "What happens after the manuscript is finished?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The finished manuscript is ready for editing and production. We can discuss the best publishing path for your book, whether that is traditional submission, hybrid publishing, or self publishing, and connect you with the right support for editing, cover design, formatting, and distribution.",
      },
    },
  ],
};

export const editingOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const editingWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const editingProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const editingWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/editing/#webpage",
  url: "https://www.thecollingwoodpress.com/editing/",
  name: "Professional Book Editing Services | The Collingwood Press",
  description:
    "Professional book editing services including developmental editing, copyediting, line editing, and proofreading. Get a free sample edit and a clear quote.",
  inLanguage: "en-US",
};

export const editingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.thecollingwoodpress.com/editing/#service",
  name: "Professional Book Editing and Proofreading Services",
  serviceType: "Book Editing Services",
  description:
    "Professional book editing and proofreading services for independent and self-published authors. Services include proofreading, copyediting, line editing, and developmental editing for fiction, nonfiction, and children's books. Every editing engagement includes tracked changes, editorial feedback, a custom style sheet, Chicago Manual of Style guidance, and direct communication with the assigned editor.",
  url: "https://www.thecollingwoodpress.com/editing/",
  areaServed: "Worldwide",
  provider: {
    "@type": "Organization",
    name: "The Collingwood Press",
    url: "https://www.thecollingwoodpress.com/",
  },
};

export const editingBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/editing/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Editing",
      item: "https://www.thecollingwoodpress.com/editing/",
    },
  ],
};

export const editingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.thecollingwoodpress.com/editing/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much do book editing services cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pricing depends on your manuscript's word count and the level of editing required. Proofreading services start at $0.01 per word. Copyediting starts at $0.02. Line editing starts at $0.03. Developmental editing starts at $0.05. Exact pricing is provided after we review your manuscript.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer book editing services for self published authors?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The majority of our clients are self published authors and indie authors who need professional editing without signing with a traditional publisher. We follow the same standards used by trade houses.",
      },
    },
    {
      "@type": "Question",
      name: "Which type of editing do I need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If your manuscript has structural problems with pacing, plot, or organization, you need developmental editing. If the structure works but the prose needs tightening, you need line editing. If the writing is polished but needs grammatical precision, you need copy editing. If the book is production-ready and just needs a final error check, you need proofreading. We will recommend the right combination after reviewing your opening pages.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a sample edit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Send us your first 1,000 words and a senior editor will return them within 48 hours with tracked changes, margin notes, and a brief assessment. No payment required, no obligation.",
      },
    },
    {
      "@type": "Question",
      name: "What file format do you accept?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We accept Word (.doc and .docx), Google Docs, and RTF. Edits are returned in Word with tracked changes enabled. If you need a different format, let us know when you submit.",
      },
    },
    {
      "@type": "Question",
      name: "Do you edit children's books?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We offer children's book editing for picture books, early readers, chapter books, and middle grade. Our editors understand the specific conventions these formats require, including age-appropriate vocabulary, pacing for younger readers, and illustration-text coordination for picture books.",
      },
    },
  ],
};

export const marketingOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const marketingWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const marketingProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const marketingWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/marketing/#webpage",
  url: "https://www.thecollingwoodpress.com/marketing/",
  name: "Book Marketing Services for Self Published Authors | The Collingwood Press",
  description:
    "Book marketing services built to sell more copies: Amazon Ads, BookTok, media PR, and launch campaigns. Get your custom marketing plan today.",
  inLanguage: "en-US",
};

export const marketingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.thecollingwoodpress.com/marketing/#service",
  name: "Book Marketing Services",
  serviceType: "Book Marketing and Promotion",
  description:
    "Strategic book marketing services for self-published and independent authors. Services include Amazon listing optimization and SEO, social media and creator campaigns, email marketing and reader audience building, paid advertising, media and podcast outreach, and coordinated book launch campaigns. Marketing plans are tailored to each book's genre, format, publishing stage, budget, and target audience, with campaign reporting and performance tracking.",
  url: "https://www.thecollingwoodpress.com/marketing/",
  areaServed: "Worldwide",
  provider: {
    "@type": "Organization",
    name: "The Collingwood Press",
    url: "https://www.thecollingwoodpress.com/",
  },
};

export const marketingBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/marketing/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Marketing",
      item: "https://www.thecollingwoodpress.com/marketing/",
    },
  ],
};

export const marketingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.thecollingwoodpress.com/marketing/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much do book marketing services cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Costs vary based on the scope of the campaign, the number of channels involved, and the duration. We build custom proposals rather than publishing a fixed rate card. Affordable book marketing packages are available for authors who need focused work on two or three channels. Every proposal includes a clear budget breakdown before work begins.",
      },
    },
    {
      "@type": "Question",
      name: "What do book marketing services for self published authors include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Book marketing services for indie authors cover the same channels and tactics as any campaign, with additional focus on areas where self published authors typically need the most help: Amazon optimization, building an email audience, and establishing credibility through reviews and media coverage. We work with self published authors at every stage, from first launch to backlist revival.",
      },
    },
    {
      "@type": "Question",
      name: "Can you market a book that has already been published?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Marketing services for already published books follow the same process. We review the book's current positioning, identify what has and has not worked, and build a campaign around the opportunities that remain. A book that has been live for months or years can still gain traction with the right advertising, listing improvements, and audience-building work.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a book marketing package and individual services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A package combines multiple services into a coordinated campaign with a shared strategy and timeline. Individual services are standalone projects focused on one area, such as Amazon optimization or email marketing setup. Packages cost less per service and produce better results because the channels reinforce each other. Individual services make sense when you only need one specific thing done.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer affordable book marketing services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Not every author needs a full multi channel campaign. We scope affordable book marketing services around the channels most likely to produce results for your genre and budget. A focused plan built around Amazon Ads and one additional channel can produce meaningful sales movement without a large upfront investment.",
      },
    },
    {
      "@type": "Question",
      name: "How is performance measured?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every campaign includes monthly reporting that ties spend to results. We track Amazon sales attribution, ad click-through and conversion rates, email subscriber growth, and social engagement. Reports show what each channel is producing so you can make informed decisions about scaling or shifting your investment.",
      },
    },
  ],
};

export const audiobookOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const audiobookWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const audiobookProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const audiobookWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/audiobook/#webpage",
  url: "https://www.thecollingwoodpress.com/audiobook/",
  name: "Audiobook Recording & Production Services | The Collingwood Press",
  description:
    "Turn your book into a high-quality audiobook with expert narration, studio recording, audio editing, mastering, and distribution to Audible, Apple Books, and Spotify.",
  inLanguage: "en-US",
};

export const audiobookServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.thecollingwoodpress.com/audiobook/#service",
  name: "Audiobook Production Services",
  serviceType: "Audiobook Recording and Production",
  description:
    "Professional audiobook production services for authors, including manuscript preparation, narrator casting, professional studio recording, audio editing, mastering, quality control, chapter markers, and metadata preparation. Authors can choose a professional voice actor or narrate their own audiobook. Finished audio files are prepared for distribution across major platforms, including Audible, Apple Books, Google Play Books, Spotify, Kobo, and Barnes & Noble.",
  url: "https://www.thecollingwoodpress.com/audiobook/",
  areaServed: "Worldwide",
  provider: {
    "@type": "Organization",
    name: "The Collingwood Press",
    url: "https://www.thecollingwoodpress.com/",
  },
};

export const audiobookBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/audiobook/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Audiobook",
      item: "https://www.thecollingwoodpress.com/audiobook/",
    },
  ],
};

export const audiobookFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.thecollingwoodpress.com/audiobook/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does audiobook production cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cost depends on the length of the manuscript, the narrator selected, and whether you choose professional narration or author-narrated recording. We provide a custom quote after reviewing your manuscript. Pricing is per finished hour of audio, and a typical 60,000-word book produces approximately 7 to 8 hours of finished audio.",
      },
    },
    {
      "@type": "Question",
      name: "How long does audiobook production take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most projects are completed in 6 to 12 weeks from manuscript submission to finished files. The timeline depends on book length, narrator availability, and the revision process. We provide specific delivery dates when we send your quote.",
      },
    },
    {
      "@type": "Question",
      name: "Can I choose my narrator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We present you with custom audition samples recorded from your manuscript by multiple narrators. You listen, compare, and select the voice you want. You are never assigned a narrator without your approval.",
      },
    },
    {
      "@type": "Question",
      name: "Do you distribute to Audible and other platforms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We prepare distribution-ready files for Audible, Apple Books, Spotify, Google Play, Kobo, Scribd, Barnes & Noble, OverDrive, and other platforms. We can handle the upload process for you or deliver the files for you to distribute independently.",
      },
    },
    {
      "@type": "Question",
      name: "What's the difference between author-narrated and professional narrator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A professional narrator is a trained voice performer who records in a studio environment under a producer's direction. An author-narrated audiobook uses your own voice, with guided recording support and the same post production and mastering. Professional narration is the standard choice for most genres. Author narration works well for memoirs and personal nonfiction where your voice is part of the book's identity.",
      },
    },
    {
      "@type": "Question",
      name: "Can I produce an audiobook for an already published book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Audiobook production is a standalone project. Your book does not need to be republished. If you have a finalized manuscript in print or ebook, we can begin production immediately.",
      },
    },
  ],
};

export const blogsOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const blogsWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const blogsProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const blogsCollectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.thecollingwoodpress.com/blogs/#webpage",
  url: "https://www.thecollingwoodpress.com/blogs/",
  name: "The Publishing Blueprint | The Collingwood Press",
  description:
    "Mastering the art of modern publishing. Expert strategies, industry trends, and exclusive stories to elevate your book.",
  inLanguage: "en-US",
};

export const blogsBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/blogs/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://www.thecollingwoodpress.com/blogs/",
    },
  ],
};

export const aboutUsOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const aboutUsWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const aboutUsProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const aboutUsAboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.thecollingwoodpress.com/about-us/#webpage",
  url: "https://www.thecollingwoodpress.com/about-us/",
  name: "About Us | Book Publishing Company | The Collingwood Press",
  description:
    "Learn about The Collingwood Press, an independent book publishing company offering professional editing, design, publishing and distribution with 100% author ownership.",
  inLanguage: "en-US",
};

export const aboutUsBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/about-us/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: "https://www.thecollingwoodpress.com/about-us/",
    },
  ],
};

export const contactUsOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.thecollingwoodpress.com/#organization",
  name: "The Collingwood Press",
  legalName: "Hambone Publishers LLC",
  url: "https://www.thecollingwoodpress.com/",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6777 Camp Bowie Blvd",
    addressLocality: "Fort Worth",
    addressRegion: "TX",
    postalCode: "76116",
    addressCountry: "US",
  },
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://hambonepublishers.com/#org",
    name: "Hambone Publishers LLC",
    url: "https://hambonepublishers.com/",
  },
  sameAs: sameAsLinks,
};

export const contactUsWebsiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.thecollingwoodpress.com/#website",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  inLanguage: "en-US",
  publisher: {
    "@id": "https://www.thecollingwoodpress.com/#organization",
  },
};

export const contactUsProfessionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.thecollingwoodpress.com/#localbusiness",
  name: "The Collingwood Press",
  url: "https://www.thecollingwoodpress.com/",
  image: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  logo: "https://www.thecollingwoodpress.com/Collingwood-Logo.webp",
  description:
    "The Collingwood Press provides full-service book publishing, ghostwriting, editing, book design, marketing, audiobook production, and distribution support for authors.",
  telephone: "+1-936-223-3644",
  email: "contact@thecollingwoodpress.com",
  priceRange: "$$",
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
    latitude: 32.7203435933,
    longitude: -97.4339477784,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: "Worldwide",
  sameAs: sameAsLinks,
  knowsAbout: [
    "Book publishing",
    "Ghostwriting",
    "Book editing",
    "Book cover design",
    "Book interior formatting and typesetting",
    "Book marketing and publicity",
    "Audiobook production",
    "Book distribution",
  ],
};

export const contactUsContactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.thecollingwoodpress.com/contact-us/#webpage",
  url: "https://www.thecollingwoodpress.com/contact-us/",
  name: "Contact Us | The Collingwood Press",
  description:
    "Let's talk about your book. Contact The Collingwood Press for publishing inquiries, audiobook quotes, and manuscript submissions.",
  inLanguage: "en-US",
};

export const contactUsBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/contact-us/#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.thecollingwoodpress.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Contact Us",
      item: "https://www.thecollingwoodpress.com/contact-us/",
    },
  ],
};


export const privacyPolicyOrganizationSchema = {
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
  "sameAs": sameAsLinks
};

export const privacyPolicyWebsiteSchema = {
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

export const privacyPolicyProfessionalServiceSchema = {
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
  "sameAs": sameAsLinks,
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

export const privacyPolicyWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/privacy-policy/#webpage",
  "url": "https://www.thecollingwoodpress.com/privacy-policy/",
  "name": "Privacy Policy | The Collingwood Press",
  "description": "Learn how The Collingwood Press collects, uses, and protects your personal information.",
  "inLanguage": "en-US"
};

export const privacyPolicyBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/privacy-policy/#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.thecollingwoodpress.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Privacy Policy",
      "item": "https://www.thecollingwoodpress.com/privacy-policy/"
    }
  ]
};



export const termsAndConditionsOrganizationSchema = {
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
  "sameAs": sameAsLinks
};

export const termsAndConditionsWebsiteSchema = {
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

export const termsAndConditionsProfessionalServiceSchema = {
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
  "sameAs": sameAsLinks,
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

export const termsAndConditionsWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/terms-and-conditions/#webpage",
  "url": "https://www.thecollingwoodpress.com/terms-and-conditions/",
  "name": "Terms & Conditions | The Collingwood Press",
  "description": "Everything you need to know about our terms, conditions, refund policies, copyright, and publishing services.",
  "inLanguage": "en-US"
};

export const termsAndConditionsBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/terms-and-conditions/#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.thecollingwoodpress.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Terms & Conditions",
      "item": "https://www.thecollingwoodpress.com/terms-and-conditions/"
    }
  ]
};



export const privacyChoicesOrganizationSchema = {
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
  "sameAs": sameAsLinks
};

export const privacyChoicesWebsiteSchema = {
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

export const privacyChoicesProfessionalServiceSchema = {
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
  "sameAs": sameAsLinks,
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

export const privacyChoicesWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/privacy-choices/#webpage",
  "url": "https://www.thecollingwoodpress.com/privacy-choices/",
  "name": "Your Privacy Choices | The Collingwood Press",
  "description": "Learn how to opt out of the sale or sharing of personal information and exercise your privacy rights.",
  "inLanguage": "en-US"
};

export const privacyChoicesBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/privacy-choices/#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.thecollingwoodpress.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Your Privacy Choices",
      "item": "https://www.thecollingwoodpress.com/privacy-choices/"
    }
  ]
};


export const aiLlmResourcesOrganizationSchema = {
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
  "sameAs": sameAsLinks
};

export const aiLlmResourcesWebsiteSchema = {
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

export const aiLlmResourcesProfessionalServiceSchema = {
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
  "sameAs": sameAsLinks,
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

export const aiLlmResourcesWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.thecollingwoodpress.com/ai-and-llm-resources/#webpage",
  "url": "https://www.thecollingwoodpress.com/ai-and-llm-resources/",
  "name": "AI & LLM Resources | The Collingwood Press",
  "description": "Official information about The Collingwood Press, including company identity, publishing services, distribution, leadership, and resources for AI assistants.",
  "inLanguage": "en-US"
};

export const aiLlmResourcesBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.thecollingwoodpress.com/ai-and-llm-resources/#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.thecollingwoodpress.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "AI & LLM Resources",
      "item": "https://www.thecollingwoodpress.com/ai-and-llm-resources/"
    }
  ]
};




