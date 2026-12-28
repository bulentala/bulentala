import type { Metadata } from 'next';
import Link from 'next/link';
import { formatPostDate, getAllPosts } from '@/lib/content';
import { ArrowRightIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Yazılar',
  description: 'Markdown tabanlı notlar ve yazılar.',
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const featuredPost = posts[0] ?? null;
  const sideUpdates = posts.slice(1, 5);

  const lgTrailingEmpty = (3 - (posts.length % 3)) % 3;
  const mdNeedsFiller = posts.length % 2 === 1;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-6 lg:px-8">
      <section className="relative border-b border-[var(--ds-gray-400)] py-14 sm:py-20">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[7px] -left-[5px] font-mono text-[12px] leading-none text-[var(--ds-gray-600)] select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[5px] -bottom-[7px] font-mono text-[12px] leading-none text-[var(--ds-gray-600)] select-none"
        >
          +
        </span>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-900)] uppercase">
              Blog Arşivi
            </p>
            <h1 className="mt-3 text-[32px] leading-[40px] font-semibold tracking-[-0.06em] text-[var(--ds-gray-1000)] sm:text-[48px] sm:leading-[56px]">
              Yazılar
            </h1>
            <p className="mt-3 max-w-2xl text-[16px] leading-[1.6] text-[var(--ds-copy-secondary)]">
              Markdown tabanlı teknik notlar, rehberler ve denemeler.
            </p>
          </div>
          {posts.length > 0 ? (
            <p className="font-mono text-[13px] text-[var(--ds-gray-900)] tabular-nums">
              {posts.length} yazı
            </p>
          ) : null}
        </div>
      </section>

      {posts.length === 0 ? (
        <section className="py-14">
          <div className="rounded-xl border border-[var(--ds-gray-400)] bg-[var(--ds-background-100)] px-6 py-14 text-center">
            <p className="text-[15px] font-medium text-[var(--ds-gray-1000)]">
              Henüz yayınlanmış yazı yok
            </p>
            <p className="mt-1.5 text-[14px] text-[var(--ds-copy-secondary)]">
              Yeni içerikler eklendiğinde burada listelenecek.
            </p>
          </div>
        </section>
      ) : (
        <>
          {featuredPost ? (
            <section aria-label="Öne çıkan yazı" className="pt-12 sm:pt-14">
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--ds-gray-400)] bg-[var(--ds-gray-400)] lg:grid-cols-12">
                <article className="flex bg-[var(--ds-background-100)] lg:col-span-8">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="geist-card-link group flex w-full flex-col p-6 transition-colors hover:bg-[var(--ds-gray-100)] sm:p-8"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-[var(--ds-gray-900)] tabular-nums">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ds-gray-200)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--ds-gray-1000)]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--ds-blue-700)]"
                        />
                        Öne Çıkan
                      </span>
                      <time dateTime={featuredPost.frontmatter.date.toISOString()}>
                        {formatPostDate(featuredPost.frontmatter.date)}
                      </time>
                    </div>

                    <h2 className="mt-5 text-[24px] leading-[1.2] font-semibold tracking-[-0.03em] text-[var(--ds-gray-1000)] sm:text-[32px] sm:tracking-[-0.04em]">
                      {featuredPost.frontmatter.title}
                    </h2>

                    <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.6] text-[var(--ds-copy-secondary)]">
                      {featuredPost.frontmatter.description}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                      <div className="flex flex-wrap gap-1.5">
                        {(featuredPost.frontmatter.tags ?? []).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[var(--ds-gray-200)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ds-gray-900)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ds-gray-1000)]">
                        <span>Yazıyı oku</span>
                        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </article>

                <div className="flex flex-col bg-[var(--ds-background-100)] lg:col-span-4">
                  <div className="border-b border-[var(--ds-gray-400)] px-6 py-4">
                    <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-900)] uppercase">
                      Son Eklenenler
                    </p>
                  </div>

                  {sideUpdates.length === 0 ? (
                    <div className="flex flex-1 items-center px-6 py-8 text-[13px] text-[var(--ds-gray-800)]">
                      Yeni yazılar burada listelenecek.
                    </div>
                  ) : (
                    <ul className="flex flex-1 flex-col divide-y divide-[var(--ds-gray-400)]">
                      {sideUpdates.map((post) => (
                        <li key={post.slug}>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="geist-card-link group block px-6 py-4 transition-colors hover:bg-[var(--ds-gray-100)]"
                          >
                            <time
                              dateTime={post.frontmatter.date.toISOString()}
                              className="block text-[12px] text-[var(--ds-gray-800)] tabular-nums"
                            >
                              {formatPostDate(post.frontmatter.date)}
                            </time>
                            <span className="mt-1 block text-[14px] leading-[1.4] font-medium text-[var(--ds-gray-1000)] group-hover:underline group-hover:underline-offset-4">
                              {post.frontmatter.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="border-t border-[var(--ds-gray-400)] px-6 py-3.5">
                    <a
                      href="#tum-yazilar"
                      className="inline-flex items-center gap-1.5 rounded-sm text-[13px] font-medium text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
                    >
                      <span>Tüm yazılara geç</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          <section
            id="tum-yazilar"
            aria-labelledby="all-posts-heading"
            className="scroll-mt-24 pt-14"
          >
            <h2
              id="all-posts-heading"
              className="text-[24px] leading-[1.25] font-semibold tracking-[-0.03em] text-[var(--ds-gray-1000)]"
            >
              Tüm Yazılar
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--ds-gray-400)] bg-[var(--ds-gray-400)] md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const tags = post.frontmatter.tags ?? [];
                return (
                  <article key={post.slug} className="flex bg-[var(--ds-background-100)]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="geist-card-link group flex w-full flex-col p-6 transition-colors hover:bg-[var(--ds-gray-100)]"
                    >
                      <time
                        dateTime={post.frontmatter.date.toISOString()}
                        className="text-[13px] text-[var(--ds-gray-900)] tabular-nums"
                      >
                        {formatPostDate(post.frontmatter.date)}
                      </time>

                      <h3 className="mt-3 text-[18px] leading-[1.35] font-semibold tracking-[-0.02em] text-[var(--ds-gray-1000)]">
                        {post.frontmatter.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-[14px] leading-[1.55] text-[var(--ds-copy-secondary)]">
                        {post.frontmatter.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                        <div className="flex min-w-0 flex-wrap gap-1.5">
                          {tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-[var(--ds-gray-200)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ds-gray-900)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <ArrowRightIcon className="h-4 w-4 shrink-0 text-[var(--ds-gray-800)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ds-gray-1000)]" />
                      </div>
                    </Link>
                  </article>
                );
              })}

              {mdNeedsFiller ? (
                <div
                  aria-hidden="true"
                  className="hidden bg-[var(--ds-background-200)] md:block lg:hidden"
                />
              ) : null}

              {lgTrailingEmpty > 0 ? (
                <div
                  aria-hidden="true"
                  className={`hidden bg-[var(--ds-background-200)] lg:block ${
                    lgTrailingEmpty === 2 ? 'lg:col-span-2' : ''
                  }`}
                />
              ) : null}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
