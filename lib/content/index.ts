import 'server-only';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { postFrontmatterSchema, type Post, type PostSummary } from '@/lib/content/schema';
import { markdownToHtml } from '@/lib/content/markdown';

const POSTS_DIR = path.resolve(process.cwd(), 'content', 'posts');
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isNotFoundError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT';
}

function parsePost(slug: string, raw: string) {
  const { data, content } = matter(raw);
  const parsed = postFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Geçersiz frontmatter (${slug}.md): ${details}`);
  }

  return { frontmatter: parsed.data, content };
}

export async function getAllPosts(): Promise<PostSummary[]> {
  'use cache';
  let entries: string[];

  try {
    entries = await readdir(POSTS_DIR);
  } catch (error) {
    if (isNotFoundError(error)) {
      return [];
    }
    throw error;
  }

  const mdFiles = entries.filter((file) => file.endsWith('.md'));
  const isProd = process.env.NODE_ENV === 'production';

  const posts = await Promise.all(
    mdFiles.map(async (file) => {
      const slug = file.slice(0, -3);
      if (!SLUG_PATTERN.test(slug)) {
        throw new Error(`Geçersiz slug dosya adı: ${file} (sadece a-z, 0-9 ve - kullan)`);
      }

      const raw = await readFile(path.join(POSTS_DIR, file), 'utf8');
      const { frontmatter } = parsePost(slug, raw);
      return { slug, frontmatter };
    }),
  );

  return posts
    .filter((post) => !(isProd && post.frontmatter.draft))
    .sort((a, b) => b.frontmatter.date.getTime() - a.frontmatter.date.getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  'use cache';
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  const filePath = path.resolve(POSTS_DIR, `${slug}.md`);
  if (!filePath.startsWith(`${POSTS_DIR}${path.sep}`)) {
    return null;
  }

  let raw: string;

  try {
    raw = await readFile(filePath, 'utf8');
  } catch (error) {
    if (isNotFoundError(error)) {
      return null;
    }
    throw error;
  }

  const { frontmatter, content } = parsePost(slug, raw);

  if (process.env.NODE_ENV === 'production' && frontmatter.draft) {
    return null;
  }

  const contentHtml = await markdownToHtml(content);
  return { slug, frontmatter, contentHtml };
}

export function formatPostDate(date: Date): string {
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
