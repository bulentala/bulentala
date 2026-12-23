import Link from 'next/link';
import { formatDate, type Yazi } from '../lib/yazilar';

export default function ArticleRow({ yazi, snippet }: { yazi: Yazi; snippet?: string }) {
  return (
    <li className="border-b border-black/[0.06] last:border-b-0">
      <Link
        href={`/yazilar/${yazi.slug}`}
        className="article-link flex flex-col gap-1.5 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0969da] sm:flex-row sm:items-start sm:gap-6"
      >
        <time
          dateTime={yazi.date.toISOString().slice(0, 10)}
          className="row-date text-[13px] text-[#6e6e73] tabular-nums sm:w-[112px] sm:shrink-0 sm:pt-[3px] sm:text-right"
        >
          {formatDate(yazi.date)}
        </time>

        <div className="sm:flex-1 sm:border-l sm:border-black/[0.06] sm:pl-6">
          <h3 className="text-[15.5px] leading-[1.45] font-normal tracking-[-0.005em] text-[#111]">
            {yazi.title}
          </h3>
          <p className="mt-1 text-[13px] text-[#6e6e73]">{yazi.tag}</p>
          {snippet && <p className="mt-2 text-[13px] leading-[1.6] text-[#6e6e73]">{snippet}</p>}
        </div>

        <span
          aria-hidden="true"
          className="row-arrow hidden shrink-0 text-[15px] text-[#0969da] sm:mt-[3px] sm:block"
        >
          →
        </span>
      </Link>
    </li>
  );
}
