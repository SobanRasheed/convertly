import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/data/guides";
import { ChevronRight } from "lucide-react";

type PageParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: PageParams) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      {/* Breadcrumb: Home > Guides > title */}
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
            <span>Guides</span>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-700">
            {guide.h1}
          </li>
        </ol>
      </nav>

      <header className="mt-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          {guide.h1}
        </h1>
      </header>

      <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-600 sm:text-base">
        {guide.intro.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {guide.sections.map((section) => (
        <section
          key={section.heading}
          aria-labelledby={`guide-${guide.slug}-${section.heading
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}`}
          className="mt-12"
        >
          <h2
            id={`guide-${guide.slug}-${section.heading
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}`}
            className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
          >
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-600 sm:text-base">
            {section.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          {section.table && (
            <div className="mt-6 overflow-x-auto rounded-3xl border border-zinc-200/80 bg-white shadow-sm">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <caption className="px-5 pt-4 text-left text-xs font-semibold uppercase tracking-wide text-zinc-500 sm:px-6">
                  {section.table.caption}
                </caption>
                <thead>
                  <tr className="border-b border-zinc-200/80 bg-[#F7F5FF] text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    {section.table.headers.map((header) => (
                      <th scope="col" key={header} className="px-5 py-3 sm:px-6">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr
                      key={row.join("|")}
                      className="border-b border-zinc-100 last:border-b-0"
                    >
                      {row.map((cell, i) => (
                        <td
                          key={i}
                          className={
                            i === 0
                              ? "px-5 py-3 font-medium text-zinc-700 sm:px-6"
                              : "px-5 py-3 text-zinc-600 sm:px-6"
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {section.table.note && (
                <p className="px-5 py-3 text-xs text-zinc-500 sm:px-6">
                  {section.table.note}
                </p>
              )}
            </div>
          )}
        </section>
      ))}

      {/* Related converters and preset pairs */}
      <section aria-labelledby="related-heading" className="mt-12">
        <h2
          id="related-heading"
          className="font-display text-xl font-bold text-zinc-900 sm:text-2xl"
        >
          Related converters
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {guide.relatedConverters.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-violet-400 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {guide.relatedPairs.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex rounded-full border border-transparent bg-brand-gradient px-3.5 py-1.5 text-xs font-semibold text-white shadow transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
