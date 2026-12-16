"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Ellipsis, Search, X } from "lucide-react";
import { z } from "zod";
import Link from "next/link";
import articles from "../articles.json";

const SourceTypeSchema = z.enum([
  "kitap",
  "makale",
  "tez",
  "antik-kaynak",
  "kazı-raporu",
  "bildiri",
  "korpus",
  "seyahatname",
]);

type SourceType = z.infer<typeof SourceTypeSchema>;

const SOURCE_LABELS: Record<SourceType, string> = {
  "antik-kaynak": "Antik Kaynak",
  "kazı-raporu": "Kazı Raporu",
  korpus: "Korpus / Katalog",
  kitap: "Kitap",
  makale: "Makale",
  tez: "Tez",
  bildiri: "Bildiri",
  seyahatname: "Seyahatname",
};

const CORE_SETTLEMENTS = [
  "Ksanthos",
  "Patara",
  "Telmessos",
  "Pinara",
  "Tlos",
  "Myra",
  "Olympos",
  "Letoon",
  "Kadyanda",
] as const;

const ArticleSchema = z.object({
  id: z.number(),
  slug: z.string().optional(),
  title: z.string(),
  date: z.string(),
  type: SourceTypeSchema.default("makale"),
  citation: z.string().optional(),
  settlements: z.array(z.string()).default([]),
});

const ArticlesSchema = z.array(ArticleSchema);
type ArticleItem = z.infer<typeof ArticleSchema>;

const validatedArticles = ArticlesSchema.parse(articles);

const PAGE_SIZE = 20;

// Etkileşim sabitleri. Güçlü ease-out: cubic-bezier(0.23, 1, 0.32, 1).
// Tailwind v4'te scale ayrı bir CSS özelliğidir; geçiş listesinde açıkça yer almalı.
const PRESS_TRANSITION =
  "cursor-pointer transition-[color,background-color,text-decoration-color,scale,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]";
const PRESSABLE = `${PRESS_TRANSITION} motion-safe:active:scale-[0.97]`;
// Görünümü değiştirmeden küçük metin düğmelerinin tıklama alanını büyütür.
const HIT_AREA =
  "relative after:absolute after:-inset-x-2 after:-inset-y-1 after:content-['']";

function toSlug(text: string): string {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function Logo() {
  return (
    <Link href="/" className={`text-xl font-bold tracking-tight ${PRESSABLE}`}>
      AIA<span className="text-neutral-400">.</span>
    </Link>
  );
}

function Nav({ totalCount }: { totalCount: number }) {
  return (
    <nav className="flex items-center gap-4">
      <span className="hidden text-xs tracking-wider text-neutral-400 uppercase sm:inline">
        Lykia Korpusu · <span className="tabular-nums">{totalCount}</span> Kayıt
      </span>
      <button
        type="button"
        aria-label="Menüyü aç"
        className={`rounded-full p-2 hover:bg-neutral-100 ${PRESSABLE}`}
      >
        <Ellipsis size={22} strokeWidth={1.5} />
      </button>
    </nav>
  );
}

function Header({ totalCount }: { totalCount: number }) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-neutral-200">
      <Logo />
      <Nav totalCount={totalCount} />
    </header>
  );
}

