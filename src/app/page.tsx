import Link from "next/link";
import { ConverterGrid } from "@/components/converter-grid";
import { converters } from "@/data/units";
import { pairs, POPULAR_PAIR_SLUGS } from "@/data/pairs";
import { guides } from "@/data/guides";
import { ArrowRight, BookOpen, Check } from "lucide-react";

const SEO_COPY = [
  "Convertly is a free online unit converter covering the conversions people actually need: length, weight and mass, temperature, data storage, speed, area, volume, time, energy and pressure. It is built for students double-checking homework, cooks scaling recipes between metric and US measures, travelers reading foreign speed limits and weather forecasts, engineers and technicians working between pascals, bars and psi, and anyone who has ever wondered how many miles are in a marathon or how big a 500 GB drive really is.",
  "Every converter uses exact, published definitions — one inch is precisely 25.4 millimeters, one US gallon is 3785.411784 milliliters, one standard atmosphere is exactly 101,325 pascals — so results are as accurate as your input. All the math runs live in your browser as you type: no submit buttons, no waiting, no account, and nothing you type ever leaves your device. Temperature uses the real Celsius, Fahrenheit and Kelvin formulas rather than shortcuts, and the data storage converter keeps decimal (SI) and binary (IEC) units clearly separated.",
];

const STATS = [
  { value: "10", label: "converters" },
  { value: "79", label: "units" },
  { value: "0", label: "signup" },
];

const CHECKS = [
  "Exact published factors, never rounded guesses",
  "Live results as you type — no submit button",
  "Runs entirely in your browser, nothing stored",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F7F5FF]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-[#F7F5FF] px-4 py-1.5 text-xs font-semibold text-violet-700">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Free forever — no account, no tracking
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
            Every unit,{" "}
            <span className="text-brand-gradient">instantly.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-600 sm:text-lg">
            10 free converters for length, weight, temperature and more. No
            signup, no ads shouting at you — just type and convert.
          </p>
          <ul className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {CHECKS.map((check) => (
              <li
                key={check}
                className="inline-flex items-start gap-2 text-sm text-zinc-600"
              >
                <span
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gradient"
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 text-white" />
                </span>
                {check}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="#converters"
              className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
            >
              Pick a converter
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/convert/length"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition hover:border-violet-400 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
            >
              Try cm to inches
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section aria-label="Convertly in numbers" className="border-y border-zinc-200/70 bg-[#F7F5FF]">
        <div className="mx-auto grid max-w-3xl grid-cols-3 gap-4 px-4 py-8 text-center sm:px-6">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl font-bold sm:text-4xl">
                <span className="text-brand-gradient">{s.value}</span>
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500 sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Converter grid with search */}
      <section id="converters" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            All {converters.length} converters
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600">
            Search by name or unit — the grid filters as you type.
          </p>
        </div>
        <div className="mt-8">
          <ConverterGrid />
        </div>
      </section>

      {/* Popular preset conversions */}
      <section
        aria-labelledby="popular-heading"
        className="border-t border-zinc-200/70 bg-[#F7F5FF]"
      >
        <div className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
          <h2
            id="popular-heading"
            className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl"
          >
            Popular conversions
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600">
            The most-searched preset converters — one click, already set up
            with sensible values.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {POPULAR_PAIR_SLUGS.map((pairSlug) => {
              const pair = pairs.find((p) => p.slug === pairSlug);
              if (!pair) return null;
              return (
                <li key={pair.slug}>
                  <Link
                    href={`/convert/${pair.categorySlug}/${pair.slug}`}
                    className="group flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                  >
                    <span>{pair.phrase}</span>
                    <ArrowRight
                      className="h-4 w-4 text-violet-600 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Guides strip */}
          <div className="mt-12">
            <h2
              id="guides-heading"
              className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl"
            >
              <BookOpen className="h-5 w-5 text-violet-600" aria-hidden="true" />
              Guides
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="group block rounded-2xl border border-zinc-200/80 bg-white px-4 py-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                  >
                    <span className="block text-sm font-semibold text-zinc-800 transition group-hover:text-violet-700">
                      {guide.h1}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 transition group-hover:gap-2">
                      Read the guide
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SEO copy block */}
      <section className="border-t border-zinc-200/70 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900">
            What is Convertly?
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-600 sm:text-base">
            {SEO_COPY.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
