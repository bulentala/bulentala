const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE = {
  name: 'fieldnotes',
  description:
    'Likya üzerine saha notları. Arkeoloji, coğrafya ve yerel tarih üzerine bağımsız okumalar.',
  url: process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:3000'),
};
