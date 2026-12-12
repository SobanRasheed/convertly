import type { Metadata } from "next";
import Link from "next/link";
import { LengthIllustration } from "@/components/illustrations";

export const metadata: Metadata = {
  title: "About Convertly",
  description:
    "Convertly is a free unit-conversion site that runs entirely in your browser. No accounts, no data collection, no tracking.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        About Convertly
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-600 sm:text-base">
        <p>
          Convertly is a free unit-conversion website: ten converters for
          length, weight and mass, temperature, data storage, speed, area,
          volume, time, energy and pressure. It exists because most
          converter pages are buried under popups and signup walls, and
          this one is not.
        </p>
        <p>
          The whole site runs in your browser. Every calculation happens
          locally on your device — there is no backend doing math, no
          database of your conversions, no analytics in this version, and
          no cookies. If you type “180” into the length converter, that
          number never leaves your computer.
        </p>
        <figure className="my-10 flex justify-center rounded-3xl border border-violet-200/70 bg-[#F7F5FF] p-8">
          <LengthIllustration
            className="h-28 w-28 sm:h-32 sm:w-32"
            gradientId="grad-about-length"
            title="Illustration of a ruler and measuring tape"
          />
        </figure>
        <p>
          The unit tables use exact published definitions where they exist
          (one inch is precisely 25.4 mm; one US gallon is 3785.411784 mL;
          one standard atmosphere is exactly 101,325 pascals) and clearly
          labeled averages where nature varies (months and years, which
          have no fixed length). Temperature conversions use the real
          formulas, not multiplication shortcuts.
        </p>
        <p>
          Convertly is a free project by the team behind ToolSpark, a tool
          review site. If you spot a conversion that looks wrong,{" "}
          <Link
            href="/convert/length"
            className="font-medium text-violet-700 underline underline-offset-2 hover:text-violet-800"
          >
            double-check it against the tables
          </Link>{" "}
          on any converter page — every number shown is computed from the
          factors in the site’s unit tables, not typed by hand.
        </p>
      </div>
    </div>
  );
}
