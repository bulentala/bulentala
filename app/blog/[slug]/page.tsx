import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatPostDate, getAllPosts, getPostBySlug } from '@/lib/content';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
  };
}

async function BlogPostContent({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mt-8">
      <header className="mb-10 border-b pb-6">
        <h1 className="text-3xl font-bold tracking-tight">{post.frontmatter.title}</h1>
        <p className="mt-3 text-base opacity-80">{post.frontmatter.description}</p>
        <time
          dateTime={post.frontmatter.date.toISOString()}
          className="mt-4 block text-sm opacity-60"
        >
          {formatPostDate(post.frontmatter.date)}
        </time>
      </header>

      <div className="markdown-body" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
    </article>
  );
}

export default function BlogPostPage({ params }: PageProps) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link className="text-sm underline underline-offset-4" href="/blog">
        ← Yazılara dön
      </Link>

      <Suspense fallback={<p className="mt-8 text-sm opacity-70">Yükleniyor...</p>}>
        <BlogPostContent params={params} />
      </Suspense>
    </main>
  );
}
