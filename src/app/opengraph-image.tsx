import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Convertly — free online unit converter. Every unit, instantly.";

export default function OpenGraphImage() {
  return renderOgImage({
    headline: [
      { text: "Every unit," },
      { text: "instantly.", gradient: true },
    ],
    subline: "10 free converters · 79 units · no signup",
  });
}
