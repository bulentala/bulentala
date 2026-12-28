'use client';

import { useEffect, useState } from 'react';
import { CheckIcon, CopyIcon } from '@/components/Icons';

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timeout = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Bağlantı kopyalandı' : 'Bağlantıyı kopyala'}
      className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md bg-[var(--ds-background-100)] px-2.5 text-[13px] font-medium text-[var(--ds-gray-900)] shadow-[var(--ds-shadow-border)] transition-colors hover:bg-[var(--ds-gray-100)] hover:text-[var(--ds-gray-1000)]"
    >
      {copied ? (
        <>
          <CheckIcon className="h-3.5 w-3.5 text-[var(--ds-green-900)]" />
          <span className="text-[var(--ds-gray-1000)]">Kopyalandı</span>
        </>
      ) : (
        <>
          <CopyIcon className="h-3.5 w-3.5" />
          <span>Kopyala</span>
        </>
      )}
    </button>
  );
}
