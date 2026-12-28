'use client';

import { useEffect, type ReactNode } from 'react';

const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgIcon(kind: 'copy' | 'check'): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.width = '14px';
  svg.style.height = '14px';

  if (kind === 'copy') {
    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x', '5.5');
    rect.setAttribute('y', '5.5');
    rect.setAttribute('width', '8');
    rect.setAttribute('height', '8');
    rect.setAttribute('rx', '1.5');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute(
      'd',
      'M10.5 5.5V3.5C10.5 2.95 10.05 2.5 9.5 2.5H3.5C2.95 2.5 2.5 2.95 2.5 3.5V9.5C2.5 10.05 2.95 10.5 3.5 10.5H5.5',
    );
    svg.append(rect, path);
  } else {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M3 8.5L6.25 11.75L13 4.5');
    svg.append(path);
  }

  return svg;
}

function createCopyButton(getText: () => string): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'code-copy-button';
  button.setAttribute('aria-label', 'Kodu kopyala');

  const label = document.createElement('span');
  label.textContent = 'Kopyala';
  button.append(createSvgIcon('copy'), label);

  let resetTimer: number | undefined;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getText());
      button.dataset.copied = 'true';
      button.setAttribute('aria-label', 'Kod kopyalandı');
      label.textContent = 'Kopyalandı';
      button.replaceChildren(createSvgIcon('check'), label);

      if (resetTimer !== undefined) {
        window.clearTimeout(resetTimer);
      }
      resetTimer = window.setTimeout(() => {
        delete button.dataset.copied;
        button.setAttribute('aria-label', 'Kodu kopyala');
        label.textContent = 'Kopyala';
        button.replaceChildren(createSvgIcon('copy'), label);
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  });

  return button;
}

export function ArticleProseEnhancer({
  containerId,
  children,
}: {
  containerId: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const root = document.getElementById(containerId);
    if (!root) {
      return;
    }

    const cleanups: (() => void)[] = [];

    // 1. Enhance Shiki / rehype-pretty-code figures with language header + Copy button.
    const figures = root.querySelectorAll<HTMLElement>('figure[data-rehype-pretty-code-figure]');
    for (const figure of figures) {
      const pre = figure.querySelector('pre');
      if (!pre) {
        continue;
      }

      const code = pre.querySelector('code');
      const getCodeText = () => (code ?? pre).textContent ?? '';

      const existingCaption = figure.querySelector<HTMLElement>(
        ':scope > figcaption[data-rehype-pretty-code-title]',
      );

      if (existingCaption) {
        const button = createCopyButton(getCodeText);
        existingCaption.append(button);
        cleanups.push(() => button.remove());
        continue;
      }

      const header = document.createElement('div');
      header.className = 'code-block-header';

      const langLabel = document.createElement('span');
      langLabel.className = 'code-block-lang';
      const language =
        code?.getAttribute('data-language') ?? pre.getAttribute('data-language') ?? 'kod';
      langLabel.textContent = language;

      const button = createCopyButton(getCodeText);
      header.append(langLabel, button);
      figure.insertBefore(header, pre);
      cleanups.push(() => header.remove());
    }

    // 2. Enhance standalone <pre> blocks outside pretty-code figures.
    const barePres = Array.from(root.querySelectorAll<HTMLElement>('pre')).filter(
      (pre) => !pre.closest('figure[data-rehype-pretty-code-figure]'),
    );
    for (const pre of barePres) {
      const parent = pre.parentNode;
      if (!parent) {
        continue;
      }

      const wrapper = document.createElement('div');
      wrapper.className = 'code-block-standalone';

      const header = document.createElement('div');
      header.className = 'code-block-header';

      const langLabel = document.createElement('span');
      langLabel.className = 'code-block-lang';
      langLabel.textContent = 'kod';

      const button = createCopyButton(() => pre.textContent ?? '');
      header.append(langLabel, button);

      parent.insertBefore(wrapper, pre);
      wrapper.append(header, pre);
      cleanups.push(() => {
        if (wrapper.parentNode) {
          wrapper.parentNode.insertBefore(pre, wrapper);
          wrapper.remove();
        }
      });
    }

    // 3. Wrap tables for clean rounded border + horizontal scrolling without collapsing short tables.
    const tables = Array.from(root.querySelectorAll<HTMLTableElement>('table')).filter(
      (table) => !table.parentElement?.classList.contains('markdown-table-wrap'),
    );
    for (const table of tables) {
      const parent = table.parentNode;
      if (!parent) {
        continue;
      }

      const wrap = document.createElement('div');
      wrap.className = 'markdown-table-wrap';
      parent.insertBefore(wrap, table);
      wrap.append(table);

      cleanups.push(() => {
        if (wrap.parentNode) {
          wrap.parentNode.insertBefore(table, wrap);
          wrap.remove();
        }
      });
    }

    return () => {
      for (const cleanup of cleanups) {
        cleanup();
      }
    };
  }, [containerId]);

  return <>{children}</>;
}
