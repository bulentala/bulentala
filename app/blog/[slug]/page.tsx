import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  estimateReadingTime,
  extractToc,
  formatPostDate,
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
} from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/Icons';
import { CopyLinkButton } from '@/components/CopyLinkButton';
import { TableOfContents } from '@/components/TableOfContents';
import { ArticleProseEnhancer } from '@/components/ArticleProseEnhancer';

export const ensureStatic = 'navigation';
// Intentional: awaiting `params` outside <Suspense> preserves real HTTP 404s on the first request for unknown slugs.
export const instant = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'tr_TR',
      siteName: SITE_NAME,
      url: canonicalUrl,
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      publishedTime: post.frontmatter.date.toISOString(),
      ...(post.frontmatter.updatedAt
        ? { modifiedTime: post.frontmatter.updatedAt.toISOString() }
        : {}),
    },
    twitter: {
      card: 'summary',
      title: post.frontmatter.title,
      description: post.frontmatter.description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [adjacent] = await Promise.all([getAdjacentPosts(post.slug)]);
  const toc = extractToc(post.contentHtml);
  const readingMinutes = estimateReadingTime(post.contentHtml);
  const tags = post.frontmatter.tags ?? [];
  const hasAdjacent = adjacent.previous !== null || adjacent.next !== null;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav
          aria-label="İçerik konumu"
          className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--ds-gray-900)]"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-sm font-medium transition-colors hover:text-[var(--ds-gray-1000)]"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Yazılar</span>
          </Link>
          <span aria-hidden="true" className="text-[var(--ds-gray-700)]">
            ·
          </span>
          <time dateTime={post.frontmatter.date.toISOString()} className="tabular-nums">
            {formatPostDate(post.frontmatter.date)}
          </time>
          <span aria-hidden="true" className="text-[var(--ds-gray-700)]">
            ·
          </span>
          <span className="tabular-nums">{readingMinutes} dk okuma</span>
        </nav>

        <CopyLinkButton />
      </div>

      <article className="mt-8">
        <header className="border-b border-[var(--ds-gray-400)] pb-8 sm:pb-10">
          <h1 className="max-w-4xl text-[32px] leading-[1.1] font-semibold tracking-[-0.045em] text-[var(--ds-gray-1000)] sm:text-[40px] lg:text-[44px]">
            {post.frontmatter.title}
          </h1>
          <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.6] text-[var(--ds-copy-secondary)] sm:text-[18px]">
            {post.frontmatter.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            {tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[var(--ds-gray-200)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ds-gray-900)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
            {post.frontmatter.updatedAt ? (
              <span className="text-[13px] text-[var(--ds-gray-900)] tabular-nums">
                Güncelleme: {formatPostDate(post.frontmatter.updatedAt)}
              </span>
            ) : null}
          </div>
        </header>

        <div className="mt-10 flex items-start gap-12 xl:gap-16">
          <div className="max-w-[72ch] min-w-0 flex-1">
            <ArticleProseEnhancer containerId="article-prose">
              <div
                id="article-prose"
                className="markdown-body"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
            </ArticleProseEnhancer>
          </div>

          <TableOfContents items={toc} />
        </div>

        {hasAdjacent ? (
          <nav
            aria-label="Diğer yazılar"
            className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--ds-gray-400)] bg-[var(--ds-gray-400)] sm:grid-cols-2"
          >
            {adjacent.previous ? (
              <Link
                href={`/blog/${adjacent.previous.slug}`}
                className="geist-card-link group flex flex-col bg-[var(--ds-background-100)] p-6 transition-colors hover:bg-[var(--ds-gray-100)]"
              >
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-900)] uppercase">
                  <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>Önceki yazı</span>
                </span>
                <span className="mt-2 text-[16px] leading-[1.35] font-semibold tracking-[-0.02em] text-[var(--ds-gray-1000)]">
                  {adjacent.previous.frontmatter.title}
                </span>
              </Link>
            ) : (
              <div aria-hidden="true" className="hidden bg-[var(--ds-background-200)] sm:block" />
            )}

            {adjacent.next ? (
              <Link
                href={`/blog/${adjacent.next.slug}`}
                className="geist-card-link group flex flex-col items-start bg-[var(--ds-background-100)] p-6 transition-colors hover:bg-[var(--ds-gray-100)] sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-900)] uppercase">
                  <span>Sonraki yazı</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 text-[16px] leading-[1.35] font-semibold tracking-[-0.02em] text-[var(--ds-gray-1000)]">
                  {adjacent.next.frontmatter.title}
                </span>
              </Link>
            ) : (
              <div aria-hidden="true" className="hidden bg-[var(--ds-background-200)] sm:block" />
            )}
          </nav>
        ) : null}
      </article>
    </main>
  );
}
