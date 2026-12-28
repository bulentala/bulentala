import 'server-only';
import { lstat, readdir, readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { cacheLife } from 'next/cache';
import matter from 'gray-matter';
import { postFrontmatterSchema, type Post, type PostSummary } from '@/lib/content/schema';
import {
  estimateReadingTime,
  extractFrontmatterBlock,
  extractToc,
  formatPostDate,
  isValidSlug,
  MATTER_OPTIONS,
  type SearchPostItem,
  type TocItem,
} from '@/lib/content/helpers';
import { markdownToHtml } from '@/lib/content/markdown';

const POSTS_DIR = path.resolve(process.cwd(), 'content', 'posts');
const IGNORED_FILES = new Set(['README.md']);
const READ_BATCH_SIZE = 16;

export { estimateReadingTime, extractToc, formatPostDate, isValidSlug };
export type { SearchPostItem, TocItem };

function isNotFoundError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT';
}

function parseMatter(raw: string) {
  return matter(raw, MATTER_OPTIONS);
}

function parseFrontmatterData(slug: string, data: unknown) {
  const parsed = postFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Geçersiz frontmatter (${slug}.md): ${details}`);
  }

  return parsed.data;
}

async function resolveSafePostPath(slug: string): Promise<string | null> {
  const candidatePath = path.resolve(POSTS_DIR, `${slug}.md`);
  if (!candidatePath.startsWith(`${POSTS_DIR}${path.sep}`)) {
    return null;
  }

  try {
    const stats = await lstat(candidatePath);
    if (stats.isSymbolicLink() || !stats.isFile()) {
      return null;
    }

    const [realPostsDir, realFilePath] = await Promise.all([
      realpath(POSTS_DIR),
      realpath(candidatePath),
    ]);

    if (!realFilePath.startsWith(`${realPostsDir}${path.sep}`)) {
      return null;
    }

    return realFilePath;
  } catch (error) {
    if (isNotFoundError(error)) {
      return null;
    }
    throw error;
  }
}

async function readPostSummary(file: string, isProd: boolean): Promise<PostSummary | null> {
  const slug = file.slice(0, -3);
  if (!isValidSlug(slug)) {
    throw new Error(
      `Geçersiz slug dosya adı: ${file} (yalnızca küçük ASCII harf, rakam ve tire kullanın)`,
    );
  }

  const safePath = await resolveSafePostPath(slug);
  if (!safePath) {
    return null;
  }

  const raw = await readFile(/*turbopackIgnore: true*/ safePath, 'utf8');
  const frontmatterBlock = extractFrontmatterBlock(raw);
  const { data } = parseMatter(frontmatterBlock);

  if (
    isProd &&
    typeof data === 'object' &&
    data !== null &&
    'draft' in data &&
    data.draft === true
  ) {
    return null;
  }

  const frontmatter = parseFrontmatterData(slug, data);
  return { slug, frontmatter };
}

export async function getAllPosts(): Promise<PostSummary[]> {
  'use cache';
  cacheLife('max');

  let entries: string[];
  try {
    entries = await readdir(POSTS_DIR);
  } catch (error) {
    if (isNotFoundError(error)) {
      return [];
    }
    throw error;
  }

  const mdFiles = entries.filter((file) => file.endsWith('.md') && !IGNORED_FILES.has(file));
  const isProd = process.env.NODE_ENV === 'production';
  const posts: PostSummary[] = [];

  for (let i = 0; i < mdFiles.length; i += READ_BATCH_SIZE) {
    const batch = mdFiles.slice(i, i + READ_BATCH_SIZE);
    const results = await Promise.all(batch.map((file) => readPostSummary(file, isProd)));
    for (const post of results) {
      if (post) {
        posts.push(post);
      }
    }
  }

  return posts.sort((a, b) => b.frontmatter.date.getTime() - a.frontmatter.date.getTime());
}

async function getCachedPostBySlug(slug: string): Promise<Post | null> {
  'use cache';
  cacheLife('max');

  const safePath = await resolveSafePostPath(slug);
  if (!safePath) {
    return null;
  }

  let raw: string;
  try {
    raw = await readFile(/*turbopackIgnore: true*/ safePath, 'utf8');
  } catch (error) {
    if (isNotFoundError(error)) {
      return null;
    }
    throw error;
  }

  const { data, content } = parseMatter(raw);
  const frontmatter = parseFrontmatterData(slug, data);

  if (process.env.NODE_ENV === 'production' && frontmatter.draft) {
    return null;
  }

  const contentHtml = await markdownToHtml(content);
  return { slug, frontmatter, contentHtml };
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!isValidSlug(slug)) {
    return null;
  }

  // Check against the cached post list first so requests for arbitrary
  // nonexistent slugs never populate 'use cache' with null entries.
  const posts = await getAllPosts();
  if (!posts.some((post) => post.slug === slug)) {
    return null;
  }

  return getCachedPostBySlug(slug);
}

export async function getAdjacentPosts(
  slug: string,
): Promise<{ previous: PostSummary | null; next: PostSummary | null }> {
  const posts = await getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  // Posts are sorted newest-first: "next" is newer (index - 1), "previous" is older (index + 1).
  return {
    previous: index < posts.length - 1 ? posts[index + 1] : null,
    next: index > 0 ? posts[index - 1] : null,
  };
}
