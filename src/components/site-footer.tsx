import Link from "next/link";
import { converters } from "@/data/units";
import { pairs, POPULAR_PAIR_SLUGS } from "@/data/pairs";
import { guides } from "@/data/guides";
import { ConvertlyLogo } from "@/components/convertly-logo";
import { SITE_TAGLINE } from "@/lib/site";

/** Top 8 preset pairs for the footer column. */
const FOOTER_PAIRS = POPULAR_PAIR_SLUGS.slice(0, 8)
  .map((slug) => pairs.find((p) => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-200/70 bg-[#F7F5FF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1.5fr_0.8fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2.5">
              <ConvertlyLogo gradientId="convertly-brand-footer" className="h-9 w-9" />
              <span className="font-display text-xl font-bold tracking-tight text-zinc-900">
                Convert<span className="text-brand-gradient">ly</span>
              </span>
            </span>
            <p className="mt-3 max-w-xs text-sm text-zinc-600">
              {SITE_TAGLINE} A free project by the team behind ToolSpark.
            </p>
          </div>

          <nav aria-label="Converters">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Converters
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {converters.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/convert/${c.id}`}
                    className="text-sm text-zinc-600 transition hover:text-violet-700"
                  >
                    {c.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Popular conversions">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Popular conversions
            </p>
            <ul className="mt-3 space-y-2">
              {FOOTER_PAIRS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/convert/${p.categorySlug}/${p.slug}`}
                    className="text-sm text-zinc-600 transition hover:text-violet-700"
                  >
                    {p.phrase}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Information">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Info
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-zinc-600 transition hover:text-violet-700"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-zinc-600 transition hover:text-violet-700"
                >
                  Privacy
                </Link>
              </li>
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="text-sm text-zinc-600 transition hover:text-violet-700"
                  >
                    {g.h1.split(":")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-zinc-200 pt-6 text-xs text-zinc-500">
          <p>
            A free project by the team behind ToolSpark. All conversions run
            in your browser — nothing is stored, tracked or sent to a server.
          </p>
          <p className="mt-1">© 2026 Convertly</p>
        </div>
      </div>
    </footer>
  );
}
