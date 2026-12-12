import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Convertly’s privacy policy: conversions happen client-side, nothing is stored, no cookies, no tracking.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-600 sm:text-base">
        <p>
          The short version: Convertly converts units entirely on your
          device. We do not store anything you type, we do not set cookies,
          and we do not track you.
        </p>
        <p>
          <strong className="text-zinc-800">
            Conversions happen client-side.
          </strong>{" "}
          Every conversion runs in your browser using JavaScript. The
          values you enter are never transmitted to us or to any third
          party.
        </p>
        <p>
          <strong className="text-zinc-800">Nothing is stored.</strong>{" "}
          Convertly has no accounts, no database of conversions, and no
          form that submits anywhere. There is nothing to leak.
        </p>
        <p>
          <strong className="text-zinc-800">
            No cookies, no analytics, no tracking.
          </strong>{" "}
          This version of the site sets no cookies and includes no
          analytics or advertising scripts of any kind.
        </p>
        <p>
          If Convertly ever adds optional features that change this, this
          page will be updated first, before the feature ships.
        </p>
      </div>
    </div>
  );
}
