import { Inter } from 'next/font/google';
import Link from 'next/link';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['400', '500'],
});

const articles = [
  {
    slug: 'likya-uygarligina-giris',
    title: 'Likya Uygarlığına Kısa Bir Giriş',
    tag: 'Arkeoloji',
    date: 'Aralık 2026',
    iso: '2026-12',
  },
  {
    slug: 'fethiyenin-antik-adi-telmessos',
    title: "Fethiye'nin Antik Adı: Telmessos",
    tag: 'Yerel tarih',
    date: 'Kasım 2026',
    iso: '2026-11',
  },
  {
    slug: 'likya-yolunun-hikayesi',
    title: "Likya Yolu'nun Hikâyesi",
    tag: 'Coğrafya',
    date: 'Ekim 2026',
    iso: '2026-10',
  },
  {
    slug: 'kayakoyun-tarihsel-mirasi',
    title: "Kayaköy'ün Tarihsel Mirası",
    tag: 'Yerel tarih',
    date: 'Eylül 2026',
    iso: '2026-09',
  },
  {
    slug: 'antik-lykiada-gundelik-yasam',
    title: "Antik Likya'da Gündelik Yaşam",
    tag: 'Kültür',
    date: 'Ağustos 2026',
    iso: '2026-08',
  },
  {
    slug: 'likya-mezar-mimarisi',
    title: "Likya'nın Kaya Mezarları ve Mezar Mimarisi",
    tag: 'Mimari',
    date: 'Temmuz 2026',
    iso: '2026-07',
  },
  {
    slug: 'oludeniz-ve-cevresinin-cografyasi',
    title: 'Ölüdeniz ve Çevresinin Coğrafyası',
    tag: 'Coğrafya',
    date: 'Haziran 2026',
    iso: '2026-06',
  },
  {
    slug: 'antik-patara-liman-kenti',
    title: 'Patara: Bir Liman Kentinin İzinde',
    tag: 'Antik kentler',
    date: 'Mayıs 2026',
    iso: '2026-05',
  },
  {
    slug: 'likya-birligi',
    title: 'Likya Birliği ve Antik Demokrasi',
    tag: 'Tarih',
    date: 'Nisan 2026',
    iso: '2026-04',
  },
  {
    slug: 'fethiye-korfezinin-tarihi',
    title: "Fethiye Körfezi'nin Tarihsel Önemi",
    tag: 'Yerel tarih',
    date: 'Mart 2026',
    iso: '2026-03',
  },
  {
    slug: 'antik-lykia-yazitlari',
    title: 'Likya Yazıtları Bize Ne Anlatıyor?',
    tag: 'Yazıtlar',
    date: 'Şubat 2026',
    iso: '2026-02',
  },
  {
    slug: 'letoon-kutsal-alani',
    title: 'Letoon: Antik Dünyanın Kutsal Alanı',
    tag: 'Arkeoloji',
    date: 'Ocak 2026',
    iso: '2026-01',
  },
  {
    slug: 'likya-dilinin-izinde',
    title: 'Likya Dilinin İzinde',
    tag: 'Dil ve yazı',
    date: 'Aralık 2025',
    iso: '2025-12',
  },
  {
    slug: 'antik-lykia-ticaret-yollari',
    title: "Antik Likya'nın Ticaret Yolları",
    tag: 'Ticaret',
    date: 'Kasım 2025',
    iso: '2025-11',
  },
  {
    slug: 'tlos-antik-kenti',
    title: 'Tlos: Dağların Arasındaki Antik Kent',
    tag: 'Antik kentler',
    date: 'Ekim 2025',
    iso: '2025-10',
  },
  {
    slug: 'likya-mitolojisi',
    title: 'Likya Mitolojisi ve Efsaneleri',
    tag: 'Mitoloji',
    date: 'Eylül 2025',
    iso: '2025-09',
  },
  {
    slug: 'antik-lykia-yollar',
    title: "Antik Likya'da Yolculuk ve Ulaşım",
    tag: 'Arkeoloji',
    date: 'Ağustos 2025',
    iso: '2025-08',
  },
  {
    slug: 'fethiye-doganin-ve-tarihin-bulusmasi',
    title: 'Fethiye: Doğanın ve Tarihin Buluşması',
    tag: 'Fethiye',
    date: 'Temmuz 2025',
    iso: '2025-07',
  },
  {
    slug: 'antik-lykia-nekropolleri',
    title: 'Likya Nekropolleri Üzerine Notlar',
    tag: 'Arkeoloji',
    date: 'Haziran 2025',
    iso: '2025-06',
  },
  {
    slug: 'likya-arastirmalarinda-kaynaklar',
    title: 'Likya Araştırmaları İçin Kaynak Rehberi',
    tag: 'Araştırma',
    date: 'Mayıs 2025',
    iso: '2025-05',
  },
];

const grouped = articles.reduce<Record<string, typeof articles>>((acc, a) => {
  const y = a.iso.slice(0, 4);
  (acc[y] ??= []).push(a);
  return acc;
}, {});

