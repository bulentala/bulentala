import { SITE } from '../../lib/site';
import { getYazilar } from '../../lib/yazilar';

export const dynamic = 'force-static';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = getYazilar()
    .map((y) => {
      const url = `${SITE.url}/yazilar/${y.slug}`;
      return `<item><title>${escape(y.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${y.date.toUTCString()}</pubDate><description>${escape(y.summary)}</description></item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITE.name}</title><link>${SITE.url}</link><description>${escape(SITE.description)}</description><language>tr</language>${items}</channel></rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
