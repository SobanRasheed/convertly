/**
 * Ten hand-crafted spot illustrations, one per converter, drawn with
 * simple geometric primitives — no icon-library glyphs, no text, no
 * emojis. Style: 2.5px strokes on a 120x120 viewBox, rounded friendly
 * shapes, the brand gradient (violet #7C3AED -> pink #EC4899 ->
 * orange #F97316), transparent background.
 *
 * Accessibility: pass `title` when the illustration appears meaningfully
 * (it then renders role="img" + a descriptive <title>); omit it for purely
 * decorative usage next to text (the SVG then becomes aria-hidden).
 *
 * Gradient ids default to one unique id per illustration
 * ("grad-length", "grad-weight", ...). Override `gradientId` only if the
 * same illustration appears twice on one page, so ids never collide.
 */

import type { ReactNode } from "react";
import type { ConverterId } from "@/data/units";

export type IllustrationProps = {
  className?: string;
  /** Unique SVG gradient id — override if two instances share a page. */
  gradientId?: string;
  /** Descriptive title for screen readers. Omit for decorative use. */
  title?: string;
};

type FrameProps = IllustrationProps & {
  defaultGradientId: string;
  children: ReactNode;
};

function Frame({
  className,
  gradientId,
  title,
  defaultGradientId,
  children,
}: FrameProps) {
  const id = gradientId ?? defaultGradientId;
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      {...(title ? { role: "img" } : { "aria-hidden": true })}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient
          id={id}
          x1="0"
          y1="0"
          x2="120"
          y2="120"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="0.55" stopColor="#EC4899" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

/** 1. Length: a ruler tilted at an angle, tick marks, curling measuring tape. */
export function LengthIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-length";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-length" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Ruler body */}
        <g transform="rotate(-16 60 60)">
          <rect x="16" y="52" width="74" height="16" rx="4" />
          <line x1="26" y1="52" x2="26" y2="62" />
          <line x1="36" y1="52" x2="36" y2="58" />
          <line x1="46" y1="52" x2="46" y2="62" />
          <line x1="56" y1="52" x2="56" y2="58" />
          <line x1="66" y1="52" x2="66" y2="62" />
          <line x1="76" y1="52" x2="76" y2="58" />
          <line x1="86" y1="52" x2="86" y2="62" />
        </g>
        {/* Tape peeling off the end, curling up */}
        <path d="M88 50h10a9 9 0 1 0-9-9" />
        <circle cx="89" cy="41" r="2.5" fill={g} stroke="none" />
        {/* Dashed measurement baseline with end ticks */}
        <path d="M22 100h76" strokeDasharray="7 6" />
        <line x1="22" y1="94" x2="22" y2="106" />
        <line x1="98" y1="94" x2="98" y2="106" />
      </g>
    </Frame>
  );
}

/** 2. Weight: a mechanical scale with dial and needle, kettlebell beside it. */
export function WeightIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-weight";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-weight" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Dial */}
        <circle cx="48" cy="42" r="17" />
        <line x1="48" y1="27" x2="48" y2="32" />
        <line x1="33" y1="42" x2="38" y2="42" />
        <line x1="58" y1="42" x2="63" y2="42" />
        {/* Needle pointing up-right */}
        <line x1="48" y1="42" x2="58" y2="32" />
        <circle cx="48" cy="42" r="2.5" fill={g} stroke="none" />
        {/* Stand and platform */}
        <line x1="48" y1="59" x2="48" y2="66" />
        <rect x="32" y="66" width="32" height="9" rx="3.5" />
        <rect x="24" y="75" width="48" height="7" rx="3.5" />
        {/* Kettlebell */}
        <path d="M85 66a7 7 0 0 1 14 0" />
        <circle cx="92" cy="78" r="11" fill={g} fillOpacity="0.14" />
        {/* Ground lines beneath the kettlebell */}
        <line x1="76" y1="97" x2="108" y2="97" />
        <line x1="82" y1="104" x2="102" y2="104" />
      </g>
    </Frame>
  );
}

/** 3. Temperature: classic thermometer with bulb, droplets and steam lines. */
export function TemperatureIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-temperature";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-temperature" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Thermometer tube + bulb */}
        <rect x="47" y="16" width="11" height="52" rx="5.5" />
        <circle cx="52.5" cy="80" r="12" />
        {/* Mercury column + bulb fill */}
        <path d="M52.5 44v32" strokeWidth={5} />
        <circle cx="52.5" cy="80" r="6.5" fill={g} stroke="none" />
        {/* Graduation ticks */}
        <line x1="38" y1="28" x2="44" y2="28" />
        <line x1="38" y1="40" x2="44" y2="40" />
        <line x1="38" y1="52" x2="44" y2="52" />
        {/* Three temperature droplets */}
        <path d="M82 32c4 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2-6 6-11" />
        <path d="M96 58c3 4 4.5 6 4.5 8a4.5 4.5 0 1 1-9 0c0-2 1.5-4 4.5-8" />
        <path d="M84 84c2.5 3.5 4 5.5 4 7.5a4 4 0 1 1-8 0c0-2 1.5-4 4-7.5" />
        {/* Steam / motion lines */}
        <path d="M26 18c3-2 6-2 9 0" />
        <path d="M22 28c2.5-1.5 5-1.5 7.5 0" />
      </g>
    </Frame>
  );
}

