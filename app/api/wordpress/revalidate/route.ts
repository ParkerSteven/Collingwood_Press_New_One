import { timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { getWordPressPostCacheTag } from '@/lib/wordpress-client';

export const runtime = 'nodejs';

const isValidSlug = (slug: unknown): slug is string =>
  typeof slug === 'string' &&
  slug.length > 0 &&
  slug.length <= 250 &&
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);

function isAuthorized(request: Request, secret: string): boolean {
  const authorization = request.headers.get('authorization') || '';
  const token = authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : '';
  const tokenBuffer = Buffer.from(token);
  const secretBuffer = Buffer.from(secret);
  return tokenBuffer.length === secretBuffer.length &&
    timingSafeEqual(tokenBuffer, secretBuffer);
}

export async function POST(request: Request) {
  const secret = process.env.WORDPRESS_REVALIDATION_SECRET;
  if (!secret) {
    return NextResponse.json({ error: 'Revalidation is not configured' }, { status: 503 });
  }
  if (!isAuthorized(request, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(contentLength) && contentLength > 8192) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
  }

  let payload: { slug?: unknown; post?: { slug?: unknown } };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const slug = isValidSlug(payload?.slug)
    ? payload.slug
    : isValidSlug(payload?.post?.slug)
      ? payload.post.slug
      : null;
  if (!slug) {
    return NextResponse.json({ error: 'A valid published post slug is required' }, { status: 400 });
  }

  revalidateTag('wordpress-blogs');
  revalidateTag(getWordPressPostCacheTag(slug));
  revalidatePath(`/blogs/${slug}`);
  revalidatePath('/blogs');
  revalidatePath('/sitemap.xml');

  return NextResponse.json({ revalidated: true, slug });
}
