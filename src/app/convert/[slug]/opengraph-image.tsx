import { converters, getConverter } from "@/data/units";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Convertly unit converter";

export function generateStaticParams() {
  return converters.map((c) => ({ slug: c.id }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const def = getConverter(slug);
  if (!def) {
    return renderOgImage({
      headline: [{ text: "Convertly", gradient: true }],
      subline: "Every unit, instantly.",
    });
  }
  return renderOgImage({
    headline: [{ text: def.h1, gradient: true }],
    subline: def.blurb,
  });
}
