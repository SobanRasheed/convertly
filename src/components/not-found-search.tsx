"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { converters } from "@/data/units";
import { pairs } from "@/data/pairs";

/**
 * Search box for the 404 page: matches both the 10 category converters
 * and the 55 preset "X to Y" pages by keyword, then links straight to
 * the best hits so visitors recover instead of bouncing.
 */
export function NotFoundSearch() {
  const [query, setQuery] = useState("");

  const { converterHits, pairHits } = useMemo(() => {
    const q = query.trim().toLowerCase();
    // Stopwords: "to" alone matches every pair title, so drop it and
    // keep only meaningful words. If nothing is left, show the defaults.
    const STOPWORDS = new Set(["to", "in", "into", "per", "a", "the", "of"]);
    const words = q
      .split(/\s+/)
      .filter((w) => w.length > 0 && !STOPWORDS.has(w));
    if (words.length === 0) {
      return { converterHits: converters.slice(0, 4), pairHits: [] };
    }

    const converterHits = converters
      .filter((c) => {
        const haystack = [
          c.title,
          c.id,
          ...c.units.map((u) => `${u.label} ${u.symbol}`),
        ]
          .join(" ")
          .toLowerCase();
        return words.every((w) => haystack.includes(w));
      })
      .slice(0, 3);

    const pairHits = pairs
      .filter((p) => {
        const haystack = [
          p.h1,
          p.phrase,
          p.titleCaseFrom,
          p.titleCaseTo,
          p.slug.replace(/-/g, " "),
        ]
          .join(" ")
          .toLowerCase();
        return words.every((w) => haystack.includes(w));
      })
      .slice(0, 6);

    return { converterHits, pairHits };
  }, [query]);

  const hasResults = converterHits.length > 0 || pairHits.length > 0;

  return (
    <div className="w-full max-w-xl">
      <label
        htmlFor="nf-search"
        className="sr-only"
      >
        Search converters
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          id="nf-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: cm to inches, kg, celsius, mb…"
          className="w-full rounded-full border border-zinc-200 bg-white py-3 pl-11 pr-4 text-sm text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
        />
      </div>

      {hasResults && (
        <ul className="mt-4 flex flex-col gap-2 text-left">
          {converterHits.map((c) => (
            <li key={`c-${c.id}`}>
              <Link
                href={`/convert/${c.id}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-800 shadow-sm transition hover:border-violet-300 hover:bg-violet-50"
              >
                <span className="font-medium">{c.title} converter</span>
                <ArrowRight className="h-4 w-4 text-violet-600" />
              </Link>
            </li>
          ))}
          {pairHits.map((p) => (
            <li key={`p-${p.slug}`}>
              <Link
                href={`/convert/${p.categorySlug}/${p.slug}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-800 shadow-sm transition hover:border-violet-300 hover:bg-violet-50"
              >
                <span className="font-medium">{p.h1}</span>
                <ArrowRight className="h-4 w-4 text-violet-600" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      {!hasResults && query.trim() && (
        <p className="mt-4 text-sm text-zinc-500">
          No converter matches that search. Try a unit name such as
          &ldquo;inches&rdquo;, &ldquo;celsius&rdquo; or &ldquo;gigabytes&rdquo;.
        </p>
      )}
    </div>
  );
}
