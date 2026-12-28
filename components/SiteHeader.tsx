'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SearchPostItem } from '@/lib/content/helpers';
import { CommandSearch } from '@/components/CommandSearch';
import { BrandMark, CloseIcon, MenuIcon } from '@/components/Icons';

const NAV_LINKS = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/blog', label: 'Yazılar' },
];

export function SiteHeader({ siteName, posts }: { siteName: string; posts: SearchPostItem[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex shrink-0 items-center gap-2 rounded-md text-[15px] font-semibold tracking-[-0.02em] text-[var(--ds-gray-1000)] transition-opacity hover:opacity-80"
          >
            <BrandMark className="h-4 w-4 shrink-0" />
            <span>{siteName}</span>
          </Link>

          <nav aria-label="Ana menü" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-md px-2.5 py-1.5 text-[14px] font-medium transition-colors ${
                    active
                      ? 'text-[var(--ds-gray-1000)]'
                      : 'text-[var(--ds-gray-900)] hover:text-[var(--ds-gray-1000)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <CommandSearch posts={posts} variant="desktop" />
          <Link
            href="/blog"
            className="inline-flex h-8 shrink-0 items-center rounded-md bg-[var(--ds-gray-1000)] px-3 text-[13px] font-medium text-[var(--ds-background-100)] transition-opacity hover:opacity-85"
          >
            Tüm yazılar
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-[var(--ds-background-100)] text-[var(--ds-gray-1000)] shadow-[var(--ds-shadow-border)] transition-colors hover:bg-[var(--ds-gray-100)]"
          >
            {mobileOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)] px-5 py-4 md:hidden">
          <CommandSearch posts={posts} variant="mobile" onNavigate={() => setMobileOpen(false)} />
          <nav aria-label="Mobil menü" className="mt-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2 text-[14px] font-medium transition-colors ${
                    active
                      ? 'bg-[var(--ds-gray-100)] text-[var(--ds-gray-1000)]'
                      : 'text-[var(--ds-gray-900)] hover:bg-[var(--ds-gray-100)] hover:text-[var(--ds-gray-1000)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
