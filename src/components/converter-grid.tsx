"use client";

/**
 * Homepage converter grid with client-side search filtering. The filter
 * matches converter name, category and unit symbols — all deterministic,
 * all local state, so hydration stays stable.
 *
 * Each card carries its own hand-drawn spot illustration instead of a
 * generic icon chip. All ten illustrations use distinct default gradient
 * ids (grad-length, grad-weight, ...), so nothing collides in the DOM.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import { converters } from "@/data/units";
import { CONVERTER_ILLUSTRATIONS } from "@/components/illustrations";
import { ArrowRight, Search } from "lucide-react";

export function ConverterGrid() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const visible = useMemo(
    () =>
      converters.filter((c) => {
        if (q === "") return true;
        const haystack = [
          c.title,
          c.h1,
          c.category,
          c.blurb,
          ...c.units.map((u) => u.symbol.toLowerCase()),
          ...c.units.map((u) => u.label.toLowerCase()),
        ]
          .join(" ")
          .toLowerCase();
        return q.split(/\s+/).every((word) => haystack.includes(word));
      }),
    [q]
  );

  return (
    <div>
      <div className="mx-auto max-w-xl">
        <label htmlFor="converter-search" className="sr-only">
          Search converters by name or unit
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            id="converter-search"
            name="converter-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: cm to inches, kg, psi, volume…"
            className="w-full rounded-2xl border border-zinc-300 bg-white py-3.5 pl-12 pr-4 text-base text-zinc-900 shadow-sm transition placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-center text-sm text-zinc-500">
          No converter matches “{query.trim()}”. Try a unit like “kg” or
          “temperature”.
        </p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => {
            const Illustration = CONVERTER_ILLUSTRATIONS[c.id];
            return (
              <li key={c.id}>
                <Link
                  href={`/convert/${c.id}`}
                  className="group flex h-full flex-col rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-[0_8px_30px_rgba(23,15,50,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                  <span
                    className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-violet-200/70 bg-[#F7F5FF] p-2"
                    aria-hidden="true"
                  >
                    <Illustration className="h-full w-full" />
                  </span>
                  <span className="mt-4 font-display text-lg font-bold text-zinc-900">
                    {c.h1}
                  </span>
                  <span className="mt-1 flex-1 text-sm text-zinc-600">
                    {c.blurb}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet-700 transition group-hover:gap-2">
                    Convert now
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