/** 4. Data storage: two stacked hard drives, activity light, upward arrow. */
export function DataStorageIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-data-storage";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-data-storage" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Upper drive */}
        <rect x="30" y="46" width="66" height="18" rx="5" />
        <path d="M38 60h16" />
        <circle cx="88" cy="55" r="2.5" fill={g} stroke="none" />
        {/* Lower drive, offset */}
        <rect x="22" y="72" width="66" height="18" rx="5" />
        <path d="M30 86h16" />
        <circle cx="80" cy="81" r="2.5" fill={g} stroke="none" />
        {/* Upward arrow above the stack */}
        <path d="M60 36V14" />
        <path d="M50 24l10-10 10 10" />
        {/* Small rising bubbles beside the arrow */}
        <circle cx="44" cy="40" r="2" fill={g} stroke="none" />
        <circle cx="40" cy="30" r="2.5" fill={g} stroke="none" />
        <circle cx="44" cy="20" r="2" fill={g} stroke="none" />
      </g>
    </Frame>
  );
}

/** 5. Speed: a gauge with needle pointing up-right and motion lines. */
export function SpeedIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-speed";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-speed" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Gauge body */}
        <path d="M24 82a36 36 0 1 1 72 0" />
        <path d="M34 82a26 26 0 0 1 8-18" strokeDasharray="5 4" />
        {/* Dial ticks */}
        <line x1="28" y1="66" x2="34" y2="70" />
        <line x1="60" y1="42" x2="60" y2="48" />
        <line x1="92" y1="66" x2="86" y2="70" />
        {/* Needle pointing up-right + hub */}
        <line x1="60" y1="82" x2="82" y2="60" />
        <circle cx="60" cy="82" r="4" fill={g} stroke="none" />
        {/* Base stand */}
        <path d="M44 88h32" />
        <rect x="52" y="88" width="16" height="8" rx="3" />
        {/* Motion lines to the left */}
        <line x1="4" y1="60" x2="14" y2="60" />
        <line x1="0" y1="72" x2="12" y2="72" />
        <line x1="6" y1="84" x2="16" y2="84" />
        <line x1="2" y1="96" x2="10" y2="96" />
      </g>
    </Frame>
  );
}

/** 6. Area: map-style parcel grid, dashed boundary, corner pin markers. */
export function AreaIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-area";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-area" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Dashed parcel boundary */}
        <rect
          x="22"
          y="26"
          width="76"
          height="60"
          rx="8"
          strokeDasharray="7 6"
        />
        {/* Internal parcel divisions */}
        <path d="M60 26v60" />
        <path d="M22 56h76" />
        {/* Field hatching in one parcel */}
        <path d="M30 72l8-8" />
        <path d="M30 81l17-17" />
        {/* Corner pin markers */}
        <line x1="22" y1="26" x2="22" y2="31" />
        <circle cx="22" cy="21" r="4" fill={g} fillOpacity="0.14" />
        <line x1="98" y1="26" x2="98" y2="31" />
        <circle cx="98" cy="21" r="4" fill={g} fillOpacity="0.14" />
        <line x1="22" y1="86" x2="22" y2="91" />
        <circle cx="22" cy="95" r="4" fill={g} fillOpacity="0.14" />
        <line x1="98" y1="86" x2="98" y2="91" />
        <circle cx="98" cy="95" r="4" fill={g} fillOpacity="0.14" />
      </g>
    </Frame>
  );
}

/** 7. Volume: measuring cup with pour spout, graduation lines, a droplet. */
export function VolumeIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-volume";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-volume" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Cup body — large closed trapezoid, wider at the rim */}
        <path d="M30 22h56l-7 68H37z" />
        {/* Pour spout beak flaring out at the top-left of the rim */}
        <path d="M30 22l-12-6" />
        <path d="M30 22l-10 9" />
        {/* Handle on the right */}
        <path d="M86 30c12 3 14 14 11 22-2.5 6-8 9-14 9" />
        {/* Graduation ticks on the inside wall */}
        <line x1="47" y1="48" x2="60" y2="48" />
        <line x1="46" y1="66" x2="61" y2="66" />
        {/* Droplet falling from the spout */}
        <path d="M18 54c4 5 5.5 8 5.5 10.5a5.5 5.5 0 1 1-11 0c0-2.5 1.5-5.5 5.5-10.5" />
        {/* One splash arc under the droplet */}
        <path d="M12 88c2.5-2 5-2 7.5 0" />
      </g>
    </Frame>
  );
}

