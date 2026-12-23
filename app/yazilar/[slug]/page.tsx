import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProseStyles from '../../../components/ProseStyles';
import { markdownToHtml } from '../../../lib/markdown';
import { SITE } from '../../../lib/site';
import { formatDate, getYazi, getYazilar } from '../../../lib/yazilar';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['400', '500'],
});

type Props = { params: Promise<{ slug: string }> };

// Listede olmayan (taslak dahil) her adres 404 döner.
export const dynamicParams = false;

export function generateStaticParams() {
  return getYazilar().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const yazi = getYazi((await params).slug);
  if (!yazi) return {};

  const url = `${SITE.url}/yazilar/${yazi.slug}`;
  const description = yazi.summary || yazi.text.slice(0, 160);
  return {
    title: `${yazi.title} · ${SITE.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: yazi.title,
      description,
      publishedTime: yazi.date.toISOString(),
      siteName: SITE.name,
      locale: 'tr_TR',
    },
  };
}

export default async function YaziPage({ params }: Props) {
  const yazi = getYazi((await params).slug);
  if (!yazi) notFound();

  return (
    <div className={`${inter.className} min-h-screen bg-[#fbfbfa] text-[#111] antialiased`}>
      <ProseStyles />
      <div className="mx-auto max-w-[720px] px-6 sm:px-10">
        <Header />

        <article className="mx-auto max-w-[68ch] pt-16 pb-24">
          <p className="text-[13px] text-[#6e6e73]">
            <Link href="/" className="text-[#0969da]">
              ← Yazılar
            </Link>{' '}
            · {yazi.tag} ·{' '}
            <time dateTime={yazi.date.toISOString().slice(0, 10)}>{formatDate(yazi.date)}</time>
          </p>
          <h1 className="mt-4 mb-10 text-[2.25rem] leading-[1.15] font-medium tracking-[-0.03em]">
            {yazi.title}
          </h1>
          <div
            className="prose-fn"
            dangerouslySetInnerHTML={{ __html: await markdownToHtml(yazi.body) }}
          />
        </article>

        <Footer />
      </div>
    </div>
  );
}
