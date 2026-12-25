'use client';

import Link from 'next/link';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import Container from '@/components/ui/Container';

export default function BlogPostError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[60vh] bg-[#faf8f5] py-20 text-[#181511]">
      <Container className="max-w-2xl text-center">
        <div className="rounded-xl border border-[#ebe4df] bg-white p-10 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E7665D]">
            Temporary Service Issue
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-[#10182b]">
            This article is temporarily unavailable
          </h1>
          <p className="mt-4 text-sm leading-7 text-[#697180]">
            We could not reach our publishing feed right now. The article has not been removed — please try again in a moment.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-sm bg-[#E7665D] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#d85850]"
            >
              <RefreshCw className="h-4 w-4" /> Try Again
            </button>
            <Link
              href="/blogs/"
              className="inline-flex items-center gap-2 rounded-sm border border-[#ded8d3] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#172238] transition hover:border-[#E7665D] hover:text-[#E7665D]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Articles
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
