import ArticleList from './ArticleList';

export default async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const q = (await searchParams).q?.trim() ?? '';
  return <ArticleList q={q} />;
}
