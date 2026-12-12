# Convertly

A free, SEO-focused unit-conversion website. Ten converter pages, instant
live results, everything runs in the visitor's browser. A sibling project
of ToolSpark, built by the same team.

## What this site is

Convertly offers ten dedicated converter pages, each designed to rank for
"X converter" searches:

- `/convert/length` — Length Converter (mm, cm, m, km, in, ft, yd, mi)
- `/convert/weight` — Weight & Mass Converter (mg, g, kg, t, oz, lb, stone)
- `/convert/temperature` — Temperature Converter (°C, °F, K)
- `/convert/data-storage` — Data Storage Converter (bit, B, kB, KiB, MB, MiB, GB, GiB, TB)
- `/convert/speed` — Speed Converter (m/s, km/h, mph, kn, ft/s)
- `/convert/area` — Area Converter (m², ft², yd², acre, hectare, km², mi²)
- `/convert/volume` — Volume Converter (mL, L, m³, US kitchen measures, imperial pints/gallons, in³, ft³)
- `/convert/time` — Time Converter (ms, s, min, h, day, week, average Gregorian month/year)
- `/convert/energy` — Energy Converter (J, kJ, cal, kcal, Wh, kWh, eV, BTU, ft·lbf)
- `/convert/pressure` — Pressure Converter (Pa, kPa, bar, mbar, atm, psi, torr, mmHg)

Plus a homepage with search, `/about`, `/privacy`, `sitemap.xml` and
`robots.txt`.

## Running it locally

```bash
npm install   # first time only
npm run dev   # starts on http://localhost:3000
```

Other useful commands:

```bash
npm run build   # production build (must pass with zero type errors)
npm run start   # serve the production build
npm run lint    # ESLint check
```

Requires Node.js 20+ (Next.js 16).

## Where the unit tables live

Everything is defined in one file:

```
src/data/units.ts
```

Each converter is a block in the `converters` list with:

| Field             | What it is                                                        |
| ----------------- | ----------------------------------------------------------------- |
| `units`           | The unit list; each unit has an `id`, `label`, `symbol` and `factor` |
| `factor`          | The unit's size in the converter's base unit (e.g. 1 inch = 0.0254 m) |
| `defaultFrom/To`  | The units pre-selected when the page loads                        |
| `quickConversions`| The 4 preset chips ("cm → in", etc.)                              |
| `common`          | The rows of the static "Common conversions" table (results are computed from the factors, never typed by hand) |
| `explainer`       | The 100-150 word SEO paragraph on the page                       |
| `related`         | The 3 sibling converters linked at the bottom                     |
| `metaTitle` / `metaDescription` | The page's SEO title and description                |

Temperature is the one exception: it cannot use factors, so its math
lives in `convertTemperature()` in the same file (real formulas through
Celsius, with an absolute-zero guard that shows a friendly warning).

## How to add a converter

1. Open `src/data/units.ts` and copy an existing converter block (e.g.
   `length`).
2. Give it a new `id`, `h1` (must end in " Converter"), `metaTitle`,
   `metaDescription`, units, quick chips, common rows and explainer.
3. Add the new `id` to the `ConverterId` type at the top of the file.
4. Pick an icon: add it to the map in `src/lib/icons.ts`.
5. That's it — the page appears at `/convert/<id>`, and it is added
   automatically to the homepage grid, the header drawer, the footer and
   the sitemap.

## Design notes

- Brand gradient: violet `#7C3AED` to pink `#EC4899` to orange `#F97316`,
  defined as Tailwind utilities in `src/app/globals.css`.
- Fonts: Space Grotesk (headings) and Inter (body), loaded via
  `next/font/google` in `src/app/layout.tsx`. If fonts can't be fetched
  offline, remove the two font blocks — the CSS falls back to system fonts.
- The logo is an inline SVG (two gradient swap arrows in a circle); see
  `src/components/convertly-logo.tsx`.

## Spot illustrations

Each converter has its own hand-drawn stroke illustration (no icon-library
glyphs), defined in `src/components/illustrations.tsx`:

- They render on the homepage cards, beside the H1 on every
  `/convert/<id>` page, and on `/about`.
- All strokes use the brand gradient via a `<linearGradient>` whose id
  is unique per illustration (`grad-length`, `grad-weight`, ...). If the
  same illustration ever appears twice on one page, pass a distinct
  `gradientId` prop.
- Pass a `title` prop where the illustration appears meaningfully — it
  then renders `role="img"` with a descriptive `<title>`. Without a
  title it is `aria-hidden="true"` (decorative).

To add an illustration for a new converter: copy one component in that
file, keep it to simple geometric primitives (2.5px strokes, 120x120
viewBox, 15-40 elements), add it to `CONVERTER_ILLUSTRATIONS` and
`ILLUSTRATION_TITLES`.

## Preset "X to Y" conversion pages

Besides the 10 category pages, the site has 54 preset pair pages at
`/convert/<category>/<pair>` (e.g. `/convert/length/cm-to-inches`). All
their data lives in one file:

```
src/data/pairs.ts
```

Each entry defines the pair's slug, category, unit ids, H1, search phrase,
default value, six table values, intro copy and exactly 3 FAQs. The static
table results and the numbers quoted in the FAQs are computed with the
same `convert()` functions from `src/data/units.ts` — never invent them
when adding a pair; run the math (or borrow the converter) and paste the
computed result.

### How to add a new preset pair

1. Open `src/data/pairs.ts` and copy an existing entry (pick one from the
   same category so the tone matches).
2. Set `slug` (short, search-like: "kg-to-lbs"), category/unit ids, H1,
   phrase, a sensible `defaultValue`, six `tableValues` people actually
   search for, and write a fresh 60-90 word intro (do not copy-paste —
   each page should read unique).
3. Write the 3 FAQs and COMPUTE every number in the answers using the
   site's own factors.
4. That's it. The page appears at `/convert/<category>/<slug>`, and it is
   automatically added to the category page's "Convert directly" block,
   the homepage "Popular conversions" list (if you add the slug to
   `POPULAR_PAIR_SLUGS`), the footer (top 8) and the sitemap.

## Guides

Long-form content lives in `src/data/guides.ts` and renders at
`/guides/<slug>`. To add a guide, copy an existing entry: it needs an h1,
meta title/description, intro paragraphs, sections (each with optional
table), and related converter/pair links. Then add a link to it on the
homepage guides strip if you want it discoverable there.

## Social preview images

`src/lib/og.tsx` holds one shared ImageResponse renderer (1200x630, white
background, lavender corner blobs, gradient "ly" wordmark). It is used by:

- `src/app/opengraph-image.tsx` — global Open Graph image
- `src/app/twitter-image.tsx` — reuses the same implementation
- `src/app/convert/[slug]/opengraph-image.tsx` — one per converter
  ("Length Converter" style titles), prerendered at build time
- `src/app/apple-icon.tsx` — 180x180 apple-touch icon

Next.js injects the `<meta property="og:image">` / `twitter:image` /
`apple-touch-icon` tags automatically from these file conventions.

## Before you change the production domain

`src/lib/site.ts` contains `SITE_URL` (used by `sitemap.xml` and
`robots.txt`). Set the `NEXT_PUBLIC_SITE_URL` environment variable at
build time, or edit the fallback in that file.
