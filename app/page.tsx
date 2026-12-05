// app/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Tasarım token'ları                                                  */
/* ------------------------------------------------------------------ */
const LINE = "border-[#dadde2] dark:border-[#2a2f38]";
const NODE_CLS =
  "absolute z-[99] hidden size-1.5 rotate-45 border border-[#dadde2] bg-white lg:block dark:border-[#2a2f38] dark:bg-[#0b0e13]";
const GUTTER = "w-4 shrink-0 sm:w-6 md:w-12";

const fontBody: CSSProperties = { fontFamily: "'iA Writer Quattro','Lilex',ui-monospace,monospace" };
const fontSerif: CSSProperties = { fontFamily: "'IBM Plex Serif',Georgia,serif" };
const fontMono: CSSProperties = { fontFamily: "'Lilex',ui-monospace,monospace" };

const GRID_BG =
  "[background-image:linear-gradient(#e6eaf1_1px,transparent_1px),linear-gradient(90deg,#e6eaf1_1px,transparent_1px)] [background-size:10px_10px] dark:[background-image:linear-gradient(#171c25_1px,transparent_1px),linear-gradient(90deg,#171c25_1px,transparent_1px)]";
const HATCH_BG = "[background-image:repeating-linear-gradient(135deg,transparent_0_2px,rgba(120,128,140,0.16)_2px_3px)]";
const NOISE =
  "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22180%22 height=%22180%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/></filter><rect width=%22180%22 height=%22180%22 filter=%22url(%23n)%22/></svg>')]";

/* ------------------------------------------------------------------ */
/* İçerik verisi (Obsidian / gray-matter frontmatter uyumlu)           */
/* ------------------------------------------------------------------ */
type Category =
  | "Antik Kentler"
  | "Tunç Çağı & Lukka"
  | "Antik Kaynaklar"
  | "Dil & Epigrafi"
  | "Saha & Rota Notları";

type DotColor = "green" | "blue" | "purple" | "orange" | "teal" | "amber";

const DOT: Record<DotColor, string> = {
  green:  "border-green-600/60 bg-green-500/25",
  blue:   "border-blue-600/60 bg-blue-500/25",
  purple: "border-purple-600/60 bg-purple-500/25",
  orange: "border-orange-600/60 bg-orange-500/25",
  teal:   "border-teal-600/60 bg-teal-500/25",
  amber:  "border-amber-600/60 bg-amber-500/25",
};

export type Post = {
  slug: string;
  title: string;
  excerpt?: string;
  date: string;
  category: Category;
  featured?: boolean;
  sourceLayer: string;
  readingTime: string;
  color: DotColor;
};