function FilterButton({
  label,
  active,
  onClick,
  className,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-grid text-left ${PRESSABLE} ${HIT_AREA} ${active ? "font-semibold" : ""} ${className}`}
    >
      <span className="col-start-1 row-start-1">{label}</span>
      {/* Kalın hâlin genişliğini baştan ayırır: seçimde komşu öğeler kaymaz. */}
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 font-semibold"
      >
        {label}
      </span>
    </button>
  );
}

function ArticleRow({
  article,
  fadeIn,
}: {
  article: ArticleItem;
  fadeIn: boolean;
}) {
  const href = `/lykia/${article.slug ?? toSlug(article.title)}`;

  return (
    <article
      className={`group border-b border-neutral-200 ${
        fadeIn
          ? "transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0"
          : ""
      }`}
    >
      <Link
        href={href}
        className="grid grid-cols-1 items-baseline gap-1.5 py-5 transition-[scale,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:active:scale-[0.99] sm:grid-cols-[1fr_auto] sm:gap-6"
      >
        <div className="min-w-0">
          <div className="flex items-baseline gap-1.5">
            <h2 className="text-base font-medium tracking-tight text-neutral-900 transition-colors duration-100 ease-[ease] group-hover:text-neutral-500 sm:text-lg">
              {article.title}
            </h2>
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 translate-y-0.5 text-neutral-500 opacity-0 transition-[opacity,translate,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:-translate-x-0.5 motion-safe:translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
            />
          </div>

          {(article.citation || article.settlements.length > 0) && (
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-400">
              {article.citation && (
                <span className="font-mono text-[11px] text-neutral-500">
                  {article.citation}
                </span>
              )}
              {article.citation && article.settlements.length > 0 && (
                <span aria-hidden="true">·</span>
              )}
              {article.settlements.length > 0 && (
                <span>{article.settlements.join(", ")}</span>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 text-xs text-neutral-400 sm:text-sm">
          <span className="text-[11px] font-medium tracking-wider uppercase">
            {SOURCE_LABELS[article.type]}
          </span>
          <span aria-hidden="true">·</span>
          <time className="tabular-nums">{article.date}</time>
        </div>
      </Link>
    </article>
  );
}

function Main() {
  const [selectedType, setSelectedType] = useState<"all" | SourceType>("all");
  const [selectedSettlement, setSelectedSettlement] = useState<string | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const primarySourceCount = useMemo(
    () =>
      validatedArticles.filter(
        (a) =>
          a.type === "antik-kaynak" ||
          a.type === "kazı-raporu" ||
          a.type === "korpus",
      ).length,
    [],
  );

  const filteredArticles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase("tr-TR");

    return validatedArticles.filter((article) => {
      if (selectedType !== "all" && article.type !== selectedType) {
        return false;
      }

      if (selectedSettlement) {
        const needle = selectedSettlement.toLocaleLowerCase("tr-TR");
        const inSettlements = article.settlements.some(
          (s) => s.toLocaleLowerCase("tr-TR") === needle,
        );
        const inTitle = article.title
          .toLocaleLowerCase("tr-TR")
          .includes(needle);
        if (!inSettlements && !inTitle) {
          return false;
        }
      }

      if (normalizedQuery) {
        const haystack = [
          article.title,
          article.citation ?? "",
          SOURCE_LABELS[article.type],
          ...article.settlements,
        ]
          .join(" ")
          .toLocaleLowerCase("tr-TR");

        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [selectedType, selectedSettlement, searchQuery]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;
  const hasActiveFilters =
    selectedType !== "all" ||
    selectedSettlement !== null ||
    searchQuery.trim() !== "";

  function resetFilters() {
    setSelectedType("all");
    setSelectedSettlement(null);
    setSearchQuery("");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <main className="py-14 sm:py-20">
      {/* Giriş ve Epistemik Çerçeve */}
      <section className="mb-14">
        <p className="mb-4 text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase">
          Lykia Tarihî Coğrafya &amp; Arkeoloji Arşivi
        </p>

        <h1 className="max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
          Antik kaynaklar, yazıtlar
          <br />
          ve saha okumaları.
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-500 sm:text-base">
          Strabon&apos;un <em>Geographika</em>&apos;sından epigrafik korpuslara
          ve güncel kazı raporlarına; Likya kentleri, kutsal alanları ve tarihî
          coğrafyası üzerine kaynak katmanlı araştırma notları.
        </p>

        <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-neutral-200 pt-5 text-xs text-neutral-400">
          <div>
            <dt className="inline">Toplam Madde: </dt>
            <dd className="inline font-medium text-neutral-800 tabular-nums">
              {validatedArticles.length}
            </dd>
          </div>
          <div>
            <dt className="inline">Birincil &amp; Epigrafik Kaynak: </dt>
            <dd className="inline font-medium text-neutral-800 tabular-nums">
              {primarySourceCount}
            </dd>
          </div>
          <div>
            <dt className="inline">Kaynak Kategorisi: </dt>
            <dd className="inline font-medium text-neutral-800 tabular-nums">
              {Object.keys(SOURCE_LABELS).length}
            </dd>
          </div>
        </dl>
      </section>

      {/* Odak Yerleşimler Dizini */}
      <section aria-label="Odak Yerleşimler" className="mb-10">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-[11px] font-semibold tracking-widest text-neutral-400 uppercase">
            Odak Yerleşimler
          </h2>
          {selectedSettlement && (
            <button
              type="button"
              onClick={() => {
                setSelectedSettlement(null);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`text-[11px] text-neutral-400 underline-offset-4 hover:text-neutral-800 hover:underline ${PRESSABLE} ${HIT_AREA}`}
            >
              Yerleşim filtresini kaldır
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
          {CORE_SETTLEMENTS.map((settlement) => {
            const active = selectedSettlement === settlement;
            return (
              <FilterButton
                key={settlement}
                label={settlement}
                active={active}
                onClick={() => {
                  setSelectedSettlement(active ? null : settlement);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={
                  active
                    ? "text-neutral-900 underline decoration-neutral-400 underline-offset-4"
                    : "text-neutral-500 hover:text-neutral-900"
                }
              />
            );
          })}
        </div>
      </section>

      {/* Arşiv Listesi ve Filtreler */}
      <section>
        {/* Arama Çubuğu */}
        <div className="relative mb-6">
          <Search
            size={15}
            strokeWidth={1.75}
            className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-neutral-400"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Kent, antik kaynak, künye veya konu ara..."
            aria-label="Arşivde ara"
            className="w-full border-b border-neutral-200 bg-transparent py-2.5 pr-12 pl-6 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none sm:text-sm"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setVisibleCount(PAGE_SIZE);
                searchInputRef.current?.focus();
              }}
              aria-label="Aramayı temizle"
              className={`absolute top-1/2 right-0 -translate-y-1/2 p-1 text-neutral-400 after:absolute after:-inset-2 after:content-[''] hover:text-neutral-800 motion-safe:active:scale-[0.95] ${PRESS_TRANSITION}`}
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 rounded border border-neutral-200 px-1.5 py-0.5 font-mono text-[10px] text-neutral-400">
              /
            </kbd>
          )}
        </div>

        {/* Kaynak Türü Sekmeleri */}
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
            Kayıtlar
          </h2>

          <span className="text-xs text-neutral-400 tabular-nums">
            {filteredArticles.length} Kayıt
          </span>
        </div>

        <div className="mb-1 flex flex-wrap gap-x-5 gap-y-2 border-b border-neutral-200 pb-4 text-xs">
          <FilterButton
            label="Tümü"
            active={selectedType === "all"}
            onClick={() => {
              setSelectedType("all");
              setVisibleCount(PAGE_SIZE);
            }}
            className={
              selectedType === "all"
                ? "text-neutral-900"
                : "text-neutral-400 hover:text-neutral-700"
            }
          />

          {(Object.entries(SOURCE_LABELS) as [SourceType, string][]).map(
            ([key, label]) => (
              <FilterButton
                key={key}
                label={label}
                active={selectedType === key}
                onClick={() => {
                  setSelectedType(key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={
                  selectedType === key
                    ? "text-neutral-900"
                    : "text-neutral-400 hover:text-neutral-700"
                }
              />
            ),
          )}
        </div>

        {/* Sonuç Listesi */}
        {visibleArticles.length > 0 ? (
          <div>
            {visibleArticles.map((article, index) => (
              <ArticleRow
                key={article.id}
                article={article}
                // Yalnızca "Daha fazla göster" ile eklenen satırlar belirerek gelir;
                // arama ve filtre sonuçları anında değişir.
                fadeIn={index >= PAGE_SIZE}
              />
            ))}
          </div>
        ) : (
          <div className="border-b border-neutral-200 py-14 text-center">
            <p className="text-sm text-neutral-500">
              Seçili ölçütlere uygun kayıt bulunamadı.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className={`mt-3 text-xs font-medium text-neutral-900 underline underline-offset-4 ${PRESSABLE} ${HIT_AREA}`}
              >
                Tüm filtreleri sıfırla
              </button>
            )}
          </div>
        )}

        {/* Sayfalama / Kademeli Gösterim */}
        {hasMore && (
          <div className="mt-8 flex items-center justify-between text-xs text-neutral-400">
            <span className="tabular-nums">
              {visibleArticles.length} / {filteredArticles.length} kayıt
              gösteriliyor
            </span>
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className={`font-medium text-neutral-800 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-800 ${PRESSABLE} ${HIT_AREA}`}
            >
              Daha fazla göster
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="flex h-20 items-center justify-between border-t border-neutral-200 text-xs text-neutral-400">
      <span>© 2026 Bülent Ala</span>
      <span>Lykia Araştırma Notları</span>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto grid min-h-screen w-full max-w-3xl grid-rows-[auto_1fr_auto] px-6 sm:px-10">
      <Header totalCount={validatedArticles.length} />
      <Main />
      <Footer />
    </div>
  );
}
