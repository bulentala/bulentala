import type { MetadataRoute } from 'next';
import { SITE } from '../lib/site';
import { getYazilar } from '../lib/yazilar';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url },
    ...getYazilar().map((y) => ({ url: `${SITE.url}/yazilar/${y.slug}`, lastModified: y.date })),
  ];
}
