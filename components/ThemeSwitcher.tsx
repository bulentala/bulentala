'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { MonitorIcon, MoonIcon, SunIcon } from '@/components/Icons';

export type ThemeMode = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'theme';
const THEME_EVENT = 'bulentala-theme-change';

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'system' || value === 'light' || value === 'dark';
}

function readThemeSnapshot(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'system';
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isThemeMode(stored) ? stored : 'system';
  } catch {
    return 'system';
  }
}

function getServerThemeSnapshot(): ThemeMode {
  return 'system';
}

function applyThemeMode(mode: ThemeMode) {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const shouldUseDark = mode === 'dark' || (mode === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', shouldUseDark);
  document.documentElement.dataset.themeMode = mode;
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      applyThemeMode(readThemeSnapshot());
      callback();
    }
  };

  const handleLocalChange = () => {
    callback();
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(THEME_EVENT, handleLocalChange);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(THEME_EVENT, handleLocalChange);
  };
}

const OPTIONS: { value: ThemeMode; label: string; Icon: typeof MonitorIcon }[] = [
  { value: 'system', label: 'Sistem teması', Icon: MonitorIcon },
  { value: 'light', label: 'Açık tema', Icon: SunIcon },
  { value: 'dark', label: 'Koyu tema', Icon: MoonIcon },
];

export function ThemeSwitcher() {
  const mode = useSyncExternalStore(subscribeTheme, readThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    applyThemeMode(mode);

    if (mode !== 'system') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => applyThemeMode('system');
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, [mode]);

  const handleSelect = (nextMode: ThemeMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    applyThemeMode(nextMode);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div
      role="radiogroup"
      aria-label="Tema seçimi"
      className="inline-flex items-center rounded-full bg-[var(--ds-background-100)] p-0.5 shadow-[var(--ds-shadow-border)]"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => handleSelect(value)}
            className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
              active
                ? 'bg-[var(--ds-gray-200)] text-[var(--ds-gray-1000)]'
                : 'text-[var(--ds-gray-900)] hover:text-[var(--ds-gray-1000)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
