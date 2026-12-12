/**
 * Unit tables for Convertly — the single source of truth for all 10
 * converters. Non-technical readers: this file lists every unit and how
 * big it is compared to its converter's base unit. To add a converter,
 * copy one block below and adjust the numbers.
 *
 * Every converter except temperature is factor-based: converting is
 * value * fromFactor / toFactor. Temperature uses real formulas through
 * a Celsius pivot (see convertTemperature below).
 *
 * Unit definitions ported from the ToolSpark project (length, weight,
 * temperature, data storage, speed, area) plus four new converters
 * (volume, time, energy, pressure) using the exact factors specified.
 */

export type ConverterId =
  | "length"
  | "weight"
  | "temperature"
  | "data-storage"
  | "speed"
  | "area"
  | "volume"
  | "time"
  | "energy"
  | "pressure";

export type UnitDef = {
  /** Machine id, stable across renders */
  id: string;
  /** Human label shown in the select, e.g. "Centimeter (cm)" */
  label: string;
  /** Short symbol shown in result lines, e.g. "cm" */
  symbol: string;
  /** Size in the converter's base unit (ignored for temperature) */
  factor: number;
  /** True for decimal (SI) data units, false for binary (IEC) ones */
  siGroup?: boolean;
};

export type QuickConversion = {
  /** Preset chip label, e.g. "kg → lbs" */
  label: string;
  from: string;
  to: string;
  /** Sensible default value applied when the chip is clicked */
  value: number;
};

/** One row of the static "Common conversions" table. */
export type CommonRow = {
  value: number;
  from: string;
  to: string;
};

export type ConverterDef = {
  id: ConverterId;
  /** Short card title, e.g. "Length" */
  title: string;
  /** Exact H1 of the page, e.g. "Length Converter" */
  h1: string;
  /** One-line description used on cards and in the header */
  blurb: string;
  /** Rough grouping shown on the homepage grid */
  category: string;
  metaTitle: string;
  metaDescription: string;
  units: UnitDef[];
  /** Units selected when the page loads */
  defaultFrom: string;
  defaultTo: string;
  quickConversions: QuickConversion[];
  common: CommonRow[];
  /** Optional footnote under the common-conversions table */
  tableNote?: string;
  /** 100-150 word explainer paragraph */
  explainer: string;
  /** Three sibling converter ids linked at the bottom of the page */
  related: ConverterId[];
};

