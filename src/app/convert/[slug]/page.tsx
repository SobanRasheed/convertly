import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  converters,
  formatCompact,
  getConverter,
  convert,
  type CommonRow,
  type ConverterDef,
} from "@/data/units";
import { ConverterCard } from "@/components/converter/converter-card";
import { CATEGORY_FAQS } from "@/data/category-faqs";
import { pairsForCategory } from "@/data/pairs";
import {
  CONVERTER_ILLUSTRATIONS,
  ILLUSTRATION_TITLES,
} from "@/components/illustrations";
import { CONVERTER_ICONS } from "@/lib/icons";
import { ArrowRight, ChevronRight } from "lucide-react";

type PageParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return converters.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const def = getConverter(slug);
  if (!def) return {};
  return {
    title: { absolute: def.metaTitle },
    description: def.metaDescription,
    alternates: { canonical: `/convert/${def.id}` },
  };
}

/** Build the static common-conversions rows, computed from the real factors. */
function buildRows(def: ConverterDef) {
  const isTemperature = def.id === "temperature";
  return def.common.map((row: CommonRow) => {
    const from = def.units.find((u) => u.id === row.from);
    const to = def.units.find((u) => u.id === row.to);
    if (!from || !to) {
      throw new Error(`Unknown unit in common conversions for ${def.id}`);
    }
    const result = convert(def, row.value, from, to);
    const formatted = formatCompact(result, isTemperature ? 1 : undefined);
    return {
      key: `${row.value}-${row.from}-${row.to}`,
      input: `${String(row.value)} ${from.symbol}`,
      output: `${formatted} ${to.symbol}`,
    };
  });
}

export default async function ConverterPage({ params }: PageParams) {
  const { slug } = await params;
  const def = getConverter(slug);
  if (!def) notFound();

  const rows = buildRows(def);
  const related = def.related
    .map((id) => getConverter(id))
    .filter((c): c is ConverterDef => Boolean(c));
  const Illustration = CONVERTER_ILLUSTRATIONS[def.id];
  const faqs = CATEGORY_FAQS[def.id];
  const categoryPairs = pairsForCategory(def.id);

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: def.h1,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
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
        {/* Breadcrumb */}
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
            <li aria-current="page" className="font-medium text-zinc-700">
              {def.title}
            </li>
          </ol>
        </nav>

        {/* Heading with the converter's spot illustration */}
        <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          <span
            className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-violet-200/70 bg-[#F7F5FF] p-2 sm:h-28 sm:w-28"
          >
            <Illustration
              className="h-full w-full"
              title={ILLUSTRATION_TITLES[def.id]}
              gradientId={`grad-${def.id}-page`}
            />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              {def.h1}
            </h1>
            <p className="mt-2 text-base text-zinc-600">{def.blurb}</p>
          </div>
        </header>

        {/* Interactive converter */}
        <div className="mt-8">
          <ConverterCard def={def} />
        </div>

        {/* Static common conversions table */}
        <section aria-labelledby="common-heading" className="mt-12">
          <h2
            id="common-heading"
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            Common conversions
          </h2>
          <div className="mt-4 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Frequently needed {def.title.toLowerCase()} conversions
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
          {def.tableNote && (
            <p className="mt-3 text-xs text-zinc-500">{def.tableNote}</p>
          )}
        </section>

        {/* Explainer */}
        <section aria-labelledby="about-heading" className="mt-12">
          <h2
            id="about-heading"
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            About the {def.title.toLowerCase()} converter
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
            {def.explainer}
          </p>
        </section>

        {/* Convert directly: preset pair pages for this category */}
        {categoryPairs.length > 0 && (
          <section aria-labelledby="direct-heading" className="mt-12">
            <h2
              id="direct-heading"
              className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
            >
              Convert directly
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Popular {def.title.toLowerCase()} conversions with preset
              converters:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {categoryPairs.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/convert/${p.categorySlug}/${p.slug}`}
                    className="inline-flex rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-violet-400 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Category FAQ */}
        <section aria-labelledby="faq-heading" className="mt-12">
          <h2
            id="faq-heading"
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            Frequently asked questions
          </h2>
          <dl className="mt-4 space-y-4">
            {faqs.map((faq) => (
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

        {/* Related converters */}
        <section aria-labelledby="related-heading" className="mt-12">
          <h2
            id="related-heading"
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            Related converters
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((c) => {
              const Icon = CONVERTER_ICONS[c.id];
              return (
                <li key={c.id}>
                  <Link
                    href={`/convert/${c.id}`}
                    className="group flex h-full items-start gap-3 rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-[0_8px_30px_rgba(23,15,50,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                  >
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient shadow-lg shadow-violet-500/25"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </span>
                    <span>
                      <span className="block font-display text-sm font-bold text-zinc-900">
                        {c.h1}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-zinc-600">
                        {c.blurb}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 transition group-hover:gap-2">
                        Open
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
}
