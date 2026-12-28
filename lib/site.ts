export const SITE_NAME = 'bulentala';
export const SITE_DESCRIPTION = 'Markdown tabanlı notlar ve yazılar.';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/+$/,
  '',
);
