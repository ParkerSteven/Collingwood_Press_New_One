import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { StickySocialStripLeft } from "@/components/ui/StickySocialStrip";
import ChatWidgetManager from "@/components/site/ChatWidgetManager";
import { PopupProvider } from "@/contexts/PopupContext";
import AdTrackingCapture from "@/components/site/AdTrackingCapture";
import AnalyticsManager from "@/components/site/AnalyticsManager";
import Clarity from "@/components/site/Clarity";
import { SpeedInsights } from "@vercel/speed-insights/next";


// Tracking IDs from previous layout
const GOOGLE_ANALYTICS_ID = "G-YWRQMP00E2";

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://www.thecollingwoodpress.com"),

  title: {
    default: "Trusted Book Publishing Company | Keep 100% Royalties | The Collingwood Press",
    template: "%s",
  },

  description:
    "Best book publishing company for independent authors. Professional ghostwriting, editing, cover design, marketing and global distribution services. You keep copyright and 100% of royalties.",

  keywords: [
    "book publishing company",
    "self publishing services",
    "book editing and formatting",
    "book cover design",
    "author marketing services",
  ],

  verification: {
    google: "dkn3Hv-kdq9D0XgUiyfDTyOJ-KuKqcnErb2gD3tNNTY",
    other: {
      "facebook-domain-verification":
        "lw3tzfad0y9qx9ewmwgjnn390w6pg3",
      "p:domain_verify":
        "ba918a4e719fc84c4b65cc03de6b3a41",
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      {
        url: "/assets/images/Fav_icon.png?v=2",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    shortcut: "/assets/images/Fav_icon.png?v=2",
    apple: "/assets/images/Fav_icon.png?v=2",
  },

  openGraph: {
    title: "Trusted Book Publishing Company | Keep 100% Royalties",
    description:
      "Best book publishing company for independent authors. Professional ghostwriting, editing, cover design, marketing and global distribution services. You keep copyright and 100% of royalties.",
    url: "https://www.thecollingwoodpress.com",
    siteName: "The Collingwood Press",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Trusted Book Publishing Company | Keep 100% Royalties",
    description:
      "Best book publishing company for independent authors. Professional ghostwriting, editing, cover design, marketing and global distribution services. You keep copyright and 100% of royalties.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Root Layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isStaging =
    process.env.VERCEL_ENV !== "production" &&
    process.env.VERCEL_GIT_COMMIT_REF === "staging";
  const gtmId = process.env.NEXT_PUBLIC_GTAG_ID ?? "G-2TTE16DC3Z";
  return (
    <html
      lang="en"
      className={``}
    >
      <head>
        <meta name="google-site-verification" content="fX5PfHwwZsolxbH0cKpHLC3atkPcW8il1WTjrFvtH0g" />
        <meta
          name="facebook-domain-verification"
          content="lw3tzfad0y9qx9ewmwgjnn390w6pg3"
        />
        {/* Site-wide Schema.org JSON-LD graph */}
        {/* <script
          id="site-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteSchema),
          }}
        /> */}
      </head>
      <body className="font-sans antialiased text-ink bg-paper selection:bg-coral selection:text-white">

        {isStaging ? (
          <>
            <div
              id="staging-notice"
              role="status"
              className="fixed bottom-3 left-3 pointer-events-none rounded-md shadow-md print:hidden"
              style={{
                zIndex: 2147483646,
                background: "#16233F",
                color: "#fff",
                padding: "6px 12px",
                font: "600 12px/1.5 system-ui, sans-serif",
                borderLeft: "3px solid #C79A4B",
              }}
            >
              Staging · Forms disabled
            </div>
            <Script id="staging-guard" strategy="afterInteractive">
              {`
                // WordPress may return absolute URLs, including on client-side transitions.
                (function () {
                  function keepLocal(link) {
                    if (link.hostname === "www.thecollingwoodpress.com" ||
                        link.hostname === "thecollingwoodpress.com") {
                      link.href = location.origin + link.pathname + link.search + link.hash;
                    }
                  }
                  function scan(node) {
                    if (node.nodeType !== 1) return;
                    if (node.matches("a[href]")) keepLocal(node);
                    node.querySelectorAll("a[href]").forEach(keepLocal);
                  }
                  scan(document.body);
                  new MutationObserver(function (changes) {
                    changes.forEach(function (change) {
                      if (change.type === "attributes") keepLocal(change.target);
                      else change.addedNodes.forEach(scan);
                    });
                  }).observe(document.body, {
                    childList: true, subtree: true, attributeFilter: ["href"]
                  });
                })();
                document.addEventListener("submit", function (event) {
                  event.preventDefault();
                  event.stopImmediatePropagation();
                  const notice = document.getElementById("staging-notice");
                  if (notice) notice.textContent = "Staging · Nothing was sent";
                }, true);
              `}
            </Script>
          </>
        ) : (
          <>
            <Script
              id="trustpilot-bootstrap"
              src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
              strategy="lazyOnload"
            />

            {/* Meta Pixel */}
            <Script id="facebook-pixel" strategy="afterInteractive">
              {`
                !function(f)
                {if(f.fbq)return;var n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[]}
                (window);

                fbq('init', '905102058883202');
                fbq('track', 'PageView');
              `}
            </Script>
            <Script
              id="facebook-pixel-library"
              src="https://connect.facebook.net/en_US/fbevents.js"
              strategy="lazyOnload"
            />

            {/* Google Tag */}
            <Script
              id="google-tag-library"
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gtmId}`}
              strategy="lazyOnload"
            />

            {/* Google Analytics */}
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gtmId}');
                if ('${gtmId}' !== '${GOOGLE_ANALYTICS_ID}') {
                  gtag('config', '${GOOGLE_ANALYTICS_ID}');
                }
              `}
            </Script>

            {/* Mailmunch */}
            <Script
              src="//a.mailmunch.co/app/v1/site.js"
              id="mailmunch-script"
              data-mailmunch-site-id="1103682"
              strategy="lazyOnload"
            />
          </>
        )}

        {/* Sticky Social Sidebar */}
        <StickySocialStripLeft />

        {/* Website Pages */}
        <PopupProvider>
          {children}
          {!isStaging && (
            <>
              <ChatWidgetManager />
              <AdTrackingCapture />
              <AnalyticsManager />
              <Clarity />
              <SpeedInsights />
            </>
          )}
        </PopupProvider>
      </body>
    </html>
  );
}