/** 8. Time: stopwatch with crown button, small clock face behind. */
export function TimeIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-time";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-time" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Clock face behind */}
        <circle cx="42" cy="52" r="22" strokeOpacity="0.55" />
        <path d="M42 52V38" strokeOpacity="0.55" />
        <path d="M42 52h10" strokeOpacity="0.55" />
        <circle cx="42" cy="34" r="1.8" fill={g} stroke="none" strokeOpacity="0.55" />
        <circle cx="58" cy="52" r="1.8" fill={g} stroke="none" strokeOpacity="0.55" />
        <circle cx="42" cy="70" r="1.8" fill={g} stroke="none" strokeOpacity="0.55" />
        <circle cx="26" cy="52" r="1.8" fill={g} stroke="none" strokeOpacity="0.55" />
        {/* Stopwatch body */}
        <circle cx="72" cy="68" r="25" />
        {/* Crown button + stem + side button */}
        <rect x="68" y="35" width="8" height="6" rx="2" />
        <path d="M72 41v2" />
        <path d="M90 50l6-5" />
        {/* Dial ticks at 12, 3, 6, 9 */}
        <line x1="72" y1="47" x2="72" y2="52" />
        <line x1="89" y1="68" x2="94" y2="68" />
        <line x1="72" y1="84" x2="72" y2="89" />
        <line x1="50" y1="68" x2="55" y2="68" />
        {/* Hands + center dot */}
        <path d="M72 68V54" />
        <path d="M72 68l10 6" />
        <circle cx="72" cy="68" r="3" fill={g} stroke="none" />
      </g>
    </Frame>
  );
}

/** 9. Energy: lightning bolt in a rounded hexagon, spark lines around it. */
export function EnergyIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-energy";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-energy" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outer hexagon */}
        <polygon points="60,20 91,38 91,78 60,96 29,78 29,38" />
        {/* Inner hexagon for depth */}
        <polygon
          points="60,31 82,43 82,73 60,85 38,73 38,43"
          strokeOpacity="0.5"
        />
        {/* Lightning bolt */}
        <path
          d="M64 36L48 62h10l-4 22 20-26H64l4-22z"
          fill={g}
          fillOpacity="0.14"
        />
        {/* Spark lines */}
        <path d="M96 32l9-9" />
        <path d="M100 58h11" />
        <path d="M96 84l8 8" />
        <circle cx="105" cy="45" r="2" fill={g} stroke="none" />
        <circle cx="107" cy="72" r="2" fill={g} stroke="none" />
      </g>
    </Frame>
  );
}

/** 10. Pressure: tire with tread ticks, valve stem and pressure gauge. */
export function PressureIllustration(props: IllustrationProps) {
  const id = props.gradientId ?? "grad-pressure";
  const g = `url(#${id})`;
  return (
    <Frame {...props} defaultGradientId="grad-pressure" gradientId={id}>
      <g
        stroke={g}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Tire, rim, hub */}
        <circle cx="46" cy="66" r="30" />
        <circle cx="46" cy="66" r="15" />
        <circle cx="46" cy="66" r="3" fill={g} stroke="none" />
        {/* Tread ticks around the upper-left edge */}
        <line x1="31" y1="40" x2="34" y2="45" />
        <line x1="21" y1="51" x2="26" y2="54" />
        <line x1="16" y1="66" x2="22" y2="66" />
        <line x1="21" y1="81" x2="26" y2="78" />
        <line x1="31" y1="92" x2="34" y2="87" />
        {/* Valve stem connecting tire to gauge */}
        <path d="M67 44l10-4" />
        <rect x="72" y="33" width="8" height="9" rx="2" />
        {/* Pressure gauge with needle */}
        <circle cx="94" cy="34" r="13" />
        <path d="M94 34l6-7" />
        <circle cx="94" cy="34" r="2.5" fill={g} stroke="none" />
        <path d="M84 34h-4" />
      </g>
    </Frame>
  );
}

/** The illustration for each converter id. */
export const CONVERTER_ILLUSTRATIONS: Record<
  ConverterId,
  (props: IllustrationProps) => ReactNode
> = {
  length: LengthIllustration,
  weight: WeightIllustration,
  temperature: TemperatureIllustration,
  "data-storage": DataStorageIllustration,
  speed: SpeedIllustration,
  area: AreaIllustration,
  volume: VolumeIllustration,
  time: TimeIllustration,
  energy: EnergyIllustration,
  pressure: PressureIllustration,
};

/** Descriptive <title> strings, used when an illustration appears meaningfully. */
export const ILLUSTRATION_TITLES: Record<ConverterId, string> = {
  length: "Illustration of a ruler and measuring tape",
  weight: "Illustration of a scale dial and a kettlebell",
  temperature: "Illustration of a thermometer with droplets",
  "data-storage": "Illustration of stacked hard drives with an upward arrow",
  speed: "Illustration of a speedometer with motion lines",
  area: "Illustration of a field parcel map with corner pins",
  volume: "Illustration of a measuring cup with a droplet",
  time: "Illustration of a stopwatch with a clock face",
  energy: "Illustration of a lightning bolt in a hexagon",
  pressure: "Illustration of a tire with a pressure gauge",
};