const POSTS: Post[] = [
  {
    slug: "strabon-geographika-ksanthos-vadisi",
    title: "Strabon’un Geographika’sında Ksanthos Vadisi ve Likya Birliği",
    excerpt: "Geographika XIV. Kitap ve Artemidoros aktarımları üzerinden Ksanthos, Patara, Pinara ve Tlos yerleşimlerinin tarihsel topoğrafyası.",
    date: "05 Ara 2026",
    category: "Antik Kentler",
    featured: true,
    sourceLayer: "Strabon · XIV.3",
    readingTime: "14 dk",
    color: "blue",
  },
  {
    slug: "gec-tunc-cagi-hitit-misir-kayitlarinda-lukka",
    title: "Geç Tunç Çağı Hitit ve Mısır Kayıtlarında Lukka Ülkesi",
    excerpt: "Amarna Mektubu EA 38, Tawagalawa Mektubu ve IV. Tuthaliya’nın Yalburt Yazıtı ışığında MÖ 14.–12. yüzyıl Lukka toplulukları.",
    date: "28 Kas 2026",
    category: "Tunç Çağı & Lukka",
    featured: true,
    sourceLayer: "Hitit & Amarna",
    readingTime: "18 dk",
    color: "amber",
  },
  {
    slug: "luviceden-likceye-epigrafik-sureklilik",
    title: "Luviceden Likçeye: Epigrafik Süreklilik ve Yer Adları",
    excerpt: "Anadolu hiyeroglifi ve çivi yazılı Luvice metinlerden Ksanthos Stelindeki Likçe (Trm̃mili) yazıtlara fonolojik ve morfolojik izler.",
    date: "19 Kas 2026",
    category: "Dil & Epigrafi",
    featured: true,
    sourceLayer: "Epigrafi · TL 44",
    readingTime: "16 dk",
    color: "purple",
  },
  {
    slug: "patara-limani-ve-likya-birligi-meclisi",
    title: "Patara: Likya Birliği’nin Başkenti ve Antik Liman Topoğrafyası",
    date: "11 Kas 2026",
    category: "Antik Kentler",
    sourceLayer: "Strabon & Arkeoloji",
    readingTime: "12 dk",
    color: "blue",
  },
  {
    slug: "telmessos-kaya-mezarlari-ve-sinir-konumu",
    title: "Karia ile Likya Sınırında Telmessos ve Amintas Kaya Mezarları",
    date: "02 Kas 2026",
    category: "Antik Kentler",
    sourceLayer: "Saha & Epigrafi",
    readingTime: "10 dk",
    color: "blue",
  },
  {
    slug: "yalburt-ve-emirgazi-yazitlarinda-lukka-seferleri",
    title: "IV. Tuthaliya’nın Yalburt Havuzu Yazıtında Lukka Coğrafyası",
    date: "24 Eki 2026",
    category: "Tunç Çağı & Lukka",
    sourceLayer: "Hiyeroglif Luvice",
    readingTime: "15 dk",
    color: "amber",
  },
  {
    slug: "homeros-ilyada-sarpedon-ve-glaukos",
    title: "İlyada’da Likyalılar: Sarpedon, Glaukos ve Ksanthos Nehri",
    date: "15 Eki 2026",
    category: "Antik Kaynaklar",
    sourceLayer: "Homeros · Il. VI",
    readingTime: "11 dk",
    color: "green",
  },
  {
    slug: "amarna-mektubu-ea-38-alasiya-lukka",
    title: "Amarna Mektubu EA 38: Alaşiya Kralının Lukka Şikâyeti",
    date: "04 Eki 2026",
    category: "Tunç Çağı & Lukka",
    sourceLayer: "Akadca · EA 38",
    readingTime: "9 dk",
    color: "amber",
  },
  {
    slug: "kayakoy-karmylassos-ve-afkule-hatti",
    title: "Karmylassos’tan Kayaköy’e: Fethiye Yarımadası Yerleşim Sürekliliği",
    date: "22 Eyl 2026",
    category: "Saha & Rota Notları",
    sourceLayer: "Saha Gözlemi",
    readingTime: "13 dk",
    color: "teal",
  },
  {
    slug: "ksanthos-steli-trilingue-cozumleme-notlari",
    title: "Ksanthos Dikilitaşı (Trilingue) ve Likçe-Yunanca İki Dillilik",
    date: "10 Eyl 2026",
    category: "Dil & Epigrafi",
    sourceLayer: "TAM I · TL 44",
    readingTime: "17 dk",
    color: "purple",
  },
  {
    slug: "letoon-kutsal-alani-ve-trilingue-yaziti",
    title: "Letoon Kutsal Alanı: Likçe, Yunanca ve Aramice Üç Dilli Yazıt",
    date: "29 Ağu 2026",
    category: "Dil & Epigrafi",
    sourceLayer: "Epigrafi · N 320",
    readingTime: "14 dk",
    color: "purple",
  },
  {
    slug: "tawagalawa-mektubu-ve-millawanda-hatti",
    title: "III. Hattuşili’nin Tawagalawa Mektubunda Lukka Mültecileri",
    date: "16 Ağu 2026",
    category: "Tunç Çağı & Lukka",
    sourceLayer: "CTH 181",
    readingTime: "15 dk",
    color: "amber",
  },
  {
    slug: "pinara-ve-tlos-akropol-savunma-hatti",
    title: "Kragos Eteklerinde Pinara ve Tlos’un Savunma Mimarisi",
    date: "03 Ağu 2026",
    category: "Antik Kentler",
    sourceLayer: "George E. Bean",
    readingTime: "11 dk",
    color: "blue",
  },
  {
    slug: "likya-yolu-uzumlu-iskelesi-aperlai-rotasi",
    title: "Üzümlü İskelesi – Aperlai Hattında Antik Kıyı Yerleşimleri",
    date: "19 Tem 2026",
    category: "Saha & Rota Notları",
    sourceLayer: "Rota & Topoğrafya",
    readingTime: "8 dk",
    color: "teal",
  },
];

