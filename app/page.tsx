import { Inter } from 'next/font/google';
import { Suspense } from 'react';
import Header from '../components/Header';
import ArticleList from '../components/ArticleList';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import PageStyles from '../components/PageStyles';
import SearchResults from '../components/SearchResults';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['400', '500'],
});

export default function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <>
      <PageStyles />

      <div
        className={`${inter.className} min-h-screen bg-[#fbfbfa] text-[#111] antialiased`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 100% 40% at 50% 0%, rgba(255,255,255,0.75), transparent 70%)',
        }}
      >
        <div className="mx-auto max-w-[720px] px-6 sm:px-10">
          <Header />
          <Hero />

          <Suspense fallback={<ArticleList q="" />}>
            <SearchResults searchParams={searchParams} />
          </Suspense>

          <Footer />
        </div>
      </div>
    </>
  );
}
