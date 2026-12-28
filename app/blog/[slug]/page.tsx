import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatPostDate, getAllPosts, getPostBySlug } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const ensureStatic = 'navigation';
// Intentional: awaiting `params` outside <Suspense> preserves real HTTP 404s on the first request for unknown slugs.
export const instant = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'tr_TR',
      siteName: SITE_NAME,
      url: canonicalUrl,
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      publishedTime: post.frontmatter.date.toISOString(),
      ...(post.frontmatter.updatedAt
        ? { modifiedTime: post.frontmatter.updatedAt.toISOString() }
        : {}),
    },
    twitter: {
      card: 'summary',
      title: post.frontmatter.title,
      description: post.frontmatter.description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link className="text-sm underline underline-offset-4" href="/blog">
        ← Yazılara dön
      </Link>

      <article className="mt-8">
        <header className="mb-10 border-b border-current/15 pb-6">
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
    </main>
  );
}
