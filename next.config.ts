import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'] },
    },
  },
  outputFileTracingIncludes: {
    '/': ['./content/**/*.md'],
  },
};

export default nextConfig;
