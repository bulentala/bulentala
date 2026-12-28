'use client';

import { useEffect, useState } from 'react';
import type { TocItem } from '@/lib/content/helpers';

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleIds = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }

        if (visibleIds.size > 0) {
          const firstVisible = items.find((item) => visibleIds.has(item.id));
          if (firstVisible) {
            setActiveId(firstVisible.id);
          }
        }
      },
      {
        rootMargin: '-88px 0px -70% 0px',
        threshold: 0,
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  return (
    <aside className="hidden w-[220px] shrink-0 lg:block xl:w-[240px]">
      <nav
        aria-label="Bu sayfada"
        className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto"
      >
        <p className="mb-3 text-[12px] font-medium tracking-[0.04em] text-[var(--ds-gray-900)] uppercase">
          Bu sayfada
        </p>
        <ul className="space-y-1.5 border-l border-[var(--ds-gray-400)] text-[13px] leading-[1.45]">
          {items.map((item) => {
            const active = activeId === item.id;
            const indentClass = item.level === 2 ? 'pl-3' : item.level === 3 ? 'pl-6' : 'pl-9';
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`-ml-px block rounded-r-md border-l py-1 pr-2 transition-colors ${indentClass} ${
                    active
                      ? 'border-[var(--ds-gray-1000)] font-medium text-[var(--ds-gray-1000)]'
                      : 'border-transparent text-[var(--ds-gray-900)] hover:border-[var(--ds-gray-600)] hover:text-[var(--ds-gray-1000)]'
                  }`}
                >
                  {item.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