export const converters: ConverterDef[] = [
  {
    id: "length",
    title: "Length",
    h1: "Length Converter",
    blurb: "Metric and imperial distances, from millimeters to miles.",
    category: "Everyday",
    metaTitle: "Length Converter — mm, cm, m, km, in, ft, yd, mi | Convertly",
    metaDescription:
      "Free length converter for mm, cm, m, km, in, ft, yd and mi. Convert centimeters to inches or kilometers to miles instantly in your browser. No signup.",
    defaultFrom: "cm",
    defaultTo: "in",
    units: [
      { id: "mm", label: "Millimeter (mm)", symbol: "mm", factor: 0.001 },
      { id: "cm", label: "Centimeter (cm)", symbol: "cm", factor: 0.01 },
      { id: "m", label: "Meter (m)", symbol: "m", factor: 1 },
      { id: "km", label: "Kilometer (km)", symbol: "km", factor: 1000 },
      // Exact definition: 1 inch = 25.4 mm
      { id: "in", label: "Inch (in)", symbol: "in", factor: 0.0254 },
      { id: "ft", label: "Foot (ft)", symbol: "ft", factor: 0.3048 },
      { id: "yd", label: "Yard (yd)", symbol: "yd", factor: 0.9144 },
      { id: "mi", label: "Mile (mi)", symbol: "mi", factor: 1609.344 },
    ],
    quickConversions: [
      { label: "cm → in", from: "cm", to: "in", value: 180 },
      { label: "km → mi", from: "km", to: "mi", value: 10 },
      { label: "ft → m", from: "ft", to: "m", value: 6 },
      { label: "in → cm", from: "in", to: "cm", value: 1 },
    ],
    common: [
      { value: 180, from: "cm", to: "in" },
      { value: 1, from: "km", to: "mi" },
      { value: 1, from: "mi", to: "km" },
      { value: 6, from: "ft", to: "m" },
      { value: 1, from: "in", to: "mm" },
      { value: 12, from: "in", to: "ft" },
      { value: 1, from: "yd", to: "m" },
      { value: 10, from: "km", to: "mi" },
    ],
    explainer:
      "The length converter handles the two measurement systems most of the world switches between daily: metric units like millimeters, centimeters, meters and kilometers, and imperial or US customary units like inches, feet, yards and miles. All factors are exact by international agreement — one inch is defined as precisely 25.4 millimeters — so results are as accurate as your input. Students use it for geometry homework, engineers for drawings and site plans, runners for race distances, and travelers for height signs and maps abroad. Type any value, pick your units, and the result appears instantly as you type — no submit button, no page reload, nothing sent to a server. The common-conversions table below lists the pairs people search for most, and the swap button flips direction without clearing your number.",
    related: ["area", "volume", "speed"],
  },
  {
    id: "weight",
    title: "Weight & Mass",
    h1: "Weight & Mass Converter",
    blurb: "Milligrams to metric tons, ounces and pounds to stone.",
    category: "Everyday",
    metaTitle: "Weight & Mass Converter — mg, g, kg, t, oz, lb, st | Convertly",
    metaDescription:
      "Convert weight and mass between mg, g, kg, metric tons, oz, lb and stone with exact factors. Instant results, free, runs in your browser. No signup.",
    defaultFrom: "kg",
    defaultTo: "lb",
    units: [
      { id: "mg", label: "Milligram (mg)", symbol: "mg", factor: 0.000001 },
      { id: "g", label: "Gram (g)", symbol: "g", factor: 0.001 },
      { id: "kg", label: "Kilogram (kg)", symbol: "kg", factor: 1 },
      { id: "t", label: "Metric ton (t)", symbol: "t", factor: 1000 },
      { id: "oz", label: "Ounce (oz)", symbol: "oz", factor: 0.028349523125 },
      { id: "lb", label: "Pound (lb)", symbol: "lb", factor: 0.45359237 },
      { id: "st", label: "Stone (st)", symbol: "st", factor: 6.35029318 },
    ],
    quickConversions: [
      { label: "kg → lbs", from: "kg", to: "lb", value: 80 },
      { label: "lbs → kg", from: "lb", to: "kg", value: 150 },
      { label: "oz → g", from: "oz", to: "g", value: 8 },
      { label: "st → kg", from: "st", to: "kg", value: 12 },
    ],
    common: [
      { value: 1, from: "kg", to: "lb" },
      { value: 1, from: "lb", to: "g" },
      { value: 1, from: "oz", to: "g" },
      { value: 1, from: "st", to: "kg" },
      { value: 1, from: "t", to: "lb" },
      { value: 150, from: "lb", to: "kg" },
      { value: 1, from: "lb", to: "oz" },
      { value: 100, from: "g", to: "oz" },
    ],
    explainer:
      "This weight and mass converter covers metric units from milligrams to metric tons alongside ounces, pounds and stone. The core definitions are exact: one pound is 453.59237 grams, one stone is 6.35029318 kilograms, and one ounce is 28.349523125 grams. Physicists will note we are quietly treating weight and mass as the same thing, which is fine for everyday use on Earth. The converter is handy for recipes written in ounces, gym progress tracked in pounds or stone, parcel weights for shipping labels, and science homework. Results update live as you type, the swap button keeps your value while flipping the units, and everything runs in your browser — no signup and no data collection. The table below shows the weight conversions people look up most often.",
    related: ["volume", "temperature", "length"],
  },
  {
    id: "temperature",
    title: "Temperature",
    h1: "Temperature Converter",
    blurb: "Celsius, Fahrenheit and Kelvin with real formulas.",
    category: "Everyday",
    metaTitle: "Temperature Converter — °C, °F, K | Convertly",
    metaDescription:
      "Convert Celsius, Fahrenheit and Kelvin instantly. Real formulas, absolute-zero checking and a common conversions table. Free, no signup, runs in your browser.",
    defaultFrom: "c",
    defaultTo: "f",
    // Factors are unused for temperature; units are ordered C, F, K.
    units: [
      { id: "c", label: "Celsius (°C)", symbol: "°C", factor: 1 },
      { id: "f", label: "Fahrenheit (°F)", symbol: "°F", factor: 1 },
      { id: "k", label: "Kelvin (K)", symbol: "K", factor: 1 },
    ],
    quickConversions: [
      { label: "°C → °F", from: "c", to: "f", value: 25 },
      { label: "°F → °C", from: "f", to: "c", value: 72 },
      { label: "°C → K", from: "c", to: "k", value: 25 },
      { label: "K → °C", from: "k", to: "c", value: 300 },
    ],
    common: [
      { value: 0, from: "c", to: "f" },
      { value: 100, from: "c", to: "f" },
      { value: 25, from: "c", to: "f" },
      { value: -40, from: "c", to: "f" },
      { value: 72, from: "f", to: "c" },
      { value: 98.6, from: "f", to: "c" },
      { value: 273.15, from: "k", to: "c" },
      { value: 373.15, from: "k", to: "c" },
    ],
    explainer:
      "Temperature is the one converter on this site that cannot use simple multiplication factors, so this page uses the real formulas: Fahrenheit and Kelvin are both defined against Celsius, and every calculation goes through it. Water freezes at 0 °C, 32 °F and 273.15 K; it boils at 100 °C, 212 °F and 373.15 K. Cooks use it for oven settings, travelers for weather forecasts, and students for chemistry and physics problems. There is also a physical guard rail: nothing can be colder than absolute zero (−273.15 °C, −459.67 °F, 0 K), so if you type a value below it the converter shows a friendly warning instead of a meaningless number. Results appear as you type, with no signup and nothing stored.",
    related: ["energy", "pressure", "speed"],
  },
  {
    id: "data-storage",
    title: "Data Storage",
    h1: "Data Storage Converter",
    blurb: "Decimal (SI) and binary (IEC) units, clearly separated.",
    category: "Digital",
    metaTitle: "Data Storage Converter — bit, B, kB, KiB, MB, GB, TB | Convertly",
    metaDescription:
      "Convert data storage units: bits, bytes, kB vs KiB, MB vs MiB, GB, TB. SI decimal and IEC binary units clearly separated. Free instant converter, no signup.",
    defaultFrom: "MB",
    defaultTo: "GiB",
    units: [
      { id: "bit", label: "Bit (b)", symbol: "b", factor: 0.125, siGroup: true },
      { id: "B", label: "Byte (B)", symbol: "B", factor: 1, siGroup: true },
      { id: "kB", label: "Kilobyte — kB, 1000 bytes (SI)", symbol: "kB", factor: 1000, siGroup: true },
      { id: "KiB", label: "Kibibyte — KiB, 1024 bytes (IEC)", symbol: "KiB", factor: 1024, siGroup: false },
      { id: "MB", label: "Megabyte — MB (SI)", symbol: "MB", factor: 1_000_000, siGroup: true },
      { id: "MiB", label: "Mebibyte — MiB (IEC)", symbol: "MiB", factor: 1_048_576, siGroup: false },
      { id: "GB", label: "Gigabyte — GB (SI)", symbol: "GB", factor: 1_000_000_000, siGroup: true },
      { id: "GiB", label: "Gibibyte — GiB (IEC)", symbol: "GiB", factor: 1_073_741_824, siGroup: false },
      { id: "TB", label: "Terabyte — TB (SI)", symbol: "TB", factor: 1_000_000_000_000, siGroup: true },
    ],
    quickConversions: [
      { label: "MB → GiB", from: "MB", to: "GiB", value: 100 },
      { label: "GB → MiB", from: "GB", to: "MiB", value: 4 },
      { label: "GiB → GB", from: "GiB", to: "GB", value: 1 },
      { label: "kB → KiB", from: "kB", to: "KiB", value: 1000 },
    ],
    common: [
      { value: 1, from: "kB", to: "B" },
      { value: 1, from: "KiB", to: "B" },
      { value: 1, from: "MB", to: "kB" },
      { value: 1, from: "MiB", to: "KiB" },
      { value: 1, from: "GB", to: "MiB" },
      { value: 1, from: "GiB", to: "GB" },
      { value: 1, from: "TB", to: "GiB" },
      { value: 1, from: "MB", to: "MiB" },
    ],
    tableNote:
      "Binary (IEC) values are exact powers of 1024; decimal (SI) values are exact powers of 1000.",
    explainer:
      "This data storage converter distinguishes between the two families of size units that cause endless confusion. Decimal (SI) units — kilobyte, megabyte, gigabyte, terabyte — step up by 1000 and are used by drive manufacturers and network providers. Binary (IEC) units — kibibyte, mebibyte, gibibyte — step up by 1024 and match how operating systems often report sizes, which is why a drive sold as 500 GB shows up as roughly 465 GiB. The selects here group the two families separately so you always know which one you are using. IT staff use it for provisioning storage, developers for memory budgets, and anyone comparing a download to free disk space. The table below lists the most useful pairs, including the classic GB-to-GiB gap.",
    related: ["time", "energy", "speed"],
  },
  {
    id: "speed",
    title: "Speed",
    h1: "Speed Converter",
    blurb: "m/s, km/h, mph, knots and ft/s.",
    category: "Everyday",
    metaTitle: "Speed Converter — m/s, km/h, mph, kn, ft/s | Convertly",
    metaDescription:
      "Free speed converter for m/s, km/h, mph, knots and ft/s. Convert km/h to mph instantly with exact factors. Runs in your browser, no signup.",
    defaultFrom: "kmh",
    defaultTo: "mph",
    units: [
      { id: "ms", label: "Meters per second (m/s)", symbol: "m/s", factor: 1 },
      { id: "kmh", label: "Kilometers per hour (km/h)", symbol: "km/h", factor: 1 / 3.6 },
      { id: "mph", label: "Miles per hour (mph)", symbol: "mph", factor: 0.44704 },
      { id: "kn", label: "Knot (kn)", symbol: "kn", factor: 1852 / 3600 },
      { id: "fts", label: "Feet per second (ft/s)", symbol: "ft/s", factor: 0.3048 },
    ],
    quickConversions: [
      { label: "km/h → mph", from: "kmh", to: "mph", value: 100 },
      { label: "mph → km/h", from: "mph", to: "kmh", value: 60 },
      { label: "m/s → km/h", from: "ms", to: "kmh", value: 10 },
      { label: "kn → km/h", from: "kn", to: "kmh", value: 22 },
    ],
    common: [
      { value: 100, from: "kmh", to: "mph" },
      { value: 60, from: "mph", to: "kmh" },
      { value: 1, from: "ms", to: "kmh" },
      { value: 10, from: "ms", to: "mph" },
      { value: 1, from: "kn", to: "kmh" },
      { value: 22, from: "kn", to: "kmh" },
      { value: 60, from: "mph", to: "fts" },
      { value: 1, from: "fts", to: "kmh" },
    ],
    explainer:
      "The speed converter covers meters per second, kilometers per hour, miles per hour, knots and feet per second. The factors are exact where the definitions allow: one mph is 0.44704 m/s and one knot is one nautical mile (1852 m) per hour. Drivers converting between European and US speed limits, cyclists comparing paces, sailors and pilots working with knots, and students checking physics answers will all find it useful. Values update live as you type, the swap button reverses the direction without losing your number, and the whole conversion runs in your browser with no signup. The table below shows the conversions people search for most, including the ever-popular 100 km/h to mph.",
    related: ["length", "time", "temperature"],
  },
  {
    id: "area",
    title: "Area",
    h1: "Area Converter",
    blurb: "Square meters, acres, hectares and square miles.",
    category: "Everyday",
    metaTitle: "Area Converter — m², ft², acre, hectare, km², mi² | Convertly",
    metaDescription:
      "Convert area instantly: m², ft², yd², acres, hectares, km² and mi². Exact factors, live results and a common conversions table. Free, no signup.",
    defaultFrom: "m2",
    defaultTo: "ft2",
    units: [
      { id: "m2", label: "Square meter (m²)", symbol: "m²", factor: 1 },
      { id: "ft2", label: "Square foot (ft²)", symbol: "ft²", factor: 0.09290304 },
      { id: "yd2", label: "Square yard (yd²)", symbol: "yd²", factor: 0.83612736 },
      { id: "ac", label: "Acre (ac)", symbol: "ac", factor: 4046.8564224 },
      { id: "ha", label: "Hectare (ha)", symbol: "ha", factor: 10000 },
      { id: "km2", label: "Square kilometer (km²)", symbol: "km²", factor: 1_000_000 },
      { id: "mi2", label: "Square mile (mi²)", symbol: "mi²", factor: 2_589_988.110336 },
    ],
    quickConversions: [
      { label: "m² → ft²", from: "m2", to: "ft2", value: 100 },
      { label: "ha → ac", from: "ha", to: "ac", value: 5 },
      { label: "ac → m²", from: "ac", to: "m2", value: 1 },
      { label: "km² → mi²", from: "km2", to: "mi2", value: 10 },
    ],
    common: [
      { value: 100, from: "m2", to: "ft2" },
      { value: 1, from: "ft2", to: "m2" },
      { value: 1, from: "ha", to: "ac" },
      { value: 1, from: "ac", to: "m2" },
      { value: 1, from: "km2", to: "mi2" },
      { value: 1, from: "mi2", to: "km2" },
      { value: 1, from: "yd2", to: "m2" },
      { value: 1, from: "ha", to: "m2" },
    ],
    explainer:
      "The area converter switches between square meters and square feet, plus the land units people actually use: acres, hectares, square kilometers and square miles. One acre is 4046.8564224 square meters and one hectare is exactly 10,000 square meters, or about 2.471 acres. Estate agents use it for listings that mix imperial and metric plots, farmers and land surveyors for field sizes, and homeowners comparing floor plans or garden areas across countries. Results appear instantly as you type, with no signup and nothing sent to a server — the whole conversion runs in your browser. The table below collects the most-requested pairs, from square feet to square meters to hectares and acres.",
    related: ["length", "volume", "speed"],
  },
  {
    id: "volume",
    title: "Volume",
    h1: "Volume Converter",
    blurb: "Milliliters, liters, US and imperial cups and gallons.",
    category: "Everyday",
    metaTitle: "Volume Converter — mL, L, gal, cups, tsp, m³ | Convertly",
    metaDescription:
      "Convert volume and cooking units: mL, L, m³, US cups, teaspoons, pints and gallons, plus imperial measures. Exact legal definitions, instant results, free.",
    defaultFrom: "l",
    defaultTo: "gal",
    // Base unit: 1 mL. All factors are exact legal definitions in mL.
    units: [
      { id: "ml", label: "Milliliter (mL)", symbol: "mL", factor: 1 },
      { id: "l", label: "Liter (L)", symbol: "L", factor: 1000 },
      { id: "m3", label: "Cubic meter (m³)", symbol: "m³", factor: 1_000_000 },
      { id: "cm3", label: "Cubic centimeter (cm³)", symbol: "cm³", factor: 1 },
      { id: "tsp", label: "Teaspoon, US (tsp)", symbol: "tsp", factor: 4.92892159375 },
      { id: "tbsp", label: "Tablespoon, US (tbsp)", symbol: "tbsp", factor: 14.78676478125 },
      { id: "floz", label: "Fluid ounce, US (fl oz)", symbol: "fl oz", factor: 29.5735295625 },
      { id: "cup", label: "Cup, US legal (cup)", symbol: "cup", factor: 236.5882365 },
      { id: "pint", label: "Pint, US liquid (pt)", symbol: "pt US", factor: 473.176473 },
      { id: "qt", label: "Quart, US liquid (qt)", symbol: "qt US", factor: 946.352946 },
      { id: "gal", label: "Gallon, US (gal)", symbol: "gal US", factor: 3785.411784 },
      { id: "pintimp", label: "Pint, imperial (pt imp)", symbol: "pt imp", factor: 568.26125 },
      { id: "galimp", label: "Gallon, imperial (gal imp)", symbol: "gal imp", factor: 4546.09 },
      { id: "in3", label: "Cubic inch (in³)", symbol: "in³", factor: 16.387064 },
      { id: "ft3", label: "Cubic foot (ft³)", symbol: "ft³", factor: 28316.846592 },
    ],
    quickConversions: [
      { label: "L → gal US", from: "l", to: "gal", value: 5 },
      { label: "gal US → L", from: "gal", to: "l", value: 10 },
      { label: "mL → tsp US", from: "ml", to: "tsp", value: 15 },
      { label: "cup US → mL", from: "cup", to: "ml", value: 2 },
    ],
    common: [
      { value: 1, from: "l", to: "gal" },
      { value: 1, from: "gal", to: "l" },
      { value: 1, from: "cup", to: "ml" },
      { value: 1, from: "tsp", to: "ml" },
      { value: 1, from: "tbsp", to: "floz" },
      { value: 1, from: "galimp", to: "l" },
      { value: 1, from: "pint", to: "cup" },
      { value: 1, from: "ft3", to: "l" },
    ],
    explainer:
      "This volume converter bridges kitchen measuring cups and scientific glassware. On the US customary side it uses the exact legal definitions: one teaspoon is 4.92892159375 mL, one cup is 236.5882365 mL, and one US gallon is 3785.411784 mL. Imperial pints and gallons (568.26125 mL and 4546.09 mL) are listed separately because a British pint is famously not a US pint — it holds about 20% more. Home cooks scale recipes, bartenders check pour sizes, and labs convert between milliliters, liters and cubic units. Everything runs live in your browser: type a value, pick the units, and the result appears as you type. The table below shows the conversions cooks and engineers reach for most.",
    related: ["weight", "area", "length"],
  },
  {
    id: "time",
    title: "Time",
    h1: "Time Converter",
    blurb: "Milliseconds to average Gregorian months and years.",
    category: "Everyday",
    metaTitle: "Time Converter — ms, s, min, h, days, weeks, years | Convertly",
    metaDescription:
      "Convert time units from milliseconds to years: seconds, minutes, hours, days, weeks and average Gregorian months and years. Instant, free, browser-based.",
    defaultFrom: "d",
    defaultTo: "h",
    // Base unit: 1 second. Month and year use average Gregorian values.
    units: [
      { id: "ms", label: "Millisecond (ms)", symbol: "ms", factor: 0.001 },
      { id: "s", label: "Second (s)", symbol: "s", factor: 1 },
      { id: "min", label: "Minute (min)", symbol: "min", factor: 60 },
      { id: "h", label: "Hour (h)", symbol: "h", factor: 3600 },
      { id: "d", label: "Day (d)", symbol: "d", factor: 86400 },
      { id: "wk", label: "Week (wk)", symbol: "wk", factor: 604800 },
      { id: "mo", label: "Month — average Gregorian (mo)", symbol: "mo", factor: 2629746 },
      { id: "yr", label: "Year — average Gregorian (yr)", symbol: "yr", factor: 31556952 },
    ],
    quickConversions: [
      { label: "h → min", from: "h", to: "min", value: 2 },
      { label: "min → s", from: "min", to: "s", value: 5 },
      { label: "day → h", from: "d", to: "h", value: 3 },
      { label: "week → day", from: "wk", to: "d", value: 2 },
    ],
    common: [
      { value: 1, from: "h", to: "min" },
      { value: 1, from: "d", to: "h" },
      { value: 1, from: "wk", to: "d" },
      { value: 1, from: "yr", to: "wk" },
      { value: 1, from: "mo", to: "d" },
      { value: 1, from: "yr", to: "d" },
      { value: 90, from: "min", to: "h" },
      { value: 1, from: "ms", to: "s" },
    ],
    tableNote:
      "Month and year conversions use average Gregorian values (1 month = 30.44 days, 1 year = 365.24 days). Calendar months vary from 28 to 31 days.",
    explainer:
      "The time converter handles milliseconds through years, using exact factors for the units that are defined — 60 seconds to the minute, 24 hours to the day, 7 days to the week — and average values where nature refuses to cooperate. Months and years vary in length, so this converter uses the average Gregorian month of about 30.44 days and the average Gregorian year of 365.24 days (52.18 weeks), the same figures standards bodies use for multi-year planning. It is useful for project timelines, converting run times, comparing data-retention windows, and homework involving rates and durations. Values update as you type, the swap button keeps your number while flipping direction, and nothing leaves your browser.",
    related: ["speed", "data-storage", "energy"],
  },
  {
    id: "energy",
    title: "Energy",
    h1: "Energy Converter",
    blurb: "Joules, calories, kWh, BTU and electronvolts.",
    category: "Science & engineering",
    metaTitle: "Energy Converter — J, kJ, cal, kcal, kWh, BTU | Convertly",
    metaDescription:
      "Convert energy units instantly: J, kJ, cal, kcal, Wh, kWh, BTU, ft·lbf and eV. Exact thermochemical and IT factors. Free, no signup, browser-based.",
    defaultFrom: "kwh",
    defaultTo: "kj",
    // Base unit: 1 joule.
    units: [
      { id: "j", label: "Joule (J)", symbol: "J", factor: 1 },
      { id: "kj", label: "Kilojoule (kJ)", symbol: "kJ", factor: 1000 },
      { id: "cal", label: "Calorie, thermochemical (cal)", symbol: "cal", factor: 4.184 },
      { id: "kcal", label: "Kilocalorie / food Calorie (kcal)", symbol: "kcal", factor: 4184 },
      { id: "wh", label: "Watt-hour (Wh)", symbol: "Wh", factor: 3600 },
      { id: "kwh", label: "Kilowatt-hour (kWh)", symbol: "kWh", factor: 3_600_000 },
      { id: "ev", label: "Electronvolt (eV)", symbol: "eV", factor: 1.602176634e-19 },
      { id: "btu", label: "British thermal unit, IT (BTU)", symbol: "BTU", factor: 1055.05585 },
      { id: "ftlbf", label: "Foot-pound-force (ft·lbf)", symbol: "ft·lbf", factor: 1.3558179483314 },
    ],
    quickConversions: [
      { label: "kWh → J", from: "kwh", to: "j", value: 1 },
      { label: "kcal → kJ", from: "kcal", to: "kj", value: 100 },
      { label: "eV → J", from: "ev", to: "j", value: 1 },
      { label: "BTU → Wh", from: "btu", to: "wh", value: 1 },
    ],
    common: [
      { value: 1, from: "kwh", to: "kj" },
      { value: 1, from: "kwh", to: "j" },
      { value: 1, from: "kcal", to: "kj" },
      { value: 1, from: "cal", to: "j" },
      { value: 1, from: "wh", to: "j" },
      { value: 1, from: "btu", to: "j" },
      { value: 1, from: "ftlbf", to: "j" },
      { value: 1, from: "ev", to: "j" },
    ],
    explainer:
      "The energy converter spans the units that show up in kitchens, gym apps, physics classes and utility bills. The thermochemical calorie is exactly 4.184 joules, one watt-hour is 3600 joules, one kilowatt-hour is 3.6 megajoules, and the international-table British thermal unit is 1055.05585 joules — the values used on this page. The electronvolt (1.602176634e-19 J) is included for physics work. Use it to check nutrition labels (kcal versus kilojoules, which much of the world requires), compare electricity usage, or verify homework. Conversions run entirely in your browser and update as you type. The table below lists the everyday pairs, and the quick chips cover one-click cases like kilowatt-hours to joules.",
    related: ["temperature", "time", "pressure"],
  },
  {
    id: "pressure",
    title: "Pressure",
    h1: "Pressure Converter",
    blurb: "Pascals, bars, atmospheres, psi, torr and mmHg.",
    category: "Science & engineering",
    metaTitle: "Pressure Converter — Pa, kPa, bar, atm, psi, mmHg | Convertly",
    metaDescription:
      "Convert pressure units instantly: Pa, kPa, bar, mbar, atm, psi, torr and mmHg. Exact standard-atmosphere factors. Free, browser-based, no signup.",
    defaultFrom: "bar",
    defaultTo: "psi",
    // Base unit: 1 pascal.
    units: [
      { id: "pa", label: "Pascal (Pa)", symbol: "Pa", factor: 1 },
      { id: "kpa", label: "Kilopascal (kPa)", symbol: "kPa", factor: 1000 },
      { id: "bar", label: "Bar (bar)", symbol: "bar", factor: 100000 },
      { id: "mbar", label: "Millibar (mbar)", symbol: "mbar", factor: 100 },
      { id: "atm", label: "Atmosphere, standard (atm)", symbol: "atm", factor: 101325 },
      { id: "psi", label: "Pound per square inch (psi)", symbol: "psi", factor: 6894.757293168 },
      { id: "torr", label: "Torr (torr)", symbol: "torr", factor: 101325 / 760 },
      { id: "mmhg", label: "Millimeter of mercury, conventional (mmHg)", symbol: "mmHg", factor: 133.322387415 },
    ],
    quickConversions: [
      { label: "psi → bar", from: "psi", to: "bar", value: 1 },
      { label: "atm → kPa", from: "atm", to: "kpa", value: 1 },
      { label: "bar → kPa", from: "bar", to: "kpa", value: 1 },
      { label: "mmHg → kPa", from: "mmhg", to: "kpa", value: 120 },
    ],
    common: [
      { value: 1, from: "atm", to: "kpa" },
      { value: 1, from: "atm", to: "psi" },
      { value: 1, from: "bar", to: "kpa" },
      { value: 1, from: "bar", to: "psi" },
      { value: 1, from: "psi", to: "mbar" },
      { value: 1, from: "atm", to: "torr" },
      { value: 1, from: "mmhg", to: "pa" },
      { value: 1, from: "torr", to: "mbar" },
    ],
    explainer:
      "The pressure converter covers pascals, kilopascals, bars, millibars, atmospheres, psi, torr and millimeters of mercury — the units used by meteorologists, tire gauges, divers, engineers and medical staff. The standard atmosphere is defined as exactly 101,325 pascals, one psi is 6894.757293168 Pa, and torr is exactly 101325/760 Pa; the conventional mmHg (133.322387415 Pa) is close to but not identical with torr, and this page keeps them separate. Use it for weather maps (mbar), US tire pressures (psi), European ones (bar), and vacuum work in torr. Results update live as you type, with no signup and no data leaving your browser. The table below lists the pairs people look up most.",
    related: ["energy", "temperature", "volume"],
  },
];

