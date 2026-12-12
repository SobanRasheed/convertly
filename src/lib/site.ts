/**
 * Site-wide constants for Convertly.
 *
 * SITE_URL is used by sitemap.ts and robots.ts. Set NEXT_PUBLIC_SITE_URL
 * at build time to the production domain, or edit the fallback below.
 */
export const SITE_NAME = "Convertly";
export const SITE_TAGLINE = "Every unit, instantly.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://convertly.app";
