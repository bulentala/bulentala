'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-5 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-xl border border-[var(--ds-gray-400)] bg-[var(--ds-background-100)] p-8">
        <p className="font-mono text-[13px] font-medium text-[var(--ds-gray-900)] tabular-nums">
          500
        </p>
        <h1 className="mt-2 text-[28px] leading-[1.2] font-semibold tracking-[-0.04em] text-[var(--ds-gray-1000)]">
          Bir şeyler ters gitti
        </h1>
        <p className="mt-3 text-[14px] leading-[1.6] text-[var(--ds-copy-secondary)]">
          Sayfa yüklenirken beklenmeyen bir hata oluştu. Tekrar deneyebilirsiniz.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex h-9 cursor-pointer items-center rounded-md bg-[var(--ds-gray-1000)] px-4 text-[14px] font-medium text-[var(--ds-background-100)] transition-opacity hover:opacity-85"
          >
            Tekrar dene
          </button>
          <Link
            href="/"
            className="inline-flex h-9 items-center rounded-md bg-[var(--ds-background-100)] px-4 text-[14px] font-medium text-[var(--ds-gray-1000)] shadow-[var(--ds-shadow-border)] transition-colors hover:bg-[var(--ds-gray-100)]"
          >
            Ana sayfaya dön
          </Link>
        </div>
      </div>
    </main>
  );
}
