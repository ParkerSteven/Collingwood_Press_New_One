
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  compress: true,

  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "seal-austin.bbb.org",
      },
      {
        protocol: "https",
        hostname: "collingwoodblogs.hambonepublishers.com",
      },
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
      },
    ],
  },

  async redirects() {
    return [
      // Redirect retired pages to the homepage
      {
        source: "/events/edinburgh-international-book-festival",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/events/edinburgh-international-book-festival/",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/events/jaipur-literature-festival/",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/events/jaipur-literature-festival",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/book-fairs",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/book-fairs/",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/home",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/home/",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/about",
        destination: "/about-us/",
        statusCode: 301,
      },
      {
        source: "/contact",
        destination: "/contact-us/",
        statusCode: 301,
      },

      // 1. Redirect truncated blog slug
      {
        source: "/blogs/dont-judge-a-book-by-its-co",
        destination: "/blogs/dont-judge-a-book-by-its-cover/",
        statusCode: 301,
      },
      {
        source: "/blog/dont-judge-a-book-by-its-co",
        destination: "/blogs/dont-judge-a-book-by-its-cover/",
        statusCode: 301,
      },

      // 2. Redirect outdated long blog slug
      {
        source:
          "/blogs/how-professional-book-edits-transforms-rough-drafts-into-bestsellers",
        destination: "/blogs/book-edits-turn-drafts-into-bestsellers/",
        statusCode: 301,
      },
      {
        source:
          "/blog/how-professional-book-edits-transforms-rough-drafts-into-bestsellers",
        destination: "/blogs/book-edits-turn-drafts-into-bestsellers/",
        statusCode: 301,
      },

      // 3. Redirect outdated audiobook service routes
      {
        source: "/audiobook-services",
        destination: "/audiobook/",
        statusCode: 301,
      },
      {
        source: "/blogs/audiobook-services",
        destination: "/audiobook/",
        statusCode: 301,
      },
      {
        source: "/blog/audiobook-services",
        destination: "/audiobook/",
        statusCode: 301,
      },
      {
        source: "/blogs/the-wrong-edition-of-the-book-hurts-sales",
        destination: "/blogs/10-book-edition-mistakes-authors-must-avoid/",
        statusCode: 301,
      },
       {
        source: "/blogs/the-wrong-edition-of-the-book-hurts-sales/",
        destination: "/blogs/10-book-edition-mistakes-authors-must-avoid/",
        statusCode: 301,
      },
      {
        source: "/blogs/book-cover-design-errors",
        destination: "/blogs/book-cover-design-mistakes/",
        statusCode: 301,
      },
      {
        source: "/blogs/book-cover-design-errors/",
        destination: "/blogs/book-cover-design-mistakes/",
        statusCode: 301,
      },
      {
        source: "/blog",
        destination: "/blogs/",
        statusCode: 301,
      },
      {
        source: "/blog/:slug*",
        destination: "/blogs/:slug*/",
        statusCode: 301,
      },
    ];
  },
};

module.exports = nextConfig;
