/**
 * Convertly logo: two gradient arrows in a circle (the swap symbol),
 * drawn inline as SVG so no image assets are needed.
 *
 * `gradientId` must be unique per page instance — the header and footer
 * each pass their own id to keep the DOM free of duplicate SVG ids.
 */
export function ConvertlyLogo({
  gradientId,
  className = "h-9 w-9",
}: {
  gradientId: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Convertly logo"
      fill="none"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="48"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="0.55" stopColor="#EC4899" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="19"
        stroke={`url(#${gradientId})`}
        strokeWidth="4"
      />
      {/* Arrow pointing right (top) */}
      <path
        d="M14 19h15m-4-4 4 4-4 4"
        stroke={`url(#${gradientId})`}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrow pointing left (bottom) */}
      <path
        d="M34 29H19m4-4-4 4 4 4"
        stroke={`url(#${gradientId})`}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Full wordmark: logo mark + "Convertly" with the "ly" in the brand gradient. */
export function ConvertlyWordmark({
  gradientId,
  className = "h-9",
}: {
  gradientId: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <ConvertlyLogo gradientId={gradientId} />
      <span className="font-display text-xl font-bold tracking-tight text-zinc-900">
        Convert<span className="text-brand-gradient">ly</span>
      </span>
    </span>
  );
}
