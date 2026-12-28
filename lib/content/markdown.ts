import 'server-only';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import { toString } from 'hast-util-to-string';
import type { Element, Root } from 'hast';

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const VALID_ASCII_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const sanitizeSchema = {
  ...defaultSchema,
  tagNames: Array.from(
    new Set([
      ...(defaultSchema.tagNames ?? []),
      'details',
      'summary',
      'mark',
      'u',
      'sup',
      'sub',
      'div',
    ]),
  ),
  attributes: {
    ...defaultSchema.attributes,
    img: Array.from(
      new Set([
        ...(defaultSchema.attributes?.img ?? []),
        'width',
        'height',
        'alt',
        'src',
        'title',
        'loading',
      ]),
    ),
    h1: Array.from(new Set([...(defaultSchema.attributes?.h1 ?? []), 'id'])),
    h2: Array.from(new Set([...(defaultSchema.attributes?.h2 ?? []), 'id'])),
    h3: Array.from(new Set([...(defaultSchema.attributes?.h3 ?? []), 'id'])),
    h4: Array.from(new Set([...(defaultSchema.attributes?.h4 ?? []), 'id'])),
    h5: Array.from(new Set([...(defaultSchema.attributes?.h5 ?? []), 'id'])),
    h6: Array.from(new Set([...(defaultSchema.attributes?.h6 ?? []), 'id'])),
    ul: Array.from(new Set([...(defaultSchema.attributes?.ul ?? []), 'id'])),
  },
};

export function slugifyTurkish(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ç', 'c')
    .replaceAll('ğ', 'g')
    .replaceAll('ı', 'i')
    .replaceAll('ö', 'o')
    .replaceAll('ş', 's')
    .replaceAll('ü', 'u')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function rehypeTurkishSlug() {
  return (tree: Root) => {
    const usedIds = new Map<string, number>();

    const reserve = (base: string): string => {
      const normalized = base || 'baslik';
      const count = usedIds.get(normalized);
      if (count === undefined) {
        usedIds.set(normalized, 0);
        return normalized;
      }

      let next = count + 1;
      let candidate = `${normalized}-${next}`;
      while (usedIds.has(candidate)) {
        next += 1;
        candidate = `${normalized}-${next}`;
      }
      usedIds.set(normalized, next);
      usedIds.set(candidate, 0);
      return candidate;
    };

    visit(tree, 'element', (node: Element) => {
      if (!HEADING_TAGS.has(node.tagName)) {
        return;
      }

      const rawId = typeof node.properties?.id === 'string' ? node.properties.id.trim() : '';
      const existingId = rawId.startsWith('user-content-')
        ? rawId.slice('user-content-'.length)
        : rawId;
      if (existingId && VALID_ASCII_ID.test(existingId)) {
        node.properties.id = reserve(existingId);
        return;
      }

      const generated = slugifyTurkish(toString(node));
      node.properties.id = reserve(generated);
    });
  };
}

function rehypeDemoteHeadings() {
  const mapping: Record<string, string> = {
    h1: 'h2',
    h2: 'h3',
    h3: 'h4',
    h4: 'h5',
    h5: 'h6',
  };

  return (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      const nextTag = mapping[node.tagName];
      if (nextTag) {
        node.tagName = nextTag;
      }
    });
  };
}

// NOTE: `rehype-raw` could not be installed in this sandbox because `pnpm` is unavailable.
// Once `pnpm add rehype-raw` is run locally, import `rehypeRaw` from 'rehype-raw' and replace
// `.use(remarkRehype)` with `.use(remarkRehype, { allowDangerousHtml: true }).use(rehypeRaw)`.
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSanitize, sanitizeSchema)
  .use(rehypeDemoteHeadings)
  .use(rehypeTurkishSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: 'append',
    properties: {
      className: ['heading-anchor'],
      ariaLabel: 'Bu başlığa bağlantı',
    },
    content: { type: 'text', value: '#' },
  })
  .use(rehypePrettyCode, {
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    keepBackground: false,
  })
  .use(rehypeStringify)
  .freeze();

export async function markdownToHtml(markdown: string): Promise<string> {
  const file = await processor.process(markdown);
  return String(file);
}
