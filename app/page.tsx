import { Suspense } from 'react';
import ArticleList from '../components/ArticleList';
import Hero from '../components/Hero';
import SearchResults from '../components/SearchResults';

export default function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <>
      <Hero />

      <Suspense fallback={<ArticleList q="" />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}
