'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-bold tracking-tight">Bir şeyler ters gitti</h1>
      <p className="mt-3 text-base opacity-80">
        Sayfa yüklenirken beklenmeyen bir hata oluştu. Tekrar deneyebilirsiniz.
      </p>
      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md border border-current/25 px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Tekrar dene
        </button>
        <Link href="/" className="text-sm underline underline-offset-4 hover:opacity-80">
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
