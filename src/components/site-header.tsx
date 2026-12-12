"use client";

/**
 * Sticky site header with a mobile drawer. Client component only because
 * of the drawer toggle — the markup is fully deterministic (state starts
 * closed, no clocks, no randomness), so hydration is stable.
 */

import { useState } from "react";
import Link from "next/link";
import { converters } from "@/data/units";
import { ConvertlyWordmark } from "@/components/convertly-logo";
import { Menu, X } from "lucide-react";

const POPULAR = converters.filter((c) =>
  ["length", "temperature", "data-storage"].includes(c.id)
);

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          aria-label="Convertly home"
        >
          <ConvertlyWordmark gradientId="convertly-brand-header" />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {POPULAR.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/convert/${c.id}`}
                  className="rounded-full px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-[#F7F5FF] hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                  {c.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#converters"
                className="rounded-full px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-[#F7F5FF] hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                All converters
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="rounded-full px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-[#F7F5FF] hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                About
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile drawer toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:border-violet-400 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-96 overflow-y-auto border-t border-zinc-200/70 bg-white px-4 pb-6 pt-2 md:hidden"
        >
          <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Converters
          </p>
          <ul>
            {converters.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/convert/${c.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-[#F7F5FF] hover:text-violet-700"
                >
                  {c.h1}
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Info
          </p>
          <ul>
            <li>
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-[#F7F5FF] hover:text-violet-700"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-[#F7F5FF] hover:text-violet-700"
              >
                Privacy
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
