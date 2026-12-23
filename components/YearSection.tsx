import type { Result } from '../lib/search';
import ArticleRow from './ArticleRow';

export default function YearSection({ year, items }: { year: number; items: Result[] }) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-4 pb-3">
        <h2 className="text-[13px] font-normal text-[#6e6e73] tabular-nums">{year}</h2>
        <span className="h-px flex-1 bg-black/[0.06]" />
      </div>

      <ol>
        {items.map(({ yazi }) => (
          <ArticleRow key={yazi.slug} yazi={yazi} />
        ))}
      </ol>
    </section>
  );
}
