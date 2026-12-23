import Link from 'next/link';
import articles from '../data/articles.json';
import YearSection from './YearSection';

export default function ArticleList({ q }: { q: string }) {
  const needle = q.toLocaleLowerCase('tr');
  const filtered = articles.filter((a) =>
    `${a.title} ${a.tag}`.toLocaleLowerCase('tr').includes(needle)
  );

  const grouped = filtered.reduce<Record<string, typeof articles>>((acc, a) => {
    const y = a.iso.slice(0, 4);
    (acc[y] ??= []).push(a);
    return acc;
  }, {});
  const years = Object.keys(grouped).sort().reverse();

  return (
    <>
      {q && (
        <p role="status" className="mb-8 text-[13px] text-[#6e6e73]">
          “{q}” için {filtered.length} yazı ·{' '}
          <Link href="/" className="text-[#0969da]">
            Temizle
          </Link>
        </p>
      )}

      {years.map((year) => (
        <YearSection key={year} year={year} articles={grouped[year]} />
      ))}
    </>
  );
}