const CATEGORIES = [
  "Tümü",
  "Öne Çıkanlar",
  "Antik Kentler",
  "Tunç Çağı & Lukka",
  "Antik Kaynaklar",
  "Dil & Epigrafi",
  "Saha & Rota Notları",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

const FOOTER_COLS: { title: string; links: [string, string, boolean][] }[] = [
  {
    title: "Araştırma Alanları",
    links: [
      ["Tüm Yazılar", "/yazilar", false],
      ["Antik Kentler", "/kentler", false],
      ["Tunç Çağı & Lukka", "/lukka", false],
      ["Antik Kaynaklar", "/antik-kaynaklar", false],
      ["Dil & Epigrafi", "/epigrafi", false],
      ["Saha & Rota Notları", "/saha-notlari", false],
    ],
  },
  {
    title: "Dizin & Kaynaklar",
    links: [
      ["Bibliyografya (APA)", "/kaynakca", false],
      ["Kavram Sözlüğü", "/kavramlar", false],
      ["Kronoloji Çizelgesi", "/kronoloji", false],
      ["Strabon Dizini", "/strabon", false],
      ["Hitit & Mısır Metinleri", "/tunc-cagi-metinleri", false],
    ],
  },
  {
    title: "Arşiv & Yapı",
    links: [
      ["Hakkında", "/hakkinda", false],
      ["Metodoloji", "/metodoloji", false],
      ["Obsidian → Web Akışı", "/mimari", false],
      ["RSS Akışı", "/rss.xml", true],
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Yardımcı bileşenler                                                 */
/* ------------------------------------------------------------------ */
function Section({ children, hero = false }: { children: ReactNode; hero?: boolean }) {
  return (
    <section className={`relative flex min-w-0 ${hero ? GRID_BG : ""}`}>
      <span className={`${GUTTER} border-r lg:border-r-0 ${LINE}`} />
      <span className={`hidden flex-1 border-x lg:block ${LINE}`} />
      <div className="relative min-w-0 max-w-[1121px] flex-[1_1_1121px]">{children}</div>
      <span className={`hidden flex-1 border-x lg:block ${LINE}`} />
      <span className={`${GUTTER} border-l lg:border-l-0 ${LINE}`} />
    </section>
  );
}

function Divider() {
  const nodes = (
    <>
      <i className={`${NODE_CLS} -top-[3.5px] -right-[3.5px]`} />
      <i className={`${NODE_CLS} -bottom-[3.5px] -right-[3.5px]`} />
    </>
  );
  const nodesL = (
    <>
      <i className={`${NODE_CLS} -top-[3.5px] -left-[3.5px]`} />
      <i className={`${NODE_CLS} -bottom-[3.5px] -left-[3.5px]`} />
    </>
  );
  return (
    <div className={`relative flex h-3.5 w-full border-y ${LINE} ${HATCH_BG}`}>
      <span className={`relative ${GUTTER}`}>{nodes}</span>
      <span className="relative hidden flex-1 lg:block">{nodes}</span>
      <div className="relative max-w-[1121px] flex-[1_1_1121px]" />
      <span className="relative hidden flex-1 lg:block">{nodesL}</span>
      <span className={`relative ${GUTTER}`}>{nodesL}</span>
    </div>
  );
}

function Kbd({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      style={fontMono}
      className={`flex h-5 items-center rounded-[2px] border border-[#78808c]/25 bg-white/50 px-1 text-[0.6875rem] leading-none text-[#4b4e56] dark:border-white/10 dark:bg-white/5 dark:text-[#dfe2e8] ${className}`}
    >
      {children}
    </kbd>
  );
}

function Chip({ kind, children }: { kind: "green" | "blue" | "neutral"; children: ReactNode }) {
  const cls =
    kind === "green"
      ? "border-[#b1f0c8] bg-[#edf4ee] text-[#185c35] dark:border-green-400/15 dark:bg-green-800/5 dark:text-green-200"
      : kind === "blue"
        ? "border-[#7e9ae6] bg-[#1348dc]/5 text-[#1348dc] dark:border-blue-400/15 dark:bg-blue-800/5 dark:text-blue-200"
        : "border-[#dadde2] bg-white/60 text-[#4b4e56] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#9aa0ab]";
  return (
    <div
      style={fontMono}
      className={`flex h-[18px] w-fit shrink-0 items-center rounded-[2px] border px-1.5 pt-px text-[0.625rem] leading-6 ${cls}`}
    >
      {children}
    </div>
  );
}

const navItem =
  "group flex h-8 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border border-transparent px-2.5 text-sm tracking-tight text-black hover:bg-white/60 dark:text-[#f0f1f4] dark:hover:bg-white/5";

const footLink = "w-fit text-left underline decoration-white/20 underline-offset-2 hover:decoration-white";

/* ------------------------------------------------------------------ */
/* Sayfa                                                               */
/* ------------------------------------------------------------------ */
export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("Tümü");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const featured = useMemo(() => POSTS.filter((p) => p.featured).slice(0, 3), []);

  const filteredPosts = useMemo(() => {
    return POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "Tümü"
          ? true
          : selectedCategory === "Öne Çıkanlar"
            ? Boolean(post.featured)
            : post.category === selectedCategory;

      const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
      if (!q) return matchesCategory;

      const haystack = `${post.title} ${post.excerpt ?? ""} ${post.category} ${post.sourceLayer}`.toLocaleLowerCase("tr-TR");
      return matchesCategory && haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/ia-writer-quattro@5.3.0/400.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/ia-writer-quattro@5.3.0/700.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/lilex@5.3.0/400.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-serif@5.3.0/400.css" />

      <div
        lang="tr"
        style={fontBody}
        className="relative grid min-h-screen w-full grid-rows-[auto_1fr_auto] overflow-x-clip bg-[#f4f4f2] text-base text-[#393d45] antialiased dark:bg-[#111318] dark:text-[#c9ccd3]"
      >
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.012] ${NOISE}`} />

        {/* =============================== HEADER =============================== */}
        <header className={`sticky top-0 z-[100] flex h-[57px] min-w-0 shrink-0 border-b bg-[#f4f4f2]/95 backdrop-blur-xs dark:bg-[#111318]/95 ${LINE}`}>
          <span className={`${GUTTER} border-r lg:border-r-0 ${LINE}`} />
          <span className={`hidden flex-1 border-x lg:block ${LINE}`} />
          <nav className="relative z-[2] flex max-w-[1121px] min-w-0 flex-[1_1_1121px] items-center justify-between gap-4 px-3">
            {/* Sol: marka + araştırma bölümleri */}
            <div className="flex min-w-0 flex-none items-center gap-3">
              <a href="/" aria-label="Likya Araştırmaları Ana Sayfa" className="flex items-center gap-2 rounded">
                <span
                  className="grid size-5 place-items-center rounded-[3px] bg-[#1348dc] text-[12px] font-medium text-white"
                  style={fontSerif}
                >
                  Λ
                </span>
                <span
                  className="text-[1.0625rem] font-medium leading-none tracking-tight text-black dark:text-white"
                  style={fontSerif}
                >
                  Likya Notları
                </span>
              </a>
              <ul className="hidden list-none items-center gap-0.5 lg:flex">
                <li>
                  <a className={navItem} href="/kentler">
                    Antik Kentler
                  </a>
                </li>
                <li>
                  <a className={navItem} href="/kaynakca">
                    Kaynakça
                  </a>
                </li>
                <li>
                  <a className={navItem} href="/kavramlar">
                    Kavramlar
                  </a>
                </li>
                <li>
                  <a className={navItem} href="/hakkinda">
                    Hakkında
                  </a>
                </li>
              </ul>
            </div>

            {/* Sağ: hızlı arama + yazar etiketi */}
            <div className="ml-auto flex items-center gap-2">
              <label className="flex h-8 items-center gap-1.5 rounded-sm border border-[#dadde2] bg-white/60 px-2 text-sm text-[#636975] focus-within:border-[#1348dc] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#8b919c]">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="7" cy="7" r="4.5" />
                  <path d="m10.5 10.5 3 3" strokeLinecap="round" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Yazı veya kaynak ara..."
                  aria-label="Yazı veya kaynak ara"
                  className="w-32 bg-transparent text-xs text-[#23262b] placeholder:text-[#636975] focus:outline-none sm:w-44 dark:text-[#f0f1f4]"
                />
                <span className="hidden items-center gap-0.5 sm:flex">
                  <Kbd>⌘</Kbd>
                  <Kbd>K</Kbd>
                </span>
              </label>

              <a
                href="/kaynakca"
                style={fontMono}
                className="hidden h-8 items-center gap-1.5 whitespace-nowrap rounded-sm bg-[#1348dc] px-2.5 text-xs tracking-tight text-white shadow-[hsl(219,93%,30%)_0_-2px_0_0_inset] hover:bg-[hsl(219,93%,35%)] hover:shadow-none sm:flex"
              >
                Kaynak Dizini
              </a>
            </div>
          </nav>
          <span className={`hidden flex-1 border-x lg:block ${LINE}`} />
          <span className={`${GUTTER} border-l lg:border-l-0 ${LINE}`} />
        </header>

        {/* ================================ MAIN ================================ */}
        <main className="relative z-[1] min-h-0">
          {/* Hero */}
          <Section hero>
            <div className="relative isolate size-full overflow-clip px-4 pb-10 pt-10 lg:pb-14 lg:pt-12">
              <hgroup className="mx-auto flex w-full max-w-2xl flex-col items-center gap-2">
                <span
                  style={fontMono}
                  className="text-[0.6875rem] uppercase tracking-[0.08em] text-[#5f6571] dark:text-[#8b919c]"
                >
                  Tarihsel Coğrafya · Epigrafi · Filoloji Arşivi
                </span>
                <h1
                  style={fontSerif}
                  className="text-balance text-center text-[1.875rem] leading-[1.2] font-normal text-[#1348dc] dark:text-blue-300"
                >
                  Likya Araştırmaları
                </h1>
                <p className="text-balance text-center text-sm leading-6 tracking-tight text-[#4b4e56] sm:text-base dark:text-[#a4aab5]">
                  Geç Tunç Çağı Lukka kayıtlarından Klasik ve Hellenistik dönem kentlerine uzanan birincil kaynak odaklı çalışma notları.
                </p>
              </hgroup>
            </div>
          </Section>

          <Divider />

          {/* Öne çıkan 3 çalışma */}
          <Section>
            <div className="grid w-full grid-cols-1 gap-4 px-4 py-4 lg:grid-cols-3 lg:px-8 lg:py-8">
              {featured.map((p, i) => (
                <a
                  key={p.slug}
                  href={`/yazilar/${p.slug}`}
                  className="group flex w-full cursor-pointer flex-col overflow-clip rounded-sm border border-[#d7dade] bg-white/50 shadow-[hsl(218,13%,50%,0.05)_0_-2px_0_0_inset] transition hover:border-blue-300 hover:bg-white/70 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-blue-300/50"
                >
                  <div className="relative flex w-full shrink-0 items-center justify-center overflow-clip bg-white/60 p-2 dark:bg-white/[0.03]">
                    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[2px] border border-black/10 bg-[#17191d] shadow-lg dark:border-white/10">
                      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(#ffffff14_1px,transparent_1px),linear-gradient(90deg,#ffffff14_1px,transparent_1px)] [background-size:24px_24px]" />
                      <span
                        className={`absolute left-4 top-4 size-3.5 ${["bg-[#e5a82c]", "bg-[#1348dc]", "bg-[#e3563b]"][i]}`}
                      />
                      <span
                        style={fontMono}
                        className="absolute right-4 top-4 text-[0.625rem] uppercase tracking-wider text-white/45"
                      >
                        {p.sourceLayer}
                      </span>
                      <span style={fontSerif} className="relative px-7 text-center text-lg leading-snug text-white/90">
                        {p.title}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 border-t border-[#dadde2]/60 bg-white/60 p-3.5 shadow-[hsl(218,13%,50%,0.05)_0_-2px_0_0_inset] dark:border-white/10 dark:bg-white/[0.04]">
                    <h2 style={fontSerif} className="line-clamp-1 text-[0.9375rem] text-black dark:text-white">
                      {p.title}
                    </h2>
                    <p className="line-clamp-2 h-12 text-sm leading-6 text-[#4b4e56] dark:text-[#a4aab5]">
                      {p.excerpt}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <Chip kind="neutral">{p.category}</Chip>
                      <div className="flex h-5 shrink-0 items-baseline gap-2">
                        <p style={fontMono} className="text-[0.625rem] leading-5 text-[#636975] dark:text-[#8b919c]">
                          {p.date}
                        </p>
                        {i === 0 && <Chip kind="blue">Yeni</Chip>}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </Section>

          <Divider />

          {/* Kategoriler + yazı listesi */}
          <Section>
            <div className="relative grid w-full grid-cols-5">
              {/* Kategoriler */}
              <aside className="col-span-5 lg:col-span-1">
                <nav
                  aria-label="Kategoriler"
                  className="sticky top-14 py-6 [mask-image:linear-gradient(to_right,black_85%,transparent)] md:[mask-image:none] lg:py-10"
                >
                  <div
                    style={fontMono}
                    className={`border-b px-0 pb-2.5 text-center text-[0.6875rem] uppercase tracking-[0.04em] text-[#42464d] lg:border-b-0 lg:pl-[15px] lg:text-left ${LINE} dark:text-[#9aa0ab]`}
                  >
                    Kategoriler
                  </div>
                  <ul className="flex overflow-x-auto pr-12 text-sm md:pr-0 lg:flex-col">
                    {CATEGORIES.map((c) => {
                      const active = selectedCategory === c;
                      return (
                        <li key={c} className="flex w-full flex-1">
                          <button
                            type="button"
                            onClick={() => setSelectedCategory(c)}
                            className={`w-full shrink-0 cursor-pointer whitespace-nowrap border-b p-2.5 text-center transition-colors lg:border-b-0 lg:border-l lg:px-4 lg:py-1.5 lg:text-left lg:whitespace-normal ${
                              active
                                ? "border-[#7e9ae6] bg-[#1348dc]/5 font-medium text-[#1348dc] dark:border-blue-300/40 dark:bg-[#1348dc]/10 dark:text-blue-400"
                                : `${LINE} hover:bg-[#1348dc]/10`
                            }`}
                          >
                            {c}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </aside>

              {/* Liste */}
              <div className="col-span-5 lg:col-span-4">
                <div className={`border-l p-4 lg:p-8 ${LINE}`}>
                  <div className="mb-3 flex items-center justify-between px-2">
                    <span style={fontMono} className="text-[0.6875rem] uppercase tracking-[0.04em] text-[#636975] dark:text-[#8b919c]">
                      {selectedCategory} ({filteredPosts.length})
                    </span>
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        style={fontMono}
                        className="text-[0.6875rem] text-[#1348dc] hover:underline dark:text-blue-400"
                      >
                        Aramayı temizle
                      </button>
                    )}
                  </div>

                  {filteredPosts.length === 0 ? (
                    <div className="rounded border border-dashed border-[#dadde2] px-4 py-10 text-center text-sm text-[#636975] dark:border-white/10">
                      Seçili filtre veya arama terimiyle eşleşen bir not bulunamadı.
                    </div>
                  ) : (
                    filteredPosts.map((p) => (
                      <a
                        key={p.slug}
                        href={`/yazilar/${p.slug}`}
                        className="group relative isolate flex flex-col items-start justify-between gap-1.5 rounded border border-transparent py-2.5 hover:border-blue-300 hover:bg-blue-50/50 lg:min-h-[42px] lg:flex-row lg:items-center lg:gap-2.5 lg:px-2 dark:hover:border-blue-300/20 dark:hover:bg-blue-700/5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className={`size-2.5 shrink-0 rounded-sm border ${DOT[p.color]}`} aria-hidden="true" />
                          <h2 className="text-[0.9375rem] text-[#23262b] underline decoration-[#1348dc]/20 group-hover:decoration-[#1348dc]/80 dark:text-[#f0f1f4] dark:decoration-blue-300/20 dark:group-hover:decoration-blue-400/80">
                            {p.title}
                          </h2>
                        </div>

                        <hr className="hidden w-full flex-1 border-0 border-t border-dotted border-[#c8ccd2] opacity-90 group-hover:invisible lg:flex dark:border-white/15" />

                        <div className="flex w-full shrink-0 flex-wrap items-center gap-2 pl-5 lg:w-fit lg:pl-0">
                          <Chip kind="neutral">{p.sourceLayer}</Chip>
                          {p.featured && <Chip kind="green">Öne Çıkan</Chip>}
                          <span style={fontMono} className="text-[0.625rem] text-[#636975] dark:text-[#8b919c]">
                            {p.readingTime}
                          </span>
                          <p style={fontMono} className="ml-auto text-[0.625rem] text-[#5f6571] lg:ml-0 dark:text-[#8b919c]">
                            {p.date}
                          </p>
                        </div>
                      </a>
                    ))
                  )}
                </div>
              </div>
            </div>
          </Section>
        </main>

        {/* =============================== FOOTER =============================== */}
        <footer className="relative z-[1] flex min-w-0 overflow-clip bg-[#1348dc] text-[#e2e4e8]">
          <span className={`${GUTTER} border-r border-white/[0.14] lg:border-r-0`} />
          <span className="hidden flex-1 border-x border-white/[0.14] lg:block" />
          <div className="relative min-w-0 max-w-[1121px] flex-[1_1_1121px]">
            <div className="grid grid-cols-1 md:grid-cols-5 [&>div]:border-white/10 [&>div:not(:last-of-type)]:md:border-r">
              {/* Yazar / dijital bahçe notu */}
              <div className="col-span-1 flex flex-col gap-2.5 px-4 py-5 text-xs md:col-span-2 lg:py-6">
                <h3 style={fontSerif} className="text-base leading-snug text-white">
                  Saadettin Ala © 2026
                </h3>
                <hr className="my-1.5 w-20 border-0 border-t border-white/15" />
                <p className="max-w-sm leading-relaxed text-white/80">
                  Likya ve Geç Tunç Çağı Lukka coğrafyası üzerine birincil antik kaynaklar, epigrafik veriler ve saha gözlemleriyle hazırlanan kişisel araştırma arşivi.
                </p>
                <p style={fontMono} className="pt-1 text-[0.6875rem] text-white/60">
                  Obsidian Second Brain → Next.js
                </p>
              </div>

              {FOOTER_COLS.map((col) => (
                <div key={col.title} className="flex flex-col gap-3.5 px-4 py-5 lg:py-6">
                  <h3 style={fontSerif} className="text-base leading-snug text-white">
                    {col.title}
                  </h3>
                  <ul className="flex flex-col gap-2.5 text-sm">
                    {col.links.map(([label, href, ext]) => (
                      <li key={label}>
                        <a href={href} className={footLink}>
                          {label}
                          {ext && <span className="ml-1.5 text-white/50">↗</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Dev taralı "LİKYA" paneli */}
            <div className={`relative -mb-12 flex h-[260px] w-full items-center justify-center overflow-hidden border-t border-white/10 py-6 sm:h-[300px] ${HATCH_BG}`}>
              <span
                aria-hidden="true"
                style={fontSerif}
                className="select-none text-[6.5rem] font-bold leading-none tracking-[0.06em] text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.16)] sm:text-[10.5rem] md:text-[13.5rem] lg:text-[16rem]"
              >
                LİKYA
              </span>
            </div>
          </div>
          <span className="hidden flex-1 border-x border-white/[0.14] lg:block" />
          <span className={`${GUTTER} border-l border-white/[0.14] lg:border-l-0`} />
        </footer>
      </div>
    </>
  );
}
