import { NextRequest, NextResponse } from "next/server";

const redirects: Record<string, string> = {
  // Existing redirects
  "/cover-design": "/blogs/smart-ways-to-make-a-book-cover/",
  "/blogs/dont-judge-a-book-by-its-cover/ver":
    "/blogs/dont-judge-a-book-by-its-cover/",

  // Uppercase to lowercase redirects
  "/GHOSTWRITING": "/ghostwriting/",
  "/EDITING": "/editing/",
  "/PUBLISHING": "/publishing/",
  "/MARKETING": "/marketing/",
  "/AUDIOBOOK": "/audiobook/",
  "/ABOUT-US": "/about-us/",
  "/CONTACT-US": "/contact-us/",
  "/BLOGS": "/blogs/",
  "/AI-AND-LLM-RESOURCES": "/ai-and-llm-resources/",
  "/PRIVACY-POLICY": "/privacy-policy/",
  "/TERMS-AND-CONDITIONS": "/terms-and-conditions/",
  "/PRIVACY-CHOICES": "/privacy-choices/"
};

export function middleware(request: NextRequest) {
  const isStaging =
    process.env.VERCEL_ENV !== "production" &&
    process.env.VERCEL_GIT_COMMIT_REF === "staging";

  // Keep the review site read-only, including the lead and revalidation APIs.
  if (isStaging && !["GET", "HEAD", "OPTIONS"].includes(request.method)) {
    return NextResponse.json(
      { error: "Submissions are disabled on staging." },
      { status: 405, headers: { Allow: "GET, HEAD, OPTIONS" } },
    );
  }

  const pathname = request.nextUrl.pathname;
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const destination = redirects[normalizedPathname];

  // Handle predefined redirects
  if (destination) {
    const url = new URL(destination, request.url);
    url.search = request.nextUrl.search;

    return NextResponse.redirect(url, 301);
  }

  // Handle trailing slash redirects
  if (
    pathname !== "/" &&
    !pathname.endsWith("/") &&
    !pathname.startsWith("/_next/") &&
    !/\/[^/]+\.[^/]+$/.test(pathname)
  ) {
    const url = new URL(`${pathname}/`, request.url);
    url.search = request.nextUrl.search;

    return NextResponse.redirect(url, 301);
  }

  const response = NextResponse.next();
  if (isStaging) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    response.headers.set(
      "Content-Security-Policy",
      [
        "script-src 'self' 'unsafe-inline' https://vercel.live",
        "connect-src 'self' https://vercel.live wss://*.pusher.com",
        "form-action 'none'",
        "frame-src 'self' https://vercel.live",
        "object-src 'none'",
      ].join("; "),
    );
  }
  return response;
}

export const config = {
  matcher: ["/:path*"],
};
