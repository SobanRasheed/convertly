import type { MetadataRoute } from "next";
import { converters } from "@/data/units";
import { pairs } from "@/data/pairs";
import { guides } from "@/data/guides";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Use the build date so search engines see a fresh lastModified on each
  // deploy instead of a hardcoded (and eventually stale) value.
  const now = new Date().toISOString().slice(0, 10);
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...converters.map((c) => ({
      url: `${SITE_URL}/convert/${c.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Preset "X to Y" pair pages — the long-tail SEO surface.
    ...pairs.map((p) => ({
      url: `${SITE_URL}/convert/${p.categorySlug}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Content guides.
    ...guides.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    },
  ];
}
