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
