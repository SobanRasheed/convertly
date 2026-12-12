import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pairs, getPair, pairsForCategory } from "@/data/pairs";
import {
  convert,
  formatCompact,
  formatResult,
  getConverter,
} from "@/data/units";
import { ConverterCard } from "@/components/converter/converter-card";
import {
  CONVERTER_ILLUSTRATIONS,
  ILLUSTRATION_TITLES,
} from "@/components/illustrations";
import { ArrowRight, ChevronRight } from "lucide-react";

type PageParams = { params: Promise<{ slug: string; pair: string }> };

export function generateStaticParams() {
  return pairs.map((p) => ({ slug: p.categorySlug, pair: p.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug, pair } = await params;
  const def = getPair(slug, pair);
  if (!def) return {};
  return {
    title: { absolute: `${def.phrase} — instant converter | Convertly` },
    description: `Convert ${def.phrase} instantly with exact factors. ${def.titleCaseFrom} to ${def.titleCaseTo} live converter, common conversions table and answers. Free, no signup.`,
    alternates: { canonical: `/convert/${def.categorySlug}/${def.slug}` },
  };
}

export default async function PairPage({ params }: PageParams) {
  const { slug, pair } = await params;
  const pairDef = getPair(slug, pair);
  if (!pairDef) notFound();

  const category = getConverter(pairDef.categorySlug);
  if (!category) notFound();

  const fromUnit =
    category.units.find((u) => u.id === pairDef.fromUnitId) ?? category.units[0];
  const toUnit =
    category.units.find((u) => u.id === pairDef.toUnitId) ?? category.units[1];
  const isTemperature = category.id === "temperature";

  // Static table rows, computed server-side from the same convert() math
  // the client component uses — never hand-typed.
  const rows = pairDef.tableValues.map((value) => ({
    key: `${pairDef.slug}-${value}`,
    input: `${formatResult(value)} ${fromUnit.symbol}`,
    output: `${formatCompact(
      convert(category, value, fromUnit, toUnit),
      isTemperature ? 1 : undefined
    )} ${toUnit.symbol}`,
  }));

  const defaultResult = convert(
    category,
    pairDef.defaultValue,
    fromUnit,
    toUnit
  );

  // Sibling pairs from the same category, never the pair itself.
  const siblings = pairsForCategory(pairDef.categorySlug)
    .filter((p) => p.slug !== pairDef.slug)
    .slice(0, 3);

  const Illustration = CONVERTER_ILLUSTRATIONS[category.id];

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${pairDef.titleCaseFrom} to ${pairDef.titleCaseTo} Converter`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pairDef.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        {/* Breadcrumb: Home > Category > Pair */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-500">
            <li>
              <Link
                href="/"
                className="rounded-sm transition hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4 text-zinc-400" />
            </li>
            <li>
              <Link
                href={`/convert/${category.id}`}
                className="rounded-sm transition hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                {category.title}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4 text-zinc-400" />
            </li>
            <li aria-current="page" className="font-medium text-zinc-700">
              {pairDef.h1}
            </li>
          </ol>
        </nav>

        {/* Heading with the category illustration */}
        <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl border border-violet-200/70 bg-[#F7F5FF] p-2 sm:h-24 sm:w-24">
            <Illustration
              className="h-full w-full"
              title={ILLUSTRATION_TITLES[category.id]}
              gradientId={`grad-${category.id}-pair-${pairDef.slug}`}
            />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              {pairDef.h1}
            </h1>
            <p className="mt-2 text-base text-zinc-600">
              {pairDef.defaultValue} {fromUnit.symbol} ={" "}
              <span className="font-semibold">
                {formatResult(defaultResult, isTemperature ? 1 : undefined)}{" "}
                {toUnit.symbol}
              </span>
            </p>
          </div>
        </header>

        {/* Intro copy */}
        <p className="mt-6 text-sm leading-7 text-zinc-600 sm:text-base">
          {pairDef.intro}
        </p>

        {/* Interactive converter, preset to the pair */}
        <div className="mt-8">
          <ConverterCard
            def={category}
            initialFrom={pairDef.fromUnitId}
            initialTo={pairDef.toUnitId}
            initialValue={pairDef.defaultValue}
            idPrefix={pairDef.slug}
            heading={`${pairDef.h1} tool`}
          />
        </div>

        {/* Static common-conversions table */}
        <section aria-labelledby="common-heading" className="mt-12">
          <h2
            id="common-heading"
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            Common {pairDef.h1.toLowerCase()} conversions
          </h2>
          <div className="mt-4 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Frequently needed {pairDef.phrase} conversions
              </caption>
              <thead>
                <tr className="border-b border-zinc-200/80 bg-[#F7F5FF] text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  <th scope="col" className="px-5 py-3 sm:px-6">
                    Conversion
                  </th>
                  <th scope="col" className="px-5 py-3 text-right sm:px-6">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.key}
                    className="border-b border-zinc-100 last:border-b-0"
                  >
                    <td className="px-5 py-3 font-medium text-zinc-700 sm:px-6">
                      {row.input}
                    </td>
                    <td className="px-5 py-3 text-right font-semibold sm:px-6">
                      <span className="text-brand-gradient">{row.output}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mt-12">
          <h2
            id="faq-heading"
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            Frequently asked questions
          </h2>
          <dl className="mt-4 space-y-4">
            {pairDef.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm"
              >
                <dt className="font-display text-sm font-bold text-zinc-900 sm:text-base">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-sm leading-7 text-zinc-600">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Related: parent category + sibling pairs */}
        <section aria-labelledby="related-heading" className="mt-12">
          <h2
            id="related-heading"
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            Related conversions
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            <li key={category.id} className="sm:col-span-2">
              <Link
                href={`/convert/${category.id}`}
                className="group flex items-start gap-3 rounded-3xl border border-violet-200 bg-[#F7F5FF] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                <span>
                  <span className="block font-display text-sm font-bold text-zinc-900">
                    All {category.h1.toLowerCase()} units
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-zinc-600">
                    The full {category.title.toLowerCase()} converter with all{" "}
                    {category.units.length} units
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 transition group-hover:gap-2">
                    Open
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
            {siblings.map((sib) => (
              <li key={sib.slug}>
                <Link
                  href={`/convert/${sib.categorySlug}/${sib.slug}`}
                  className="group flex h-full items-start gap-3 rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                  <span>
                    <span className="block font-display text-sm font-bold text-zinc-900">
                      {sib.h1}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 transition group-hover:gap-2">
                      Open
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
