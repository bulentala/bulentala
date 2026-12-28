# bulentala

Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript ve Tailwind CSS v4 ile geliştirilmiş saf Markdown tabanlı blog uygulaması.

## Teknoloji Yığını

- **Framework:** Next.js 16.5.3 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI & Stil:** React 19.3.1, Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`)
- **İçerik Hattı:** `gray-matter`, `zod`, `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize`, `rehype-autolink-headings`, `rehype-pretty-code`, `shiki`
- **Kalite Araçları:** TypeScript 5, ESLint 9 (`eslint-config-next`, `eslint-config-prettier/flat`), Prettier 3 (`prettier-plugin-tailwindcss`)

## Komutlar

Paket yöneticisi olarak yalnızca **pnpm** kullanılır:

```bash
pnpm dev           # Geliştirme sunucusu
pnpm build         # Üretim derlemesi
pnpm start         # Üretim sunucusu
pnpm typecheck     # tsc --noEmit
pnpm lint          # eslint .
pnpm format        # prettier --write .
pnpm format:check  # prettier --check .
pnpm test          # Birim testler (node:test)
pnpm check         # typecheck + lint + format:check
```

## İçerik Ekleme (`content/posts/`)

Her yazı `content/posts/<slug>.md` yolunda bulunur. Dosya adı `/^[a-z0-9]+(?:-[a-z0-9]+)*$/` desenine uymalıdır (`README.md` varsa otomatik yok sayılır).

Zorunlu ve isteğe bağlı frontmatter alanları (`lib/content/schema.ts`):

```yaml
---
title: Yazı Başlığı
description: Kısa açıklama (en fazla 240 karakter)
date: 2026-12-28 # YYYY-MM-DD veya ISO datetime
updatedAt: 2026-12-29 # isteğe bağlı
tags:
  - nextjs
draft: false # üretimde gizlemek için true
---
```

- JavaScript frontmatter (`---js`) güvenlik nedeniyle kapalıdır.
- Tarihler UTC deterministik olarak biçimlendirilir (`formatPostDate`).
- Zamanlanmış yayın için `draft: true` kullanın.
- `content/posts/*.md` içindeki ham HTML bloklarını güvenli biçimde işlemek için yerelde `pnpm add rehype-raw` kurup `lib/content/markdown.ts` içindeki ilgili yorum satırını etkinleştirebilirsiniz.

## Ortam Değişkenleri

Üretim ortamında canonical URL, Open Graph, `sitemap.xml` ve `robots.txt` için aşağıdaki değişkeni tanımlayın:

```bash
NEXT_PUBLIC_SITE_URL=https://alan-adiniz.com
```

Tanımlanmazsa `lib/site.ts` varsayılan olarak `http://localhost:3000` kullanır.
