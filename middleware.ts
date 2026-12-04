import { NextRequest, NextResponse } from 'next/server';

const redirects: Record<string, string> = {
    '/cover-design': '/blogs/smart-ways-to-make-a-book-cover/',
    '/blogs/dont-judge-a-book-by-its-cover/ver':
        '/blogs/dont-judge-a-book-by-its-cover/',
};

export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const normalizedPathname = pathname.replace(/\/+$/, '') || '/';
    const destination = redirects[normalizedPathname];

    if (destination) {
        const url = new URL(destination, request.url);
        url.search = request.nextUrl.search;

        return NextResponse.redirect(url, 301);
    }

    if (
        pathname !== '/' &&
        !pathname.endsWith('/') &&
        !pathname.startsWith('/_next/') &&
        !/\/[^/]+\.[^/]+$/.test(pathname)
    ) {
        const url = new URL(`${pathname}/`, request.url);
        url.search = request.nextUrl.search;

        return NextResponse.redirect(url, 308);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/:path*'],
};
