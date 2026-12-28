import type { Metadata } from 'next';
import Link from 'next/link';
import { formatPostDate, getAllPosts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Yazılar',
  description: 'Markdown tabanlı notlar ve yazılar.',
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Yazılar</h1>

      {posts.length === 0 ? (
        <p className="mt-8 text-sm opacity-70">Henüz yayınlanmış yazı yok.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {posts.map((post) => (
            <li key={post.slug} className="border-b pb-6">
              <Link className="group block" href={`/blog/${post.slug}`}>
                <h2 className="text-xl font-semibold group-hover:underline">
                  {post.frontmatter.title}
                </h2>
                <p className="mt-2 text-sm opacity-80">{post.frontmatter.description}</p>
                <time
                  dateTime={post.frontmatter.date.toISOString()}
                  className="mt-2 block text-xs opacity-60"
                >
                  {formatPostDate(post.frontmatter.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
