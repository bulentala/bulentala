import Link from 'next/link';
import { getYazilar } from '../lib/yazilar';
import { search, type Result } from '../lib/search';
import ArticleRow from './ArticleRow';
import YearSection from './YearSection';

export default function ArticleList({ q }: { q: string }) {
  const results = search(getYazilar(), q);

  if (q) {
    return (
      <>
        <p role="status" className="mb-8 text-[13px] text-[#6e6e73]">
          “{q}” için {results.length} yazı ·{' '}
          <Link href="/" className="text-[#0969da]">
            Temizle
          </Link>
        </p>
        <ol className="mb-12">
          {results.map(({ yazi, snippet }) => (
            <ArticleRow key={yazi.slug} yazi={yazi} snippet={snippet} />
          ))}
        </ol>
      </>
    );
  }

  const years = new Map<number, Result[]>();
  for (const result of results) {
    const year = result.yazi.date.getUTCFullYear();
    years.set(year, [...(years.get(year) ?? []), result]);
  }

  return (
    <>
      {[...years].map(([year, items]) => (
        <YearSection key={year} year={year} items={items} />
      ))}
    </>
  );
}