/** Look up a converter definition by id (slug). */
export function getConverter(id: string): ConverterDef | undefined {
  return converters.find((c) => c.id === id);
}

/**
 * Temperature conversion formulas. Each function converts FROM the key's
 * scale TO Celsius (the intermediate base). "toC" then "fromC" compose into
 * any pair. Kelvin is absolute-zero-aware via the guard in the UI.
 */
const TO_CELSIUS: Record<string, (v: number) => number> = {
  c: (v) => v,
  f: (v) => ((v - 32) * 5) / 9,
  k: (v) => v - 273.15,
};

const FROM_CELSIUS: Record<string, (c: number) => number> = {
  c: (c) => c,
  f: (c) => (c * 9) / 5 + 32,
  k: (c) => c + 273.15,
};

export function convertTemperature(value: number, from: string, to: string): number {
  const toC = TO_CELSIUS[from];
  const fromC = FROM_CELSIUS[to];
  if (!toC || !fromC) return NaN;
  return fromC(toC(value));
}

/** Convert between factor-based units. */
export function convertUnits(value: number, from: UnitDef, to: UnitDef): number {
  if (to.factor === 0) return NaN;
  return (value * from.factor) / to.factor;
}

/** Convert any value for any converter, dispatching on the converter id. */
export function convert(def: ConverterDef, value: number, from: UnitDef, to: UnitDef): number {
  if (def.id === "temperature") return convertTemperature(value, from.id, to.id);
  return convertUnits(value, from, to);
}

