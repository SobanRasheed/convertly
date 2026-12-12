/**
 * Shared renderer for Convertly's social preview images (Open Graph and
 * Twitter), used by src/app/opengraph-image.tsx,
 * src/app/twitter-image.tsx and the per-converter
 * src/app/convert/[slug]/opengraph-image.tsx — one implementation, three
 * routes.
 *
 * Canvas: 1200x630, white background, soft lavender corner blobs, the
 * Convertly wordmark with gradient "ly", a headline (gradient segments
 * where tasteful) and a subline.
 */

import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

export type OgSegment = {
  text: string;
  /** Render this segment with the brand gradient. */
  gradient?: boolean;
};

const BRAND_GRADIENT_TEXT = {
  backgroundImage:
    "linear-gradient(94deg, #7C3AED 0%, #EC4899 52%, #F97316 100%)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  color: "transparent",
} as const;

export function renderOgImage({
  headline,
  subline,
}: {
  headline: OgSegment[];
  subline: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#FFFFFF",
          position: "relative",
        }}
      >
        {/* Soft lavender corner blobs */}
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -140,
            width: 440,
            height: 440,
            borderRadius: 440,
            backgroundColor: "#F7F5FF",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -180,
            left: -120,
            width: 400,
            height: 400,
            borderRadius: 400,
            backgroundColor: "#F7F5FF",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: 72,
          }}
        >
          {/* Wordmark */}
          <div
            style={{
              display: "flex",
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            <span style={{ color: "#18181B" }}>Convert</span>
            <span style={BRAND_GRADIENT_TEXT}>ly</span>
          </div>
          {/* Headline */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: -2.5,
              lineHeight: 1.05,
              color: "#18181B",
            }}
          >
            {headline.map((segment, index) => (
              <span
                key={index}
                style={segment.gradient ? BRAND_GRADIENT_TEXT : undefined}
              >
                {segment.text}
              </span>
            ))}
          </div>
          {/* Subline */}
          <div style={{ display: "flex", fontSize: 30, color: "#52525B" }}>
            <span>{subline}</span>
          </div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
