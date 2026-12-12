import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

// If next/font/google is unavailable in an offline environment, remove these
// two blocks — globals.css falls back to system font stacks automatically.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE} Free unit converter`,
    template: "%s | Convertly",
  },
  description:
    "10 free converters for length, weight, temperature, data storage, speed, area, volume, time, energy and pressure. Instant, accurate, browser-based. No signup.",
  // og:image / twitter:image are auto-injected from the file conventions:
  // src/app/opengraph-image.tsx, src/app/twitter-image.tsx and the
  // per-converter src/app/convert/[slug]/opengraph-image.tsx.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} min-h-screen antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-white text-zinc-900">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-violet-700 focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
