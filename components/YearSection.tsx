import ArticleRow, { type Article } from './ArticleRow';

export default function YearSection({ year, articles }: { year: string; articles: Article[] }) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-4 pb-3">
        <h2 className="text-[13px] font-normal text-[#6e6e73] tabular-nums">{year}</h2>
        <span className="h-px flex-1 bg-black/[0.06]" />
      </div>

      <ol>
        {articles.map((article) => (
          <ArticleRow key={article.slug} article={article} />
        ))}
      </ol>
    </section>
  );
}
