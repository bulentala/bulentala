import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { formatPostDate, getAllPosts, type SearchPostItem } from '@/lib/content';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const THEME_INIT_SCRIPT = `(function(){try{var k='theme';var v=localStorage.getItem(k);var m=v==='light'||v==='dark'||v==='system'?v:'system';var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var dark=m==='dark'||(m==='system'&&d);document.documentElement.classList.toggle('dark',dark);document.documentElement.dataset.themeMode=m;}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const posts = await getAllPosts();
  const searchPosts: SearchPostItem[] = posts.map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    tags: post.frontmatter.tags ?? [],
    dateLabel: formatPostDate(post.frontmatter.date),
  }));

  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-[var(--ds-background-200)] font-sans text-[var(--ds-gray-1000)] antialiased">
        <SiteHeader siteName={SITE_NAME} posts={searchPosts} />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter latestPosts={posts} />
      </body>
    </html>
  );
}