const years = Object.keys(grouped).sort().reverse();

export default function Page() {
  return (
    <>
      <style>{`
        :root {
          --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
          --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* h1 — first-time entrance, rare occasion, allowed to breathe */
        .h1-enter {
          opacity: 0;
          transform: translateY(8px);
          animation: h1Enter 500ms var(--ease-out) forwards;
        }
        @keyframes h1Enter {
          to { opacity: 1; transform: translateY(0); }
        }

        /* Nav — color transition, hover gated */
        .nav-link {
          transition: color 150ms var(--ease-default);
        }

        /* Row date — color transition, hover gated */
        .article-link .row-date {
          transition: color 140ms var(--ease-default);
        }

        /* Row arrow — slide + fade, strong ease-out */
        .article-link .row-arrow {
          opacity: 0;
          transform: translateX(-4px);
          transition: transform 140ms var(--ease-out), opacity 140ms var(--ease-out);
        }

        /* Row press feedback */
        .article-link {
          transition: transform 160ms var(--ease-out);
        }
        .article-link:active {
          transform: scale(0.995);
        }

        @media (hover: hover) and (pointer: fine) {
          .nav-link:hover { color: #111; }
          .article-link:hover .row-date { color: #111; }
          .article-link:hover .row-arrow {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .h1-enter {
            animation: h1Fade 250ms ease forwards;
            transform: none;
          }
          @keyframes h1Fade {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .article-link .row-arrow {
            transform: none;
            transition: opacity 140ms ease;
          }
          .article-link:hover .row-arrow { transform: none; }
          .article-link { transition: none; }
          .article-link:active { transform: none; }
        }
      `}</style>

      <div
        className={`${inter.className} min-h-screen bg-[#fbfbfa] text-[#111] antialiased`}
        style={{
          backgroundImage:
            'radial-gradient(ellipse 100% 40% at 50% 0%, rgba(255,255,255,0.75), transparent 70%)',
        }}
      >
        <div className="mx-auto max-w-[720px] px-6 sm:px-10">
          <header className="flex h-[72px] items-center justify-between">
            <Link
              href="/"
              className="text-[17px] font-medium tracking-[-0.03em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0969da]"
            >
              fieldnotes<span className="text-[#0969da]">.</span>
            </Link>

            <nav aria-label="Ana navigasyon" className="flex items-center gap-7">
              <Link
                href="/articles"
                className="nav-link text-[14px] text-[#6e6e73] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0969da]"
              >
                Yazılar
              </Link>
              <Link
                href="/about"
                className="nav-link text-[14px] text-[#6e6e73] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0969da]"
              >
                Hakkında
              </Link>
            </nav>
          </header>

          <section className="pt-20 pb-24">
            <h1 className="h1-enter text-[clamp(4rem,11vw,6.5rem)] leading-[0.88] font-medium tracking-[-0.05em]">
              Yazılar
              <span className="text-[#0969da]" style={{ fontSize: '0.4em' }}>
                .
              </span>
            </h1>

            <p className="mt-10 max-w-[420px] text-[15px] leading-[1.6] text-[#6e6e73]">
              Likya üzerine saha notları. Arkeoloji, coğrafya ve yerel tarih üzerine bağımsız
              okumalar.
            </p>
          </section>

          {years.map((year) => (
            <section key={year} className="mb-12">
              <div className="flex items-center gap-4 pb-3">
                <h2 className="text-[13px] font-normal text-[#6e6e73] tabular-nums">{year}</h2>
                <span className="h-px flex-1 bg-black/[0.06]" />
              </div>

              <ol>
                {grouped[year].map((article) => (
                  <li key={article.slug} className="border-b border-black/[0.06] last:border-b-0">
                    <Link
                      href={`/articles/${article.slug}`}
                      className="article-link flex flex-col gap-1.5 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0969da] sm:flex-row sm:items-start sm:gap-6"
                    >
                      <time
                        dateTime={article.iso}
                        className="row-date text-[13px] text-[#6e6e73] tabular-nums sm:w-[112px] sm:shrink-0 sm:pt-[3px] sm:text-right"
                      >
                        {article.date}
                      </time>

                      <div className="sm:flex-1 sm:border-l sm:border-black/[0.06] sm:pl-6">
                        <h3 className="text-[15.5px] leading-[1.45] font-normal tracking-[-0.005em] text-[#111]">
                          {article.title}
                        </h3>
                        <p className="mt-1 text-[13px] text-[#6e6e73]">{article.tag}</p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="row-arrow hidden shrink-0 text-[15px] text-[#0969da] sm:mt-[3px] sm:block"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <footer className="flex items-center justify-between border-t border-black/[0.06] py-8 text-[13px] text-[#6e6e73]">
            <span>© 2026 fieldnotes</span>
            <span>Likya notları</span>
          </footer>
        </div>
      </div>
    </>
  );
}
