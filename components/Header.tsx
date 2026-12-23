'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FormEvent, useEffect, useRef, useState } from 'react';

const menuItems = [
  { href: '/about', label: 'Hakkında' },
  { href: '/', label: 'Blog' },
  { href: '/diary', label: 'Diary' },
];

type Panel = 'search' | 'menu' | null;

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0969da]';

export default function Header() {
  const [open, setOpen] = useState<Panel>(null);
  const [query, setQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  const headerRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const toggle = (panel: Exclude<Panel, null>) =>
    setOpen((current) => (current === panel ? null : panel));

  // Sayfa değişince kapat
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    if (open === 'search') inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(null);
      (open === 'search' ? searchBtnRef : menuBtnRef).current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(null);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/?q=${encodeURIComponent(q)}` : '/');
    setOpen(null);
  };

  return (
    <header
      ref={headerRef}
      className="relative flex h-[72px] items-center justify-between border-b border-black/[0.06]"
    >
      <style>{`
        .hdr-panel {
          visibility: hidden;
          opacity: 0;
          clip-path: inset(0 0 0 100%);
          transition:
            clip-path 220ms cubic-bezier(0.23, 1, 0.32, 1),
            opacity 160ms ease,
            visibility 0s linear 220ms;
        }
        .hdr-panel[data-open='true'] {
          visibility: visible;
          opacity: 1;
          clip-path: inset(0 0 0 0);
          transition-delay: 0s;
        }
        @media (prefers-reduced-motion: reduce) {
          .hdr-panel {
            clip-path: none;
            transition: opacity 140ms ease, visibility 0s linear 140ms;
          }
          .hdr-panel[data-open='true'] { clip-path: none; transition-delay: 0s; }
        }
      `}</style>

      <Link
        href="/"
        className={`text-[17px] font-medium tracking-[-0.03em] transition-opacity ${focusRing} ${
          open ? 'max-sm:invisible max-sm:opacity-0' : ''
        }`}
      >
        fieldnotes<span className="text-[#0969da]">.</span>
      </Link>

      <div className="flex items-center">
        {/* Arama: ikonların soluna doğru açılır */}
        <form
          id="header-search"
          role="search"
          onSubmit={onSubmit}
          data-open={open === 'search'}
          className="hdr-panel absolute right-[88px] w-[min(300px,calc(100%-88px))]"
        >
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Yazılarda ara…"
            aria-label="Yazılarda ara"
            className="h-9 w-full rounded-lg border border-black/[0.1] bg-white px-3 text-[16px] outline-none placeholder:text-[#6e6e73] focus:border-[#0969da] sm:text-[14px]"
          />
        </form>

        {/* Menü: ikonların soluna doğru açılır */}
        <nav
          id="header-menu"
          aria-label="Ana navigasyon"
          data-open={open === 'menu'}
          className="hdr-panel absolute right-[88px]"
        >
          <ul className="flex items-center gap-5 whitespace-nowrap sm:gap-7">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(null)}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className={`text-[14px] text-[#6e6e73] transition-colors hover:text-[#111] aria-[current=page]:text-[#111] ${focusRing}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={searchBtnRef}
          type="button"
          onClick={() => toggle('search')}
          aria-label={open === 'search' ? 'Aramayı kapat' : 'Aramayı aç'}
          aria-expanded={open === 'search'}
          aria-controls="header-search"
          className={`grid h-10 w-10 place-items-center rounded-lg hover:bg-black/[0.04] ${focusRing}`}
        >
          <Icon
            d={
              open === 'search'
                ? 'M6 6l12 12M18 6L6 18'
                : 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4'
            }
          />
        </button>

        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => toggle('menu')}
          aria-label={open === 'menu' ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={open === 'menu'}
          aria-controls="header-menu"
          className={`-mr-2 grid h-10 w-10 place-items-center rounded-lg hover:bg-black/[0.04] ${focusRing}`}
        >
          <Icon d={open === 'menu' ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
        </button>
      </div>
    </header>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <path d={d} />
    </svg>
  );
}
