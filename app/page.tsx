import Link from 'next/link';
import { formatPostDate, getAllPosts } from '@/lib/content';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';
import { ArrowRightIcon } from '@/components/Icons';

export default async function HomePage() {
  const latestPosts = (await getAllPosts()).slice(0, 5);
  const featuredPost = latestPosts[0] ?? null;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-6 lg:px-8">
      <section className="relative border-b border-[var(--ds-gray-400)] py-16 sm:py-24">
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

        <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-900)] uppercase">
          Teknik Notlar &amp; Yazılar
        </p>
        <h1 className="mt-4 max-w-3xl text-[32px] leading-[40px] font-semibold tracking-[-0.06em] text-[var(--ds-gray-1000)] sm:text-[48px] sm:leading-[56px]">
          {SITE_NAME}
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-[var(--ds-copy-secondary)]">
          {SITE_DESCRIPTION}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/blog"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--ds-gray-1000)] px-4 text-[14px] font-medium text-[var(--ds-background-100)] transition-opacity hover:opacity-85"
          >
            <span>Yazıları incele</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          {featuredPost ? (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="inline-flex h-10 items-center rounded-md bg-[var(--ds-background-100)] px-4 text-[14px] font-medium text-[var(--ds-gray-1000)] shadow-[var(--ds-shadow-border)] transition-colors hover:bg-[var(--ds-gray-100)]"
            >
              Son yazıyı oku
            </Link>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="latest-posts-heading" className="pt-14 sm:pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="latest-posts-heading"
            className="text-[24px] leading-[1.25] font-semibold tracking-[-0.03em] text-[var(--ds-gray-1000)] sm:text-[28px] sm:tracking-[-0.04em]"
          >
            Son Yazılar
          </h2>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-sm text-[14px] font-medium text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
          >
            <span>Tüm yazılar</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[var(--ds-gray-400)] bg-[var(--ds-background-100)] px-6 py-12 text-center">
            <p className="text-[14px] text-[var(--ds-copy-secondary)]">
              Henüz yayınlanmış yazı yok.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--ds-gray-400)] bg-[var(--ds-gray-400)] md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post, index) => {
              const isFeatured = index === 0 && latestPosts.length >= 2;
              const tags = post.frontmatter.tags ?? [];
              return (
                <article
                  key={post.slug}
                  className={`flex bg-[var(--ds-background-100)] ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="geist-card-link group flex w-full flex-col p-6 transition-colors hover:bg-[var(--ds-gray-100)] sm:p-7"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--ds-gray-900)] tabular-nums">
                      <time dateTime={post.frontmatter.date.toISOString()}>
                        {formatPostDate(post.frontmatter.date)}
                      </time>
                      {isFeatured ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ds-gray-200)] px-2 py-0.5 text-[12px] font-medium text-[var(--ds-gray-1000)]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--ds-blue-700)]"
                          />
                          Yeni
                        </span>
                      ) : null}
                    </div>

                    <h3
                      className={`mt-3 font-semibold text-[var(--ds-gray-1000)] ${
                        isFeatured
                          ? 'text-[22px] leading-[1.25] tracking-[-0.03em] sm:text-[26px]'
                          : 'text-[18px] leading-[1.35] tracking-[-0.02em]'
                      }`}
                    >
                      {post.frontmatter.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-[14px] leading-[1.55] text-[var(--ds-copy-secondary)] ${
                        isFeatured ? 'line-clamp-3 max-w-[60ch]' : 'line-clamp-3'
                      }`}
                    >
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

            {latestPosts.length === 1 ? (
              <div
                aria-hidden="true"
                className="hidden bg-[var(--ds-background-200)] md:block lg:col-span-2"
              />
            ) : null}
          </div>
        )}
      </section>
    </main>
  );
}
