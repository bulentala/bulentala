export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

const rejectJsEngine = () => {
  throw new Error('JavaScript frontmatter devre dışı');
};

/**
 * Passing explicit options to gray-matter disables both:
 * 1) default `eval`-based JavaScript frontmatter engines, and
 * 2) unbounded in-memory `matter.cache` growth.
 */
export const MATTER_OPTIONS = {
  language: 'yaml',
  engines: {
    javascript: rejectJsEngine,
    js: rejectJsEngine,
  },
};

/**
 * Extracts only the opening frontmatter block (including delimiters) so listing
 * routes avoid feeding full article bodies into gray-matter.
 */
export function extractFrontmatterBlock(raw: string): string {
  const normalized = raw.startsWith('\uFEFF') ? raw.slice(1) : raw;
  const openMatch = /^---[^\r\n]*\r?\n/.exec(normalized);
  if (!openMatch) {
    return '';
  }

  const rest = normalized.slice(openMatch[0].length);
  const closeMatch = /(?:^|\r?\n)---[ \t]*(?:\r?\n|$)/.exec(rest);
  if (!closeMatch) {
    return normalized;
  }

  const endIndex = openMatch[0].length + closeMatch.index + closeMatch[0].length;
  return normalized.slice(0, endIndex);
}

export function formatPostDate(date: Date): string {
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3 | 4;
}

export interface SearchPostItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  dateLabel: string;
}

function decodeHtmlEntities(value: string): string {
  return value
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&#x27;', "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
}

/**
 * Extracts h2–h4 headings with IDs from sanitized article HTML for the sticky
 * "Bu sayfada" table of contents, stripping appended `#` anchor links.
 */
export function extractToc(html: string): TocItem[] {
  const items: TocItem[] = [];
  const headingPattern = /<h([2-4])\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/gi;

  for (const match of html.matchAll(headingPattern)) {
    const level = Number(match[1]) as 2 | 3 | 4;
    const id = match[2].trim();
    const rawInner = match[3]
      .replace(/<a\b[^>]*class="[^"]*heading-anchor[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '')
      .replace(/<[^>]+>/g, '');
    const text = decodeHtmlEntities(rawInner).replace(/\s+/g, ' ').trim();

    if (id && text) {
      items.push({ id, text, level });
    }
  }

  return items;
}

/**
 * Estimates Turkish article reading time in minutes (~200 words/min, min 1),
 * ignoring fenced code block markup tags.
 */
export function estimateReadingTime(html: string): number {
  const plainText = decodeHtmlEntities(
    html.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, ' ').replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();

  if (!plainText) {
    return 1;
  }

  const wordCount = plainText.split(' ').length;
  return Math.max(1, Math.round(wordCount / 200));
}
