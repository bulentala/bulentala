import Link from 'next/link';
import { formatPostDate, getAllPosts } from '@/lib/content';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export default async function HomePage() {
  const latestPosts = (await getAllPosts()).slice(0, 5);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <header className="border-b border-current/15 pb-8">
        <h1 className="text-3xl font-bold tracking-tight">{SITE_NAME}</h1>
        <p className="mt-3 text-base opacity-80">{SITE_DESCRIPTION}</p>
        <div className="mt-5">
          <Link
            href="/blog"
            className="text-sm font-medium underline underline-offset-4 hover:opacity-80"
          >
            Tüm yazılar →
          </Link>
        </div>
      </header>

      <section aria-labelledby="latest-posts-heading" className="mt-10">
        <h2 id="latest-posts-heading" className="text-lg font-semibold tracking-tight">
          Son Yazılar
        </h2>

        {latestPosts.length === 0 ? (
          <p className="mt-6 text-sm opacity-70">Henüz yayınlanmış yazı yok.</p>
        ) : (
          <ul className="mt-6 space-y-6">
            {latestPosts.map((post) => (
              <li key={post.slug} className="border-b border-current/10 pb-6 last:border-b-0">
                <Link className="group block" href={`/blog/${post.slug}`}>
                  <h3 className="text-lg font-semibold group-hover:underline">
                    {post.frontmatter.title}
                  </h3>
                  <p className="mt-1.5 text-sm opacity-80">{post.frontmatter.description}</p>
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
      </section>
    </main>
  );
}
