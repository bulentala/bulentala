import { z } from 'zod';

export const postFrontmatterSchema = z.object({
  title: z.string().min(1, 'Başlık zorunlu').max(120),
  description: z.string().min(1, 'Açıklama zorunlu').max(240),
  date: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  tags: z.array(z.string().min(1)).default([]),
  draft: z.boolean().default(false),
});

export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>;

export type PostSummary = {
  slug: string;
  frontmatter: PostFrontmatter;
};

export type Post = PostSummary & {
  contentHtml: string;
};
