'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SearchPostItem } from '@/lib/content/helpers';
import { CloseIcon, FileTextIcon, SearchIcon } from '@/components/Icons';

export function CommandSearch({
  posts,
  variant = 'desktop',
  onNavigate,
}: {
  posts: SearchPostItem[];
  variant?: 'desktop' | 'mobile';
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const openMenu = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    setOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('tr-TR');
    if (!normalized) {
      return posts;
    }

    return posts.filter((post) => {
      const haystack = [post.title, post.description, ...post.tags]
        .join(' ')
        .toLocaleLowerCase('tr-TR');
      return haystack.includes(normalized);
    });
  }, [posts, query]);

  const safeActiveIndex =
    filteredPosts.length === 0 ? 0 : Math.min(activeIndex, filteredPosts.length - 1);

  const selectPost = useCallback(
    (slug: string) => {
      setOpen(false);
      onNavigate?.();
      router.push(`/blog/${slug}`);
    },
    [onNavigate, router],
  );

  useEffect(() => {
    if (variant !== 'desktop') {
      return;
    }

    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery('');
            setActiveIndex(0);
          }
          return !prev;
        });
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [variant]);

  useEffect(() => {
    if (!open) {
      return;
    }

    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filteredPosts.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredPosts.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filteredPosts.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredPosts.length) % filteredPosts.length);
      }
      return;
    }

    if (event.key === 'Enter' && filteredPosts[safeActiveIndex]) {
      event.preventDefault();
      selectPost(filteredPosts[safeActiveIndex].slug);
    }
  };

  return (
    <>
      {variant === 'desktop' ? (
        <button
          type="button"
          onClick={openMenu}
          aria-label="Yazılarda ara"
          aria-haspopup="dialog"
          aria-expanded={open}
          className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-md bg-[var(--ds-gray-100)] px-2.5 text-[13px] font-normal text-[var(--ds-gray-900)] shadow-[var(--ds-shadow-border)] transition-colors hover:bg-[var(--ds-gray-200)] hover:text-[var(--ds-gray-1000)] sm:min-w-[180px] sm:justify-between"
        >
          <span className="inline-flex items-center gap-1.5">
            <SearchIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Ara…</span>
          </span>
          <kbd className="hidden rounded bg-[var(--ds-background-100)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ds-gray-900)] shadow-[var(--ds-shadow-border)] sm:inline-block">
            ⌘K
          </kbd>
        </button>
      ) : (
        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="flex h-10 w-full cursor-pointer items-center justify-between rounded-md bg-[var(--ds-gray-100)] px-3 text-[14px] text-[var(--ds-gray-900)] shadow-[var(--ds-shadow-border)] transition-colors hover:text-[var(--ds-gray-1000)]"
        >
          <span className="inline-flex items-center gap-2">
            <SearchIcon className="h-4 w-4 shrink-0" />
            <span>Yazılarda ara…</span>
          </span>
          <kbd className="rounded bg-[var(--ds-background-100)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ds-gray-900)] shadow-[var(--ds-shadow-border)]">
            ⌘K
          </kbd>
        </button>
      )}

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Yazılarda ara"
        >
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="fixed inset-0 bg-[var(--ds-background-200)]/75 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl bg-[var(--ds-background-100)] shadow-[var(--ds-shadow-modal)]">
            <div className="flex items-center gap-2.5 border-b border-[var(--ds-gray-400)] px-3.5 py-3">
              <SearchIcon className="h-4 w-4 shrink-0 text-[var(--ds-gray-900)]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Yazı başlığı, açıklama veya etiket ara…"
                aria-label="Arama terimi"
                className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--ds-gray-1000)] placeholder:text-[var(--ds-gray-800)] focus:outline-none focus-visible:shadow-none"
              />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Aramayı kapat"
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[var(--ds-gray-900)] transition-colors hover:bg-[var(--ds-gray-100)] hover:text-[var(--ds-gray-1000)]"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[min(60vh,380px)] overflow-y-auto p-2">
              {filteredPosts.length === 0 ? (
                <div className="px-3 py-10 text-center">
                  <p className="text-[14px] font-medium text-[var(--ds-gray-1000)]">
                    Sonuç bulunamadı
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--ds-copy-secondary)]">
                    Farklı bir anahtar kelime deneyebilirsiniz.
                  </p>
                </div>
              ) : (
                <ul role="listbox" aria-label="Eşleşen yazılar" className="space-y-0.5">
                  {filteredPosts.map((post, index) => {
                    const active = index === safeActiveIndex;
                    return (
                      <li key={post.slug} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => selectPost(post.slug)}
                          className={`flex w-full cursor-pointer items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'bg-[var(--ds-gray-100)] text-[var(--ds-gray-1000)]'
                              : 'text-[var(--ds-gray-900)] hover:bg-[var(--ds-gray-100)]'
                          }`}
                        >
                          <FileTextIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-gray-800)]" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[14px] font-medium text-[var(--ds-gray-1000)]">
                              {post.title}
                            </span>
                            <span className="mt-0.5 line-clamp-1 block text-[13px] text-[var(--ds-copy-secondary)]">
                              {post.description}
                            </span>
                          </span>
                          <span className="shrink-0 pt-0.5 text-[12px] text-[var(--ds-gray-800)] tabular-nums">
                            {post.dateLabel}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--ds-gray-400)] bg-[var(--ds-background-200)] px-3.5 py-2 text-[12px] text-[var(--ds-gray-900)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded bg-[var(--ds-background-100)] px-1 font-mono text-[11px] shadow-[var(--ds-shadow-border)]">
                    ↑↓
                  </kbd>
                  <span>Gezin</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded bg-[var(--ds-background-100)] px-1 font-mono text-[11px] shadow-[var(--ds-shadow-border)]">
                    ↵
                  </kbd>
                  <span>Aç</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded bg-[var(--ds-background-100)] px-1 font-mono text-[11px] shadow-[var(--ds-shadow-border)]">
                  Esc
                </kbd>
                <span>Kapat</span>
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
