import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';
import matter from 'gray-matter';
import { z } from 'zod';
import { markdownToText } from './markdown';

const DIR = path.join(process.cwd(), 'content', 'yazilar');

const schema = z.strictObject({
  title: z.string().min(1),
  date: z.date(),
  tag: z.string().min(1),
  summary: z.string().default(''),
  draft: z.boolean().default(false),
});

export type Yazi = z.infer<typeof schema> & {
  slug: string;
  body: string;
  text: string;
};

function read(file: string): Yazi {
  const slug = file.replace(/\.md$/, '');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${file}: dosya adında yalnızca a-z, 0-9 ve tire kullanın`);
  }

  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'));
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`${file}: ${z.prettifyError(parsed.error)}`);
  }

  return { ...parsed.data, slug, body: content, text: markdownToText(content) };
}

/**
 * Yayındaki yazılar, yeniden eskiye.
 * Taslaklar yalnızca burada elenir: site içeriği sadece bu fonksiyondan okur.
 */
export const getYazilar = cache((): Yazi[] =>
  fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map(read)
    .filter((y) => !y.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
);

export function getYazi(slug: string) {
  return getYazilar().find((y) => y.slug === slug);
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('tr-TR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
