# Antigravity Proje Kuralları (GEMINI.md)

Bu proje **Next.js 16 (App Router)**, **React 19**, **TypeScript** ve **Tailwind CSS v4** ile geliştirilmektedir. Kurallar kök dizindeki `AGENTS.md` (Next.js tarafından yönetilen bloklar) ile uyumlu çalışacak şekilde tasarlanmıştır.

## Next.js Dokümantasyon ve API Kullanımı

- Kod yazmadan önce kurulu Next.js sürümüne ait yerel dokümantasyonu incele: `node_modules/next/dist/docs/` (`llms.txt`, `index.md`, `app/`, `messages/`).
- Eğitim verisinden hatırlanan eski Next.js API'lerini doğrudan kullanma; deprecated uyarılarını dikkate al.
- Next.js tarafından yönetilen `AGENTS.md` içindeki `BEGIN:nextjs-agent-rules` / `END:nextjs-agent-rules` (ve `BEGIN:nextjs-agent-upgrade` / `END:nextjs-agent-upgrade`) bloklarını değiştirme veya silme.

## Mimari ve Klasör Yapısı

- **App Router** kullan.
- `src/app` klasörü oluşturma; mevcut kök `app/` klasörünü koru.
- **TypeScript** kullan (`strict: true`).
- Mevcut mimariyi, klasör yapısını (`app/`, `components/`, `lib/`, `content/`, `data/`) ve `next.config.ts` ayarlarını izinsiz değiştirme.
- Dosya silmeden önce gerekçesini açıkla ve onay al.

## Paket Yönetimi ve Bağımlılıklar

- Paket yöneticisi olarak yalnızca **pnpm** kullan (`pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm exec ...`). `npm` veya `yarn` lock dosyası oluşturma.
- Gereksiz bağımlılık ekleme.
- Next.js, React veya mevcut `package.json` bağımlılık sürümlerini izinsiz değiştirme.

## React ve Bileşen Stratejisi

- **Server Components** kullanımını varsayılan tercih yap.
- **Client Components** (`'use client'`) kullanımını yalnızca tarayıcı API'leri, state, event handler veya etkileşimli UI gereken yaprak bileşenlerle sınırla.

## Kalite, SEO, Erişilebilirlik ve Performans

- SEO (metadata, sitemap, RSS, semantik HTML), erişilebilirlik (ARIA, klavye navigasyonu, kontrast) ve performansı (gereksiz client JS, görsel ve font optimizasyonu) dikkate al.
- Hataları gizleme, `eslint-disable` veya `@ts-ignore` gibi geçici çözümlerle örtme.

## Doğrulama ve Runtime Kontrolü

- Her değişiklikten sonra uygun doğrulamaları yap:
  - TypeScript: `pnpm exec tsc --noEmit`
  - Lint: `pnpm lint`
  - Format kontrolü (gerektiğinde): `pnpm format:check`
  - Runtime / derleme kontrolü: Çalışan dev sunucusunu (`http://localhost:3000`, `/_next/mcp` veya `next-devtools` MCP) kullan; ikinci bir dev sunucusu başlatma.
- `next-dev-loop` akışı ile derleme hatalarını, ilgili route'ları, tarayıcı görünümünü ve konsol hatalarını doğrula.

## Güvenlik ve Gizlilik

- API anahtarlarını, token'ları veya gizli bilgileri dosyalara yazma.
- Kullanıcı onayı olmadan otomatik telemetry, agent feedback (`experimental.agentFeedback`), Cache Components veya Partial Prefetching özelliklerini etkinleştirme.