/**
 * Format a result for display: up to 6 significant digits, trailing zeros
 * stripped, exponent notation only for extreme magnitudes. Ported from
 * the ToolSpark project so both sites display identically.
 */
export function formatResult(value: number, decimals?: number): string {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e15 || abs < 1e-9) {
    return value.toExponential(3).replace(/\.?0+e/, "e");
  }
  if (decimals !== undefined) {
    return stripZeros(value.toFixed(decimals));
  }
  // 6 significant digits
  const digits = 6 - Math.max(1, Math.ceil(Math.log10(abs)) - 1);
  const fixed = Math.max(0, Math.min(15, digits));
  return stripZeros(value.toFixed(fixed));
}

/**
 * Slightly rounder format for the static tables: 4 significant digits,
 * which keeps rows like "180 cm = 70.87 in" easy to scan.
 */
export function formatCompact(value: number, decimals?: number): string {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e15 || abs < 1e-9) {
    return value.toExponential(3).replace(/\.?0+e/, "e");
  }
  if (decimals !== undefined) {
    return stripZeros(value.toFixed(decimals));
  }
  const digits = 4 - 1 - Math.floor(Math.log10(abs));
  const fixed = Math.max(0, Math.min(15, digits));
  return stripZeros(value.toFixed(fixed));
}

function stripZeros(s: string): string {
  if (s.includes(".")) {
    return s.replace(/\.?0+$/, "");
  }
  return s;
}

/** Absolute zero in each temperature scale, for the UI guard. */
export const ABSOLUTE_ZERO: Record<string, number> = {
  c: -273.15,
  f: -459.67,
  k: 0,
};
