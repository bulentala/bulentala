import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium opacity-60">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Sayfa bulunamadı</h1>
      <p className="mt-3 text-base opacity-80">Aradığınız yazı veya sayfa mevcut değil.</p>
      <div className="mt-6 flex gap-5 text-sm">
        <Link href="/" className="underline underline-offset-4 hover:opacity-80">
          Ana sayfa
        </Link>
        <Link href="/blog" className="underline underline-offset-4 hover:opacity-80">
          Tüm yazılar
        </Link>
      </div>
    </main>
  );
}
