import Link from 'next/link';
import type { PostSummary } from '@/lib/content/schema';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';
import { BrandMark } from '@/components/Icons';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

export function SiteFooter({ latestPosts }: { latestPosts: PostSummary[] }) {
  const recent = latestPosts.slice(0, 4);

  return (
    <footer className="mt-20 border-t border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md text-[15px] font-semibold tracking-[-0.02em] text-[var(--ds-gray-1000)] transition-opacity hover:opacity-80"
            >
              <BrandMark className="h-4 w-4 shrink-0" />
              <span>{SITE_NAME}</span>
            </Link>
            <p className="max-w-xs text-[13px] leading-[1.55] text-[var(--ds-copy-secondary)]">
              {SITE_DESCRIPTION}
            </p>
          </div>

          <div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-1000)] uppercase">
              Site
            </p>
            <ul className="mt-3 space-y-2 text-[14px]">
              <li>
                <Link
                  href="/"
                  className="rounded-sm text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
                >
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="rounded-sm text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
                >
                  Tüm Yazılar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-1000)] uppercase">
              Son Yazılar
            </p>
            <ul className="mt-3 space-y-2 text-[14px]">
              {recent.length === 0 ? (
                <li className="text-[13px] text-[var(--ds-gray-800)]">Henüz yazı yok.</li>
              ) : (
                recent.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="line-clamp-1 rounded-sm text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
                    >
                      {post.frontmatter.title}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-1000)] uppercase">
              Kaynaklar
            </p>
            <ul className="mt-3 space-y-2 text-[14px]">
              <li>
                <Link
                  href="/sitemap.xml"
                  className="rounded-sm text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
                >
                  Site Haritası
                </Link>
              </li>
              <li>
                <Link
                  href="/robots.txt"
                  className="rounded-sm text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
                >
                  Robots.txt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--ds-gray-400)] pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-[var(--ds-gray-900)] tabular-nums">
            © 2026 {SITE_NAME}. Tüm hakları saklıdır.
          </p>
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
