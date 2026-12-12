/**
 * Preset "X to Y" conversion pairs — the long-tail SEO data for
 * /convert/[category]/[pair] pages.
 *
 * Each entry: slug, categorySlug, fromUnitId/toUnitId (must exist in the
 * category's units in src/data/units.ts), title-case display names, H1,
 * a sensible default value, 6 table values and exactly 3 FAQs.
 *
 * IMPORTANT: all numeric answers in the FAQs below are computed from the
 * real factors in src/data/units.ts (they have been verified with the
 * same convert() function used to render pages — see the check script
 * noted in the project README). Never edit these numbers by hand; recompute
 * if you change a unit factor.
 *
 * Adding a new preset pair: copy one entry, keep the slug short and
 * search-like ("kg-to-lbs"), compute the FAQ answers with the converter
 * math, and add the pair's category page + sitemap pick up automatically.
 */

import type { ConverterId } from "@/data/units";

export type PairFaq = {
  question: string;
  answer: string;
};

export type PairDef = {
  slug: string;
  categorySlug: ConverterId;
  fromUnitId: string;
  toUnitId: string;
  /** Title-case display name for the "from" unit, e.g. "Centimeters" */
  titleCaseFrom: string;
  /** Title-case display name for the "to" unit, e.g. "Inches" */
  titleCaseTo: string;
  h1: string;
  /** Lowercase search phrase used in copy, e.g. "cm to inches" */
  phrase: string;
  /** Sensible default value for the converter and highlight row */
  defaultValue: number;
  /** Six values for the static common-conversions table */
  tableValues: number[];
  intro: string;
  faqs: PairFaq[];
};

export const pairs: PairDef[] = [
  // ---------------------------------------------------------------- LENGTH
  {
    slug: "cm-to-inches",
    categorySlug: "length",
    fromUnitId: "cm",
    toUnitId: "in",
    titleCaseFrom: "Centimeters",
    titleCaseTo: "Inches",
    h1: "Centimeters to Inches",
    phrase: "cm to inches",
    defaultValue: 180,
    tableValues: [1, 10, 30, 100, 180, 200],
    intro:
      "The centimeter is the everyday metric unit for small measurements — clothing, furniture, school rulers — while the inch rules packaging, screens and tools in the United States. One inch is exactly 25.4 millimeters, which makes one centimeter exactly 254/10000 of an inch: 0.3937007874 inches. That definition is exact by international agreement, so converting cm to inches is pure arithmetic with no rounding hidden in the factor. People doing it most often: online clothing shoppers checking size charts, woodworkers reading mixed plans, students, and anyone comparing a European furniture listing to the space available in a US room.",
    faqs: [
      {
        question: "How many inches is 180 cm?",
        answer:
          "180 cm equals 70.866 inches, because one inch is exactly 2.54 centimeters, so you divide the centimeter value by 2.54.",
      },
      {
        question: "How do I convert cm to inches?",
        answer:
          "Divide the number of centimeters by 2.54, since one inch is defined as exactly 2.54 centimeters. For example, 10 cm divided by 2.54 gives 3.937 inches.",
      },
      {
        question: "How many cm is 5 foot 7 inches?",
        answer:
          "5 feet 7 inches is 67 inches, and 67 inches times 2.54 gives 170.18 centimeters. The reverse conversion, inches to cm, uses the same exact factor.",
      },
    ],
  },
  {
    slug: "inches-to-cm",
    categorySlug: "length",
    fromUnitId: "in",
    toUnitId: "cm",
    titleCaseFrom: "Inches",
    titleCaseTo: "Centimeters",
    h1: "Inches to Centimeters",
    phrase: "inches to cm",
    defaultValue: 70,
    tableValues: [1, 5, 10, 25, 70, 100],
    intro:
      "Converting inches to cm means multiplying by exactly 2.54 — the inch has been defined as precisely 25.4 millimeters since an international agreement in 1959, so there is no estimation involved anywhere in the calculation. That makes this one of the cleanest conversions between the imperial and metric worlds. Screen sizes, wrench and drill bit sets, waist measurements and blueprint dimensions are all quoted in inches in the US, while most of the rest of the planet describes the same objects in centimeters. Engineers, tailors, and travelers bridging the two systems do this conversion constantly.",
    faqs: [
      {
        question: "How many cm is 70 inches?",
        answer:
          "70 inches equals 177.8 centimeters, since one inch is exactly 2.54 centimeters and 70 times 2.54 is 177.8.",
      },
      {
        question: "How do I convert inches to cm?",
        answer:
          "Multiply the number of inches by 2.54. For example, 12 inches times 2.54 equals 30.48 centimeters — the exact length of a one-foot ruler.",
      },
      {
        question: "How many cm is a 55 inch TV?",
        answer:
          "A 55 inch TV screen measures 55 inches diagonally, which is 139.7 centimeters. The inches-to-cm factor of 2.54 applies to the diagonal only, not the width or height.",
      },
    ],
  },
  {
    slug: "feet-to-cm",
    categorySlug: "length",
    fromUnitId: "ft",
    toUnitId: "cm",
    titleCaseFrom: "Feet",
    titleCaseTo: "Centimeters",
    h1: "Feet to Centimeters",
    phrase: "feet to cm",
    defaultValue: 6,
    tableValues: [1, 3, 5, 6, 10, 100],
    intro:
      "Height is where feet and centimeters collide most often: medical charts in Europe record centimeters, while conversation in the United States sticks to feet and inches. One foot is exactly 30.48 centimeters (12 inches, each exactly 2.54 cm), so converting feet to cm is a single exact multiplication. Besides heights, interior designers converting ceiling and room dimensions, sports federations publishing athlete statistics, and anyone filling in a form that expects metric units all use this conversion daily. Type a value above and the answer appears as you type — no submit button.",
    faqs: [
      {
        question: "How many cm is 6 feet?",
        answer:
          "6 feet equals 182.88 centimeters, because one foot is exactly 30.48 centimeters and 6 times 30.48 is 182.88.",
      },
      {
        question: "How do I convert feet to cm?",
        answer:
          "Multiply the number of feet by 30.48, the exact centimeter equivalent of one foot. For example, 5.5 feet times 30.48 gives 167.64 centimeters.",
      },
      {
        question: "How many cm is 5 foot 5?",
        answer:
          "5 feet 5 inches is 65 inches; multiplying by 2.54 gives 165.1 centimeters. Feet-to-cm conversions are exact — the underlying inch definition is 2.54 cm.",
      },
    ],
  },
  {
    slug: "cm-to-feet",
    categorySlug: "length",
    fromUnitId: "cm",
    toUnitId: "ft",
    titleCaseFrom: "Centimeters",
    titleCaseTo: "Feet",
    h1: "Centimeters to Feet",
    phrase: "cm to feet",
    defaultValue: 180,
    tableValues: [100, 150, 160, 170, 180, 200],
    intro:
      "When a European driver's license says 178 cm and a US form asks for height in feet and inches, this is the conversion in play. One foot is exactly 30.48 centimeters, so converting cm to feet means dividing by 30.48 — an exact operation with no hidden rounding. The result usually comes out with a decimal fraction of a foot, which people then split into inches (0.72 of a foot is about 8.6 inches). Recruiters comparing international athlete stats, dieters tracking height-based BMI, and shoppers buying US-sized clothing all lean on this conversion.",
    faqs: [
      {
        question: "How many feet is 180 cm?",
        answer:
          "180 cm equals 5.905512 feet. Dividing 180 by 30.48 — the exact centimeters in one foot — gives 5.9055 feet, which most people round to 5 feet 11 inches.",
      },
      {
        question: "How do I convert cm to feet?",
        answer:
          "Divide the centimeter value by 30.48, since one foot is exactly 30.48 centimeters. For example, 160 cm divided by 30.48 gives 5.249 feet, or about 5 feet 3 inches.",
      },
      {
        question: "How tall is 170 cm in feet?",
        answer:
          "170 cm equals 5.577427 feet — roughly 5 feet 7 inches. The cm-to-feet conversion uses the exact factor of 30.48 centimeters per foot.",
      },
    ],
  },
  {
    slug: "meters-to-feet",
    categorySlug: "length",
    fromUnitId: "m",
    toUnitId: "ft",
    titleCaseFrom: "Meters",
    titleCaseTo: "Feet",
    h1: "Meters to Feet",
    phrase: "meters to feet",
    defaultValue: 10,
    tableValues: [1, 2, 3, 10, 25, 100],
    intro:
      "One meter is exactly 3.280839895 feet — the foot was redefined in 1959 as precisely 0.3048 meters, so the conversion between the two is exact arithmetic rather than a measured approximation. Building plans, swimming pool lengths, track distances, drone flight ceilings and hiking elevation gains are commonly quoted in meters worldwide and in feet across the United States. Architects working with international plans, pilots converting visibility minimums, and pool swimmers comparing lap distances all convert meters to feet routinely.",
    faqs: [
      {
        question: "How many feet is 10 meters?",
        answer:
          "10 meters equals 32.808399 feet, because one meter is exactly 1/0.3048 feet — about 3.2808 feet — and 10 times 3.2808 is 32.808 feet.",
      },
      {
        question: "How do I convert meters to feet?",
        answer:
          "Multiply the number of meters by 3.28084 (the exact factor is 1/0.3048). For example, 3 meters times 3.28084 gives 9.84252 feet.",
      },
      {
        question: "How many feet is 50 meters?",
        answer:
          "50 meters equals 164.041995 feet, using the exact definition of the foot as 0.3048 meters. An Olympic pool's 50-meter length is therefore about 164 feet.",
      },
    ],
  },
  {
    slug: "feet-to-meters",
    categorySlug: "length",
    fromUnitId: "ft",
    toUnitId: "m",
    titleCaseFrom: "Feet",
    titleCaseTo: "Meters",
    h1: "Feet to Meters",
    phrase: "feet to meters",
    defaultValue: 100,
    tableValues: [1, 3, 6, 10, 100, 1000],
    intro:
      "The foot is legally defined as exactly 0.3048 meters, so converting feet to meters is a clean multiplication by 0.3048 with nothing estimated. That single fact quietly underpins aviation (flight levels in feet, metric airspace elsewhere), marine charts, real-estate listings, and US construction projects that order metric-sized materials. Property developers, sailors switching between chart systems, and engineers reading mixed-unit drawings all need this conversion to be exact — and here it is, updating live as you type.",
    faqs: [
      {
        question: "How many meters is 100 feet?",
        answer:
          "100 feet equals 30.48 meters, since one foot is exactly 0.3048 meters and 100 times 0.3048 is 30.48.",
      },
      {
        question: "How do I convert feet to meters?",
        answer:
          "Multiply the number of feet by 0.3048 — the exact meter length of one foot, agreed internationally in 1959. For example, 20 feet times 0.3048 gives 6.096 meters.",
      },
      {
        question: "How many meters is 1000 feet?",
        answer:
          "1000 feet equals 304.8 meters, using the exact factor of 0.3048 meters per foot. Drone regulations often quote ceilings in feet, which is 304.8 meters for the common 1000-foot limit.",
      },
    ],
  },
  {
    slug: "km-to-miles",
    categorySlug: "length",
    fromUnitId: "km",
    toUnitId: "mi",
    titleCaseFrom: "Kilometers",
    titleCaseTo: "Miles",
    h1: "Kilometers to Miles",
    phrase: "km to miles",
    defaultValue: 10,
    tableValues: [1, 5, 10, 21.1, 42.2, 100],
    intro:
      "Road signs, race distances and GPS units switch between kilometers and miles depending on which side of the Atlantic you are driving. One mile is exactly 1609.344 meters — 1.609344 kilometers — so converting km to miles means dividing by 1.609344. The factor is exact by definition, which is why a 10 km race is precisely 6.2137 miles. Runners comparing race lengths, tourists renting cars abroad, and commuters interpreting fuel-efficiency figures all rely on this conversion every day.",
    faqs: [
      {
        question: "How many miles is 10 km?",
        answer:
          "10 km equals 6.213712 miles, because one mile is exactly 1.609344 kilometers, so 10 divided by 1.609344 gives 6.2137 miles.",
      },
      {
        question: "How do I convert km to miles?",
        answer:
          "Divide the number of kilometers by 1.609344 — or multiply by 0.621371, the reciprocal. For example, 5 km divided by 1.609344 gives 3.106856 miles.",
      },
      {
        question: "How many miles is a marathon?",
        answer:
          "A marathon is 42.195 kilometers, which converts to 26.2188 miles — usually quoted as 26.2 miles. The km-to-miles factor of 1.609344 is exact by international definition.",
      },
    ],
  },
  {
    slug: "miles-to-km",
    categorySlug: "length",
    fromUnitId: "mi",
    toUnitId: "km",
    titleCaseFrom: "Miles",
    titleCaseTo: "Kilometers",
    h1: "Miles to Kilometers",
    phrase: "miles to km",
    defaultValue: 26.2,
    tableValues: [1, 5, 10, 26.2, 100, 500],
    intro:
      "Multiply by 1.609344 and a distance in miles becomes kilometers — the mile is defined as exactly 1609.344 meters, so the arithmetic carries no approximation at all. Speed limits, running routes, cycling apps and highway distances in the United States, Liberia and Myanmar are labeled in miles, while nearly every other country measures the same roads in kilometers. Travelers planning road trips, athletes following training plans written abroad, and logistics teams quoting delivery distances use the miles to km conversion constantly.",
    faqs: [
      {
        question: "How many km is 26.2 miles?",
        answer:
          "26.2 miles equals 42.164957 kilometers, because one mile is exactly 1.609344 kilometers and 26.2 times 1.609344 gives 42.165 km.",
      },
      {
        question: "How do I convert miles to km?",
        answer:
          "Multiply the number of miles by 1.609344, the exact kilometer length of one mile. For example, 3 miles times 1.609344 gives 4.828032 kilometers.",
      },
      {
        question: "How many km is 100 miles?",
        answer:
          "100 miles equals 160.9344 kilometers, using the exact definition of the mile as 1609.344 meters. That is a typical range figure quoted by US electric-car makers.",
      },
    ],
  },
  {
    slug: "mm-to-inches",
    categorySlug: "length",
    fromUnitId: "mm",
    toUnitId: "in",
    titleCaseFrom: "Millimeters",
    titleCaseTo: "Inches",
    h1: "Millimeters to Inches",
    phrase: "mm to inches",
    defaultValue: 25,
    tableValues: [1, 5, 10, 25, 50, 100],
    intro:
      "Precision work lives in millimeters — machining, 3D printing, camera sensor sizes, jewelry and hardware specs — while much of the English-speaking world still specifies the same parts in inches and fractions of an inch. One inch is exactly 25.4 millimeters, so converting mm to inches is a division by 25.4 with an exact result every time. Makers reading metric datasheets with imperial calipers, photographers comparing lens filter sizes, and mechanics matching bolt diameters use this conversion more than almost any other.",
    faqs: [
      {
        question: "How many inches is 25 mm?",
        answer:
          "25 mm equals 0.984252 inches, since one inch is exactly 25.4 millimeters and 25 divided by 25.4 gives 0.9843 inches — just a hair under one inch.",
      },
      {
        question: "How do I convert mm to inches?",
        answer:
          "Divide the number of millimeters by 25.4, the exact millimeter count in one inch. For example, 100 mm divided by 25.4 gives 3.937 inches.",
      },
      {
        question: "How many mm is half an inch?",
        answer:
          "Half an inch is exactly 12.7 millimeters, because a full inch is defined as 25.4 mm. The mm-to-inches conversion divides by that same exact 25.4.",
      },
    ],
  },
  {
    slug: "inches-to-mm",
    categorySlug: "length",
    fromUnitId: "in",
    toUnitId: "mm",
    titleCaseFrom: "Inches",
    titleCaseTo: "Millimeters",
    h1: "Inches to Millimeters",
    phrase: "inches to mm",
    defaultValue: 0.5,
    tableValues: [0.25, 0.5, 1, 2, 6, 12],
    intro:
      "Every inch hides exactly 25.4 millimeters inside it — that figure has been the legal definition of the inch since 1959, which makes converting inches to mm one of the few imperial-metric conversions that is perfectly exact. It is also the conversion that keeps workshops running: drill bits in the US are labeled in fractional inches while the bits themselves are manufactured to metric tolerances. Woodworkers, machinists, pipe fitters and 3D-printing enthusiasts move between the two constantly, and the table below lists the sizes that come up most.",
    faqs: [
      {
        question: "How many mm is 1 inch?",
        answer:
          "One inch is exactly 25.4 millimeters by international definition — no rounding is involved, so 1 inch to mm is always 25.4.",
      },
      {
        question: "How do I convert inches to mm?",
        answer:
          "Multiply the number of inches by 25.4. For example, a 6-inch pipe fitting is 152.4 millimeters, and a 12-inch ruler is 304.8 mm.",
      },
      {
        question: "How many mm is 3/4 inch?",
        answer:
          "Three quarters of an inch is 0.75 inches, which times the exact factor of 25.4 gives 19.05 millimeters — a common wrench and bolt size.",
      },
    ],
  },
  {
    slug: "miles-to-meters",
    categorySlug: "length",
    fromUnitId: "mi",
    toUnitId: "m",
    titleCaseFrom: "Miles",
    titleCaseTo: "Meters",
    h1: "Miles to Meters",
    phrase: "miles to meters",
    defaultValue: 1,
    tableValues: [0.1, 0.5, 1, 2, 5, 10],
    intro:
      "A mile is exactly 1609.344 meters — a definition fixed by international agreement, which makes converting miles to meters a plain multiplication with no estimation. This is the precision form of the familiar miles-to-kilometers question, and it matters when the result has to feed straight into another calculation: engineering surveys, athletics track layouts, drone and airspace rules, and scientific work that quotes US distances in SI units. A single mile is just over 1.6 kilometers, and the converter above shows the exact meters figure as you type.",
    faqs: [
      {
        question: "How many meters is 1 mile?",
        answer:
          "One mile is exactly 1609.344 meters, by the international definition of the mile agreed in 1959. There is no rounding in this figure.",
      },
      {
        question: "How do I convert miles to meters?",
        answer:
          "Multiply the number of miles by 1609.344, the exact meter length of one mile. For example, 2 miles is 3218.688 meters.",
      },
      {
        question: "How many meters is 5 miles?",
        answer:
          "5 miles equals 8046.72 meters, since 5 times the exact 1609.344 meters per mile gives 8046.72 meters — a common distance for casual runs.",
      },
    ],
  },
  {
    slug: "meters-to-yards",
    categorySlug: "length",
    fromUnitId: "m",
    toUnitId: "yd",
    titleCaseFrom: "Meters",
    titleCaseTo: "Yards",
    h1: "Meters to Yards",
    phrase: "meters to yards",
    defaultValue: 100,
    tableValues: [1, 10, 50, 100, 200, 400],
    intro:
      "Golf, American football and athletics are measured in yards; track events and international sport are measured in meters. The yard is exactly 0.9144 meters, so converting meters to yards is division by 0.9144 — a factor that is exact, not approximate. A 100-meter sprint is therefore 109.361 yards, and a standard American football field's 100 yards is 91.44 meters. Golfers comparing course lengths on European scorecards, track coaches translating race distances, and groundskeepers laying out fields in both systems use this conversion weekly.",
    faqs: [
      {
        question: "How many yards is 100 meters?",
        answer:
          "100 meters equals 109.361329 yards, because one yard is exactly 0.9144 meters, so 100 divided by 0.9144 gives 109.36 yards.",
      },
      {
        question: "How do I convert meters to yards?",
        answer:
          "Divide the number of meters by 0.9144 — the exact meter length of one yard, fixed by international agreement. For example, 50 meters divided by 0.9144 gives 54.68 yards.",
      },
      {
        question: "How many meters is a football field in yards?",
        answer:
          "An American football field is 100 yards between goal lines, which converts to 91.44 meters exactly. The meters-to-yards factor of 0.9144 is exact by definition.",
      },
    ],
  },

  // ---------------------------------------------------------------- WEIGHT
  {
    slug: "kg-to-lbs",
    categorySlug: "weight",
    fromUnitId: "kg",
    toUnitId: "lb",
    titleCaseFrom: "Kilograms",
    titleCaseTo: "Pounds",
    h1: "Kilograms to Pounds",
    phrase: "kg to lbs",
    defaultValue: 80,
    tableValues: [1, 5, 10, 50, 80, 100],
    intro:
      "Body weight, gym plates, luggage allowances and produce prices all get quoted in kilograms almost everywhere — except in the United States, where pounds remain the everyday unit. One pound is legally exactly 453.59237 grams, which makes one kilogram exactly 2.2046226 pounds. The figure is exact, so converting kg to lbs loses nothing to rounding until the final display digit. Lifters totaling barbell loads, travelers dodging airline overweight fees, and dieters comparing international scales rely on this conversion daily.",
    faqs: [
      {
        question: "How many lbs is 80 kg?",
        answer:
          "80 kg equals 176.36981 pounds, because one kilogram is exactly 2.2046226 pounds and 80 times 2.2046226 gives 176.37 lbs.",
      },
      {
        question: "How do I convert kg to lbs?",
        answer:
          "Multiply the number of kilograms by 2.20462 — the exact factor is 2.2046226, from the definition of the pound as 453.59237 grams. For example, 10 kg gives 22.046226 lbs.",
      },
      {
        question: "How many lbs is 100 kg?",
        answer:
          "100 kg equals 220.46226 pounds, using the exact conversion of one kilogram to 2.2046226 pounds. It is the classic metric-century benchmark in powerlifting.",
      },
    ],
  },
  {
    slug: "lbs-to-kg",
    categorySlug: "weight",
    fromUnitId: "lb",
    toUnitId: "kg",
    titleCaseFrom: "Pounds",
    titleCaseTo: "Kilograms",
    h1: "Pounds to Kilograms",
    phrase: "lbs to kg",
    defaultValue: 150,
    tableValues: [1, 10, 50, 150, 200, 250],
    intro:
      "Divide by 2.2046226 and a weight in pounds becomes kilograms — the pound is defined as exactly 453.59237 grams, so this conversion is arithmetically exact. Medical dosing, international shipping, Olympic weight classes and nutrition labels all demand kilograms, while American bathrooms, barbells and produce aisles speak pounds. The result updates live above as you type, and the table below shows the pound figures people look up most, from body-weight ranges to airline baggage limits.",
    faqs: [
      {
        question: "How many kg is 150 lbs?",
        answer:
          "150 lbs equals 68.038856 kilograms, since one pound is exactly 453.59237 grams and 150 pounds divided by 2.2046226 gives 68.04 kg.",
      },
      {
        question: "How do I convert lbs to kg?",
        answer:
          "Divide the number of pounds by 2.2046226, or multiply by 0.45359237 — the exact kilogram equivalent of one pound. For example, 200 lbs gives 90.718474 kg.",
      },
      {
        question: "How many kg is 50 lbs?",
        answer:
          "50 lbs equals 22.679618 kilograms, using the exact factor of 0.45359237 kilograms per pound. Fifty pounds is the typical checked-bag limit on many airlines.",
      },
    ],
  },
  {
    slug: "grams-to-ounces",
    categorySlug: "weight",
    fromUnitId: "g",
    toUnitId: "oz",
    titleCaseFrom: "Grams",
    titleCaseTo: "Ounces",
    h1: "Grams to Ounces",
    phrase: "grams to ounces",
    defaultValue: 100,
    tableValues: [1, 10, 28.35, 50, 100, 250],
    intro:
      "Recipes, nutrition labels and coffee scales split along this line: most of the world weighs flour, meat and espresso in grams, while US kitchens and postal scales use ounces. One ounce is exactly 28.349523125 grams, so converting grams to ounces means dividing by 28.349523125. The definition is legal and exact, which matters for brewers and bakers working to the tenth of a gram. The result appears as you type above, and the table lists the gram weights that appear most often in recipes and supplement labels.",
    faqs: [
      {
        question: "How many ounces is 100 grams?",
        answer:
          "100 grams equals 3.527396 ounces, because one ounce is exactly 28.349523125 grams and 100 divided by 28.3495 gives 3.5274 oz.",
      },
      {
        question: "How do I convert grams to ounces?",
        answer:
          "Divide the number of grams by 28.349523125, the exact gram weight of one ounce. For example, 250 grams gives 8.818490 oz.",
      },
      {
        question: "How many grams is 2 oz?",
        answer:
          "Two ounces is exactly 56.699046 grams (2 times 28.349523125). The grams-to-ounces conversion divides by that same exact ounce definition.",
      },
    ],
  },
  {
    slug: "ounces-to-grams",
    categorySlug: "weight",
    fromUnitId: "oz",
    toUnitId: "g",
    titleCaseFrom: "Ounces",
    titleCaseTo: "Grams",
    h1: "Ounces to Grams",
    phrase: "ounces to grams",
    defaultValue: 8,
    tableValues: [0.5, 1, 4, 8, 12, 16],
    intro:
      "Multiply by 28.349523125 and ounces become grams — an exact conversion, because the international avoirdupois ounce is legally defined as precisely 28.349523125 grams. Home cooks scaling US recipes for metric kitchens, gold and herb sellers listing both units, baristas pulling shots to the gram, and chemists following older laboratory procedures all convert ounces to grams far more often than they admit. The converter above responds instantly, and the six table rows below cover the ounce amounts that show up on food packaging.",
    faqs: [
      {
        question: "How many grams is 8 oz?",
        answer:
          "8 oz equals 226.796185 grams, since one ounce is exactly 28.349523125 grams and 8 times 28.3495 gives 226.8 grams — about one US cup of butter.",
      },
      {
        question: "How do I convert ounces to grams?",
        answer:
          "Multiply the number of ounces by 28.349523125, the exact gram weight of one ounce. For example, 4 oz gives 113.398093 grams.",
      },
      {
        question: "How many grams is 1 oz?",
        answer:
          "One ounce is exactly 28.349523125 grams by international definition — the figure used in every ounces-to-grams conversion on this page.",
      },
    ],
  },
  {
    slug: "kg-to-stones",
    categorySlug: "weight",
    fromUnitId: "kg",
    toUnitId: "st",
    titleCaseFrom: "Kilograms",
    titleCaseTo: "Stones",
    h1: "Kilograms to Stones",
    phrase: "kg to stones",
    defaultValue: 75,
    tableValues: [50, 60, 70, 75, 80, 100],
    intro:
      "The stone (14 pounds, exactly 6.35029318 kilograms) is the traditional body-weight unit in Britain and Ireland — doctors, gyms and diet clubs there still quote weight in stones and pounds. Converting kg to stones is division by 6.35029318, an exact factor because both the pound and the stone have legal metric definitions. Brits reading continental gym equipment, Irish travelers facing metric scales abroad, and anyone following UK health content will find this conversion quietly essential.",
    faqs: [
      {
        question: "How many stones is 75 kg?",
        answer:
          "75 kg equals 11.811261 stones, because one stone is exactly 6.35029318 kilograms and 75 divided by 6.35029 gives 11.81 st — about 11 stone 11 pounds.",
      },
      {
        question: "How do I convert kg to stones?",
        answer:
          "Divide the number of kilograms by 6.35029318, the exact kilogram weight of one stone. For example, 80 kg divided by 6.35029 gives 12.597864 stones.",
      },
      {
        question: "How many kg is 12 stone?",
        answer:
          "12 stones equals 76.203518 kilograms, using the exact definition of the stone as 6.35029318 kg. The kg-to-stones conversion uses that same factor.",
      },
    ],
  },
  {
    slug: "stones-to-kg",
    categorySlug: "weight",
    fromUnitId: "st",
    toUnitId: "kg",
    titleCaseFrom: "Stones",
    titleCaseTo: "Kilograms",
    h1: "Stones to Kilograms",
    phrase: "stones to kg",
    defaultValue: 12,
    tableValues: [1, 5, 10, 12, 15, 20],
    intro:
      "A stone is exactly 6.35029318 kilograms — fourteen pounds, each pound legally 453.59237 grams — so converting stones to kg is a single exact multiplication. UK and Irish bathroom scales, boxing weigh-ins and medical charts quote stones; the rest of the world, including every scientific instrument, quotes kilograms. This page does the switch live as you type. Below, the table covers the stone values people most often need: from single stones for luggage math to twenty stones for heavyweight athletes.",
    faqs: [
      {
        question: "How many kg is 12 stone?",
        answer:
          "12 stones equals 76.203518 kilograms, because one stone is exactly 6.35029318 kg and 12 times 6.35029 gives 76.20 kg.",
      },
      {
        question: "How do I convert stones to kg?",
        answer:
          "Multiply the number of stones by 6.35029318, the exact kilogram weight of one stone. For example, 10 stones gives 63.502932 kilograms.",
      },
      {
        question: "How many kg is 15 stone?",
        answer:
          "15 stones equals 95.254398 kilograms, using the exact stone-to-kg factor of 6.35029318. Fifteen stones is 210 pounds exactly.",
      },
    ],
  },
  {
    slug: "lbs-to-ounces",
    categorySlug: "weight",
    fromUnitId: "lb",
    toUnitId: "oz",
    titleCaseFrom: "Pounds",
    titleCaseTo: "Ounces",
    h1: "Pounds to Ounces",
    phrase: "lbs to ounces",
    defaultValue: 2,
    tableValues: [0.25, 0.5, 1, 2, 5, 10],
    intro:
      "Within the imperial system itself, this is the conversion that never stops: one pound is exactly sixteen ounces, by definition. Postal rates, baby birth weights, boxing glove weights, deli orders and precious-metal pricing all slip between pounds and ounces depending on context, and recipes scale up and down across the same boundary. The arithmetic is exact — multiply pounds by 16 — and the converter above shows the answer as you type, while the table below collects the fractions of a pound that kitchen scales display most.",
    faqs: [
      {
        question: "How many ounces is 2 lbs?",
        answer:
          "2 lbs equals 32 ounces, because one pound is exactly 16 ounces by definition and 2 times 16 gives 32 oz.",
      },
      {
        question: "How do I convert lbs to ounces?",
        answer:
          "Multiply the number of pounds by 16 — the ounce count in one pound is exact, not rounded. For example, 5 lbs gives 80 ounces.",
      },
      {
        question: "How many ounces is half a pound?",
        answer:
          "Half a pound is exactly 8 ounces (0.5 times the 16 ounces in one pound). The lbs-to-ounces factor of 16 is a definition, so the result is always exact.",
      },
    ],
  },
  {
    slug: "lbs-to-grams",
    categorySlug: "weight",
    fromUnitId: "lb",
    toUnitId: "g",
    titleCaseFrom: "Pounds",
    titleCaseTo: "Grams",
    h1: "Pounds to Grams",
    phrase: "lbs to grams",
    defaultValue: 1,
    tableValues: [0.25, 0.5, 1, 2, 5, 10],
    intro:
      "One pound is legally exactly 453.59237 grams — a definition adopted by international agreement in 1959 — so converting pounds to grams is exact multiplication, never estimation. US nutrition labels, postal scales and kitchen recipes quote ounces and pounds, while laboratories, supplements and European kitchens measure the same things in grams. This single factor bridges all of it: a one-pound bag of flour is 453.59 grams, and the converter above applies that exact factor live as you type.",
    faqs: [
      {
        question: "How many grams is 1 lb?",
        answer:
          "One pound is exactly 453.59237 grams by international definition. Every lbs-to-grams conversion on this page multiplies by that exact factor.",
      },
      {
        question: "How do I convert lbs to grams?",
        answer:
          "Multiply the number of pounds by 453.59237, the exact gram weight of one pound. For example, 2 lbs gives 907.18474 grams.",
      },
      {
        question: "How many grams is 5 lbs?",
        answer:
          "5 lbs equals 2267.96185 grams, since 5 times the exact 453.59237 grams per pound gives 2267.96 grams — the weight of a standard five-pound bag of flour.",
      },
    ],
  },

  // ----------------------------------------------------------- TEMPERATURE
  {
    slug: "celsius-to-fahrenheit",
    categorySlug: "temperature",
    fromUnitId: "c",
    toUnitId: "f",
    titleCaseFrom: "Celsius",
    titleCaseTo: "Fahrenheit",
    h1: "Celsius to Fahrenheit",
    phrase: "celsius to fahrenheit",
    defaultValue: 25,
    tableValues: [0, 10, 20, 25, 37, 100],
    intro:
      "Temperature cannot be converted with a simple multiplication factor — the two scales start at different zeros and grow at different rates. Converting Celsius to Fahrenheit uses the real formula: multiply by 9, divide by 5, then add 32, so 0 °C is 32 °F and 100 °C is 212 °F. Weather apps, oven settings and travel forecasts are the everyday places this matters. Cooks following US recipes, travelers interpreting American heat waves, and students checking physics homework all use it, and the converter above applies the exact formula live.",
    faqs: [
      {
        question: "What is 180 Celsius in Fahrenheit?",
        answer:
          "180 °C equals 356 °F, using the formula (180 × 9/5) + 32 = 356. That is a standard moderate oven temperature in recipes.",
      },
      {
        question: "How do I convert celsius to fahrenheit?",
        answer:
          "Multiply the Celsius value by 9, divide by 5, and add 32. For example, 25 °C gives (25 × 9/5) + 32 = 77 °F.",
      },
      {
        question: "What is 37 Celsius in Fahrenheit?",
        answer:
          "37 °C equals 98.6 °F — the figure traditionally quoted as normal human body temperature. The celsius-to-fahrenheit formula gives (37 × 9/5) + 32 = 98.6.",
      },
    ],
  },
  {
    slug: "fahrenheit-to-celsius",
    categorySlug: "temperature",
    fromUnitId: "f",
    toUnitId: "c",
    titleCaseFrom: "Fahrenheit",
    titleCaseTo: "Celsius",
    h1: "Fahrenheit to Celsius",
    phrase: "fahrenheit to celsius",
    defaultValue: 350,
    tableValues: [32, 50, 68, 98.6, 212, 350],
    intro:
      "Converting Fahrenheit to Celsius means subtracting 32, then multiplying by 5 and dividing by 9 — the inverse of the usual direction, since the Fahrenheit scale packs 180 degrees between freezing and boiling while Celsius uses 100. It is the conversion behind every US oven setting, weather report and recipe translated for the rest of the world: 350 °F bakes at about 177 °C, and a 72 °F room is a comfortable 22.2 °C. The converter above runs the exact formula as you type; no shortcut factors are used.",
    faqs: [
      {
        question: "What is 350 Fahrenheit in Celsius?",
        answer:
          "350 °F equals 176.6667 Celsius — (350 − 32) × 5/9 — usually rounded to 177 °C for oven settings.",
      },
      {
        question: "How do I convert fahrenheit to celsius?",
        answer:
          "Subtract 32 from the Fahrenheit value, then multiply by 5 and divide by 9. For example, 100 °F gives (100 − 32) × 5/9 = 37.7778 °C.",
      },
      {
        question: "What is 98.6 Fahrenheit in Celsius?",
        answer:
          "98.6 °F equals 37 °C exactly, via (98.6 − 32) × 5/9. It is the traditional figure for normal human body temperature.",
      },
    ],
  },
  {
    slug: "celsius-to-kelvin",
    categorySlug: "temperature",
    fromUnitId: "c",
    toUnitId: "k",
    titleCaseFrom: "Celsius",
    titleCaseTo: "Kelvin",
    h1: "Celsius to Kelvin",
    phrase: "celsius to kelvin",
    defaultValue: 25,
    tableValues: [-273.15, 0, 25, 37, 100, 1000],
    intro:
      "The kelvin is the SI base unit of temperature, and its scale simply shifts Celsius by a fixed amount: 0 K is absolute zero, which sits at exactly −273.15 °C. Converting Celsius to Kelvin is therefore nothing more than adding 273.15 — no multiplication, no fractions, no estimation. Chemistry classes, physics labs, color-temperature specs for lighting and astronomy all quote kelvins. Students and researchers use this conversion daily, and the converter above applies it live, with a guard that flags anything below absolute zero.",
    faqs: [
      {
        question: "How do I convert celsius to kelvin?",
        answer:
          "Add 273.15 to the Celsius value. For example, 25 °C gives 25 + 273.15 = 298.15 K. The offset is exact by the definition of the kelvin.",
      },
      {
        question: "What is 100 Celsius in Kelvin?",
        answer:
          "100 °C equals 373.15 K — the boiling point of water at standard pressure, using the exact celsius-to-kelvin offset of 273.15.",
      },
      {
        question: "What is absolute zero in Celsius and Kelvin?",
        answer:
          "Absolute zero is exactly 0 K and −273.15 °C — the point where the celsius-to-kelvin offset of 273.15 places the Kelvin scale's start.",
      },
    ],
  },

  // ----------------------------------------------------------- DATA STORAGE
  {
    slug: "mb-to-gb",
    categorySlug: "data-storage",
    fromUnitId: "MB",
    toUnitId: "GB",
    titleCaseFrom: "Megabytes",
    titleCaseTo: "Gigabytes",
    h1: "Megabytes to Gigabytes",
    phrase: "mb to gb",
    defaultValue: 100,
    tableValues: [100, 500, 1000, 2048, 5000, 10000],
    intro:
      "This page uses the decimal (SI) definitions that storage and network industries follow: one gigabyte is exactly 1000 megabytes, each megabyte exactly 1000 kilobytes. Converting MB to GB is therefore division by 1000 — the file-size equivalent of moving between grams and kilograms. It is the conversion behind “how many GB is my video folder”, app download sizes, mobile data allowances and email attachment limits. The results update as you type, and for the binary units (MiB, GiB) that operating systems sometimes display, use the MB to MiB pair instead.",
    faqs: [
      {
        question: "How many GB is 1000 MB?",
        answer:
          "1000 MB equals exactly 1 GB, using the decimal SI definition of one gigabyte as 1000 megabytes.",
      },
      {
        question: "How do I convert MB to GB?",
        answer:
          "Divide the number of megabytes by 1000, since one gigabyte is exactly 1000 MB in decimal (SI) units. For example, 500 MB gives 0.5 GB.",
      },
      {
        question: "How many GB is 5000 MB?",
        answer:
          "5000 MB equals 5 GB exactly, by the same SI factor of 1000 megabytes per gigabyte — a typical mobile monthly data allowance.",
      },
    ],
  },
  {
    slug: "gb-to-mb",
    categorySlug: "data-storage",
    fromUnitId: "GB",
    toUnitId: "MB",
    titleCaseFrom: "Gigabytes",
    titleCaseTo: "Megabytes",
    h1: "Gigabytes to Megabytes",
    phrase: "gb to mb",
    defaultValue: 4,
    tableValues: [0.5, 1, 2, 4, 10, 100],
    intro:
      "In decimal (SI) units, one gigabyte is exactly 1000 megabytes, so converting GB to MB is plain multiplication by 1000 — the way drive manufacturers, cloud storage plans and mobile carriers all quote capacity. This matters because a 4 GB video file really is 4000 MB on the wire, even if some software displays it as roughly 3814 “binary” MiB instead. The converter above uses the exact decimal factor live, and the table below lists the gigabyte sizes that come up in file downloads and data plans most often.",
    faqs: [
      {
        question: "How many MB is 4 GB?",
        answer:
          "4 GB equals 4000 MB exactly, using the decimal SI definition where one gigabyte is 1000 megabytes.",
      },
      {
        question: "How do I convert GB to MB?",
        answer:
          "Multiply the number of gigabytes by 1000 — the exact megabyte count in one decimal (SI) gigabyte. For example, 2 GB gives 2000 MB.",
      },
      {
        question: "How many MB is 1.5 GB?",
        answer:
          "1.5 GB equals 1500 MB, by the same SI factor of 1000 MB per GB. If your system reports binary units, see the GiB converters instead.",
      },
    ],
  },
  {
    slug: "gb-to-gib",
    categorySlug: "data-storage",
    fromUnitId: "GB",
    toUnitId: "GiB",
    titleCaseFrom: "Gigabytes",
    titleCaseTo: "Gibibytes",
    h1: "Gigabytes to Gibibytes",
    phrase: "gb to gib",
    defaultValue: 500,
    tableValues: [1, 10, 100, 250, 500, 1000],
    intro:
      "This is the conversion behind the classic “my 500 GB drive shows 465 GB” surprise. Decimal gigabytes (GB) step by 1000; binary gibibytes (GiB) step by 1024, and operating systems often label GiB values with “GB” anyway. One GB is exactly 1,000,000,000 bytes and one GiB is exactly 1,073,741,824 bytes, so converting GB to GiB divides by 1.073741824 — an exact ratio, not an estimate. A 500 GB drive therefore shows as 465.66 GiB, and the converter above computes that live.",
    faqs: [
      {
        question: "How many GiB is 500 GB?",
        answer:
          "500 GB equals 465.661288 GiB, because 500,000,000,000 bytes divided by 1,073,741,824 bytes per GiB gives 465.66 GiB — the “missing” space buyers see in their OS.",
      },
      {
        question: "How do I convert GB to GiB?",
        answer:
          "Divide the decimal gigabyte value by 1.073741824, the exact ratio between 1,000,000,000 bytes (GB) and 1,073,741,824 bytes (GiB).",
      },
      {
        question: "Why does my 1 TB drive show 931 GB?",
        answer:
          "The drive holds 1,000,000,000,000 bytes; the operating system displays binary gibibytes labeled as GB, and 1 TB equals 931.322574 GiB. The gb-to-gib ratio of 1.073741824 explains the gap exactly.",
      },
    ],
  },
  {
    slug: "kb-to-mb",
    categorySlug: "data-storage",
    fromUnitId: "kB",
    toUnitId: "MB",
    titleCaseFrom: "Kilobytes",
    titleCaseTo: "Megabytes",
    h1: "Kilobytes to Megabytes",
    phrase: "kb to mb",
    defaultValue: 512,
    tableValues: [100, 500, 1000, 5120, 10240, 100000],
    intro:
      "In decimal (SI) units — the way file sizes are sold, downloaded and compared — one kilobyte is exactly 1000 bytes and one megabyte is exactly 1000 kilobytes. Converting kB to MB is therefore division by 1000. Email attachment limits, image file sizes, app packages and web-page weights are all quoted across this boundary, and every “is 800 kB small enough to email?” question lands here. The converter above applies the exact decimal factor as you type; binary (IEC) equivalents live in the full data-storage converter.",
    faqs: [
      {
        question: "How many MB is 1000 kB?",
        answer:
          "1000 kB equals exactly 1 MB, using the decimal SI definition of one megabyte as 1000 kilobytes.",
      },
      {
        question: "How do I convert kB to MB?",
        answer:
          "Divide the number of kilobytes by 1000, since one megabyte is exactly 1000 kB in decimal units. For example, 5000 kB gives 5 MB.",
      },
      {
        question: "How many MB is 500 kB?",
        answer:
          "500 kB equals 0.5 MB, by the exact SI factor of 1000 kilobytes per megabyte — a typical size for a compressed photo.",
      },
    ],
  },
  {
    slug: "tb-to-gb",
    categorySlug: "data-storage",
    fromUnitId: "TB",
    toUnitId: "GB",
    titleCaseFrom: "Terabytes",
    titleCaseTo: "Gigabytes",
    h1: "Terabytes to Gigabytes",
    phrase: "tb to gb",
    defaultValue: 1,
    tableValues: [0.5, 1, 2, 4, 8, 20],
    intro:
      "Drive shopping lives in terabytes, but the files, partitions and cloud plans inside them are still counted in gigabytes. In decimal (SI) units one terabyte is exactly 1000 gigabytes — no powers of two involved on this page — so converting TB to GB is multiplication by 1000. A 2 TB drive holds 2000 GB by the manufacturer's arithmetic, which is why the converter and the table below use exact decimal steps. For the binary TiB/GiB equivalents, use the full data-storage converter.",
    faqs: [
      {
        question: "How many GB is 1 TB?",
        answer:
          "1 TB equals exactly 1000 GB in decimal (SI) units, the convention drive manufacturers use for capacity labels.",
      },
      {
        question: "How do I convert TB to GB?",
        answer:
          "Multiply the number of terabytes by 1000 — one terabyte is exactly 1000 gigabytes in decimal units. For example, 2 TB gives 2000 GB.",
      },
      {
        question: "How many GB is 4 TB?",
        answer:
          "4 TB equals 4000 GB exactly, by the SI factor of 1000 GB per TB — the total capacity of a four-terabyte drive before formatting.",
      },
    ],
  },
  {
    slug: "mb-to-mib",
    categorySlug: "data-storage",
    fromUnitId: "MB",
    toUnitId: "MiB",
    titleCaseFrom: "Megabytes",
    titleCaseTo: "Mebibytes",
    h1: "Megabytes to Mebibytes",
    phrase: "mb to mib",
    defaultValue: 100,
    tableValues: [1, 10, 100, 500, 1000, 8192],
    intro:
      "Megabytes (MB) and mebibytes (MiB) are almost the same size — and that near-miss is exactly the problem. The decimal MB is 1,000,000 bytes; the binary MiB is 1,048,576 bytes, so converting MB to MiB divides by 1.048576, an exact ratio with no estimation. Software that mixes the two labels makes files look slightly larger or smaller than expected, which is why developers, sysadmins and anyone debugging “why is this file bigger here” need the exact figure. The converter above applies the precise decimal-versus-binary factor live.",
    faqs: [
      {
        question: "How many MiB is 100 MB?",
        answer:
          "100 MB equals 95.367432 MiB, because 100,000,000 bytes divided by 1,048,576 bytes per MiB gives 95.37 MiB.",
      },
      {
        question: "How do I convert MB to MiB?",
        answer:
          "Divide the megabyte value by 1.048576 — the exact ratio between the decimal megabyte (1,000,000 bytes) and the binary mebibyte (1,048,576 bytes).",
      },
      {
        question: "What is the difference between MB and MiB?",
        answer:
          "An MB is exactly 1,000,000 bytes (decimal, SI); a MiB is exactly 1,048,576 bytes (binary, IEC). The mb-to-mib ratio of 1.048576 is the whole difference.",
      },
    ],
  },

  // ----------------------------------------------------------------- SPEED
  {
    slug: "kmh-to-mph",
    categorySlug: "speed",
    fromUnitId: "kmh",
    toUnitId: "mph",
    titleCaseFrom: "Kilometers per hour",
    titleCaseTo: "Miles per hour",
    h1: "Kilometers per hour to Miles per hour",
    phrase: "km/h to mph",
    defaultValue: 100,
    tableValues: [30, 50, 60, 100, 120, 130],
    intro:
      "Speed limits are the mostconverted numbers on Earth: a Canadian 100 km/h highway is about 62 mph, and a US 65 mph interstate is roughly 105 km/h. One mile is exactly 1609.344 meters, which makes one km/h exactly 0.621371 mph, so converting km/h to mph is exact multiplication. Drivers renting cars abroad, cyclists comparing trainer speeds with wind data, and car enthusiasts reading European reviews use it constantly — the converter above updates live, and the table below covers the speed-limit values that matter.",
    faqs: [
      {
        question: "How many mph is 100 km/h?",
        answer:
          "100 km/h equals 62.13712 mph, because one km/h is exactly 0.621371 mph (from the mile's definition of 1609.344 meters).",
      },
      {
        question: "How do I convert km/h to mph?",
        answer:
          "Multiply the speed in km/h by 0.621371. For example, 60 km/h gives 37.28227 mph — a typical city speed limit abroad.",
      },
      {
        question: "How many mph is 130 km/h?",
        answer:
          "130 km/h equals 80.77825 mph, using the exact factor of 0.621371 mph per km/h. That is the famous unlimited-adjacent autobahn advisory speed.",
      },
    ],
  },
  {
    slug: "mph-to-kmh",
    categorySlug: "speed",
    fromUnitId: "mph",
    toUnitId: "kmh",
    titleCaseFrom: "Miles per hour",
    titleCaseTo: "Kilometers per hour",
    phrase: "mph to km/h",
    h1: "Miles per hour to Kilometers per hour",
    defaultValue: 60,
    tableValues: [25, 30, 40, 55, 60, 70],
    intro:
      "One mph is exactly 1.609344 km/h — the mile contributes its legal length of 1609.344 meters, and the hours cancel. Converting mph to km/h is therefore exact multiplication, which is handy because speed is where unit mistakes are most expensive: a 70 mph motorway cruise is 112.65 km/h, and misreading that on a European rental's dashboard can cost a ticket. The converter above runs the exact factor live as you type, and the table lists common US speed limits in their metric equivalents.",
    faqs: [
      {
        question: "How many km/h is 60 mph?",
        answer:
          "60 mph equals 96.56064 km/h, because one mph is exactly 1.609344 km/h and 60 times 1.609344 gives 96.56 km/h.",
      },
      {
        question: "How do I convert mph to km/h?",
        answer:
          "Multiply the speed in mph by 1.609344, the exact kilometer-per-hour value of one mile per hour. For example, 30 mph gives 48.28032 km/h.",
      },
      {
        question: "How many km/h is 70 mph?",
        answer:
          "70 mph equals 112.65408 km/h, using the exact factor of 1.609344 km/h per mph — the classic US motorway cruising speed in metric.",
      },
    ],
  },
  {
    slug: "ms-to-kmh",
    categorySlug: "speed",
    fromUnitId: "ms",
    toUnitId: "kmh",
    titleCaseFrom: "Meters per second",
    titleCaseTo: "Kilometers per hour",
    phrase: "m/s to km/h",
    h1: "Meters per second to Kilometers per hour",
    defaultValue: 10,
    tableValues: [1, 5, 10, 15, 20, 30],
    intro:
      "Science, athletics and weather reports quote wind and sprint speeds in meters per second; road signs and car dashboards think in kilometers per hour. The bridge is a clean factor of 3.6: one m/s means 3600 meters per hour, which is exactly 3.6 km/h. No rounding hides in that arithmetic, which is why physics teachers love it. A 100 m sprint at 10 m/s averages 36 km/h, and a 25 m/s storm gust is a 90 km/h wind — the converter above applies the exact 3.6 factor live.",
    faqs: [
      {
        question: "How many km/h is 10 m/s?",
        answer:
          "10 m/s equals 36 km/h exactly, because one m/s is exactly 3.6 km/h (3600 seconds per hour, 1000 meters per kilometer).",
      },
      {
        question: "How do I convert m/s to km/h?",
        answer:
          "Multiply the speed in m/s by 3.6 — an exact factor, since 1 m/s is 3.6 km/h by definition of the units. For example, 5 m/s gives 18 km/h.",
      },
      {
        question: "How many km/h is 30 m/s?",
        answer:
          "30 m/s equals 108 km/h, by the exact m/s-to-km/h factor of 3.6. Forecasters quote storm winds near this speed in both units.",
      },
    ],
  },
  {
    slug: "knots-to-mph",
    categorySlug: "speed",
    fromUnitId: "kn",
    toUnitId: "mph",
    titleCaseFrom: "Knots",
    titleCaseTo: "Miles per hour",
    h1: "Knots to Miles per Hour",
    phrase: "knots to mph",
    defaultValue: 20,
    tableValues: [1, 5, 10, 20, 30, 50],
    intro:
      "The knot — one nautical mile per hour, with the nautical mile defined as exactly 1852 meters — is the legal speed unit of the sea and the sky. Converting knots to mph divides by the ratio between the two miles: one knot is exactly 1.150779 mph, since the statute mile is 1609.344 meters. Sailors reading marine forecasts, pilots cross-checking approach speeds, and anglers quoting boat speeds all live on this conversion, and the table below covers the wind-scale speeds that dominate marine weather reports.",
    faqs: [
      {
        question: "How many mph is 20 knots?",
        answer:
          "20 knots equals 23.01558 mph, because one knot is exactly 1.150779 mph (a nautical mile is 1852 meters; a statute mile is 1609.344 meters).",
      },
      {
        question: "How do I convert knots to mph?",
        answer:
          "Multiply the speed in knots by 1.150779, the exact statute-mph value of one knot. For example, 10 knots gives 11.50779 mph.",
      },
      {
        question: "How many mph is 50 knots?",
        answer:
          "50 knots equals 57.53895 mph, using the exact factor of 1.150779 mph per knot — near gale strength on the Beaufort scale.",
      },
    ],
  },

  // ------------------------------------------------------------------ AREA
  {
    slug: "square-feet-to-square-meters",
    categorySlug: "area",
    fromUnitId: "ft2",
    toUnitId: "m2",
    titleCaseFrom: "Square feet",
    titleCaseTo: "Square meters",
    h1: "Square Feet to Square Meters",
    phrase: "square feet to square meters",
    defaultValue: 1000,
    tableValues: [100, 500, 1000, 1500, 2000, 3000],
    intro:
      "US real-estate listings quote floor space in square feet; most of the world quotes it in square meters, so this is the conversion behind every international apartment hunt. Because the foot is exactly 0.3048 meters, one square foot is exactly 0.09290304 square meters — a clean, exact factor with no estimation. A typical 2000 sq ft American home is about 185.8 m², and a 60 m² European flat is roughly 646 sq ft. Buyers, agents and interior designers use it on every cross-border listing.",
    faqs: [
      {
        question: "How many square meters is 1000 sq ft?",
        answer:
          "1000 square feet equals 92.90304 square meters, since one square foot is exactly 0.09290304 m² (0.3048 m squared).",
      },
      {
        question: "How do I convert square feet to square meters?",
        answer:
          "Multiply the area in square feet by 0.09290304 — the exact factor from squaring the international foot (0.3048 m). For example, 500 sq ft gives 46.45152 m².",
      },
      {
        question: "How many square meters is a 2000 sq ft house?",
        answer:
          "A 2000 sq ft house is 185.80608 m² exactly, using the square-feet-to-square-meters factor of 0.09290304.",
      },
    ],
  },
  {
    slug: "square-meters-to-square-feet",
    categorySlug: "area",
    fromUnitId: "m2",
    toUnitId: "ft2",
    titleCaseFrom: "Square meters",
    titleCaseTo: "Square feet",
    phrase: "square meters to square feet",
    h1: "Square Meters to Square Feet",
    defaultValue: 100,
    tableValues: [10, 30, 50, 100, 150, 200],
    intro:
      "European floor plans, office-space standards and renovation quotes arrive in square meters; American buyers think in square feet, and the conversion between them is exact: one square meter is 10.763910 square feet, the square of 3.28084 feet-per-meter. A 100 m² apartment is about 1076 sq ft, which is why it reads larger to US eyes than the metric number suggests. Agents translating listings, expats comparing rents, and contractors ordering flooring in mixed-unit markets use this daily — live results appear above as you type.",
    faqs: [
      {
        question: "How many square feet is 100 square meters?",
        answer:
          "100 m² equals 1076.391 sq ft, because one square meter is exactly 10.76391 square feet (1/0.3048²).",
      },
      {
        question: "How do I convert square meters to square feet?",
        answer:
          "Multiply the area in square meters by 10.76391, the exact square-foot count in one square meter. For example, 50 m² gives 538.1955 sq ft.",
      },
      {
        question: "How many square feet is a 12x12 room in meters?",
        answer:
          "A 12x12-foot room is 144 sq ft, or 13.377897 m². Reversed: a 12 m² room is 129.1669 sq ft using the same exact factor.",
      },
    ],
  },
  {
    slug: "acres-to-hectares",
    categorySlug: "area",
    fromUnitId: "ac",
    toUnitId: "ha",
    titleCaseFrom: "Acres",
    titleCaseTo: "Hectares",
    h1: "Acres to Hectares",
    phrase: "acres to hectares",
    defaultValue: 10,
    tableValues: [1, 5, 10, 40, 100, 640],
    intro:
      "Land sales still speak acres in the United States and hectares nearly everywhere else. One acre is exactly 4046.8564224 square meters and one hectare is exactly 10,000 square meters, so converting acres to hectares is division by 2.4710538 — every digit exact, nothing estimated. A 10-acre parcel is about 4.05 hectares, and the classic 640-acre survey section is just under 259 hectares. Farmers comparing land prices across borders and landowners reading planning documents use this conversion constantly.",
    faqs: [
      {
        question: "How many hectares is 10 acres?",
        answer:
          "10 acres equals 4.046856 hectares, because one acre is exactly 4046.8564224 m² and one hectare is exactly 10,000 m².",
      },
      {
        question: "How do I convert acres to hectares?",
        answer:
          "Multiply the number of acres by 0.4046856 — the exact hectare area of one acre. For example, 5 acres gives 2.023428 hectares.",
      },
      {
        question: "How many acres is one hectare?",
        answer:
          "One hectare is exactly 2.4710538 acres, the reciprocal of the acres-to-hectares factor — roughly two and a half acres.",
      },
    ],
  },
  {
    slug: "hectares-to-acres",
    categorySlug: "area",
    fromUnitId: "ha",
    toUnitId: "ac",
    titleCaseFrom: "Hectares",
    titleCaseTo: "Acres",
    h1: "Hectares to Acres",
    phrase: "hectares to acres",
    defaultValue: 5,
    tableValues: [1, 2, 5, 10, 50, 100],
    intro:
      "One hectare — a 100-meter square, exactly 10,000 square meters — is the metric world's standard land unit, and it converts to exactly 2.4710538 acres because both are pinned to the same square meter. Agricultural reports, forestry inventories and international land listings quote hectares; US audiences need acres. A 5-hectare farm is a touch over 12.35 acres. The converter above applies the exact factor live, and the table below walks the round hectare numbers that appear in farm and forestry listings most often.",
    faqs: [
      {
        question: "How many acres is 5 hectares?",
        answer:
          "5 hectares equals 12.355269 acres, since one hectare is exactly 2.4710538 acres and 5 times 2.47105 gives 12.36 acres.",
      },
      {
        question: "How do I convert hectares to acres?",
        answer:
          "Multiply the number of hectares by 2.4710538, the exact acre area of one hectare. For example, 10 hectares gives 24.710538 acres.",
      },
      {
        question: "How big is a hectare visually?",
        answer:
          "A hectare is a square 100 meters on a side — 10,000 m² — which converts to 2.4710538 acres, or about one and a half soccer fields by common comparison.",
      },
    ],
  },

  // ---------------------------------------------------------------- VOLUME
  {
    slug: "liters-to-gallons",
    categorySlug: "volume",
    fromUnitId: "l",
    toUnitId: "gal",
    titleCaseFrom: "Liters",
    titleCaseTo: "Gallons",
    phrase: "liters to gallons",
    h1: "Liters to Gallons",
    defaultValue: 5,
    tableValues: [1, 2, 3.785, 5, 10, 20],
    intro:
      "Fuel is the daily battleground: nearly every country pumps gasoline in liters, while the United States prices it per gallon — and the two gallons are different, so this page uses the US liquid gallon of exactly 3785.411784 milliliters. Converting liters to US gallons divides by 3.785411784, an exact legal factor. A 50-liter tank is about 13.2 US gallons, and drivers comparing fuel economy across borders do this arithmetic on every fill-up. The converter above runs the exact factor live; the imperial gallon lives in the full volume converter.",
    faqs: [
      {
        question: "How many gallons is 5 liters?",
        answer:
          "5 liters equals 1.32086 gallons (US liquid), because one US gallon is exactly 3.785411784 liters, so 5 divided by 3.78541 gives 1.32 gal.",
      },
      {
        question: "How do I convert liters to gallons?",
        answer:
          "Divide the number of liters by 3.785411784, the exact liter volume of one US liquid gallon. For example, 10 L gives 2.641721 gal.",
      },
      {
        question: "How many liters is a US gallon?",
        answer:
          "One US liquid gallon is exactly 3.785411784 liters by legal definition. The liters-to-gallons conversion divides by that exact figure.",
      },
    ],
  },
  {
    slug: "gallons-to-liters",
    categorySlug: "volume",
    fromUnitId: "gal",
    toUnitId: "l",
    titleCaseFrom: "Gallons",
    titleCaseTo: "Liters",
    phrase: "gallons to liters",
    h1: "Gallons to Liters",
    defaultValue: 15,
    tableValues: [1, 5, 10, 15, 20, 55],
    intro:
      "Multiply by 3.785411784 and a US liquid gallon becomes liters — a conversion fixed by law, not measured approximately, because the US gallon is defined as exactly 231 cubic inches and the inch is exactly 25.4 mm. Water-utility bills, aquarium sizes, paint coverage and hydration goals all cross this line. A 55-gallon drum is 208.2 liters; a 20-gallon tank is 75.7 liters. Note this page uses US gallons — the imperial gallon is 4.54609 liters and lives in the full volume converter.",
    faqs: [
      {
        question: "How many liters is 15 gallons?",
        answer:
          "15 US gallons equals 56.7811777 liters, since one US liquid gallon is exactly 3.785411784 liters and 15 times 3.78541 gives 56.78 L.",
      },
      {
        question: "How do I convert gallons to liters?",
        answer:
          "Multiply the number of US gallons by 3.785411784, the exact liter volume of one US liquid gallon. For example, 10 gal gives 37.8541178 L.",
      },
      {
        question: "How many liters is a 55 gallon drum?",
        answer:
          "A 55-gallon drum holds 208.197648 US gallons' worth — 55 times 3.785411784 gives 208.2 liters, using the exact gallons-to-liters factor.",
      },
    ],
  },
  {
    slug: "oz-to-ml",
    categorySlug: "volume",
    fromUnitId: "floz",
    toUnitId: "ml",
    titleCaseFrom: "Fluid ounces",
    titleCaseTo: "Milliliters",
    phrase: "oz to ml",
    h1: "Fluid Ounces to Milliliters",
    defaultValue: 8,
    tableValues: [0.5, 1, 2, 8, 12, 16],
    intro:
      "The US fluid ounce is legally exactly 29.5735295625 milliliters — defined through the US gallon (231 cubic inches) and the international inch. Converting oz to ml is therefore exact multiplication, which matters for anything poured: cocktail recipes, medicine doses, perfume bottles and travel toiletry limits. A standard 1.7 oz bottle of spirits is 50.3 ml, and the TSA's 3.4 oz carry-on rule is a hair over 100 ml. The converter above applies the exact factor live; the table covers the bottle sizes people look up.",
    faqs: [
      {
        question: "How many ml is 8 oz?",
        answer:
          "8 US fl oz equals 236.5882365 ml, because one US fluid ounce is exactly 29.5735295625 ml and 8 times 29.5735 gives 236.59 ml — one US cup.",
      },
      {
        question: "How do I convert oz to ml?",
        answer:
          "Multiply the number of US fluid ounces by 29.5735295625, the exact milliliter volume of one US fl oz. For example, 4 oz gives 118.294118 ml.",
      },
      {
        question: "How many ml is 3.4 oz?",
        answer:
          "3.4 US fl oz equals 100.55 ml (3.4 times the exact 29.5735295625 ml per ounce) — the carry-on liquid limit airports enforce at 100 ml.",
      },
    ],
  },
  {
    slug: "ml-to-oz",
    categorySlug: "volume",
    fromUnitId: "ml",
    toUnitId: "floz",
    titleCaseFrom: "Milliliters",
    titleCaseTo: "Fluid ounces",
    phrase: "ml to oz",
    h1: "Milliliters to Fluid Ounces",
    defaultValue: 500,
    tableValues: [30, 50, 100, 250, 500, 750],
    intro:
      "Converting ml to oz means dividing by 29.5735295625 — the exact milliliter content of one US fluid ounce, fixed by law rather than measured. This is the conversion that untangles wine labels (a 750 ml bottle is 25.4 oz), cosmetics sizing, and mixed-drink recipes written for American bartenders but poured with metric jiggers. A 50 ml miniature is 1.7 oz. Everything above updates live as you type, and the six table rows below are the bottle and can sizes that dominate packaging worldwide.",
    faqs: [
      {
        question: "How many oz is 500 ml?",
        answer:
          "500 ml equals 16.907011 US fluid ounces, because one US fl oz is exactly 29.5735295625 ml and 500 divided by 29.5735 gives 16.91 oz.",
      },
      {
        question: "How do I convert ml to oz?",
        answer:
          "Divide the number of milliliters by 29.5735295625, the exact ml volume of one US fluid ounce. For example, 100 ml gives 3.381402 oz.",
      },
      {
        question: "How many oz is 750 ml?",
        answer:
          "A 750 ml wine bottle is 25.3605 oz (750 divided by the exact 29.5735295625 ml per US fl oz). The ml-to-oz factor is legal and exact.",
      },
    ],
  },
  {
    slug: "liters-to-quarts",
    categorySlug: "volume",
    fromUnitId: "l",
    toUnitId: "qt",
    titleCaseFrom: "Liters",
    titleCaseTo: "Quarts",
    phrase: "liters to quarts",
    h1: "Liters to Quarts",
    defaultValue: 2,
    tableValues: [0.5, 1, 2, 3, 4, 5],
    intro:
      "The US liquid quart is exactly 946.352946 milliliters — one fourth of the 3785.411784 ml gallon — so converting liters to quarts divides by 0.946352946, an exact factor with nothing estimated. A liter is therefore just a bit larger than a quart: 1 L is about 1.057 quarts. Dairy aisles, soup recipes and motor-oil bottles are where this conversion earns its keep, since US packaging sticks to quarts while the rest of the world sticks to liters. Results above appear live; the table covers kitchen-scale amounts.",
    faqs: [
      {
        question: "How many quarts is 2 liters?",
        answer:
          "2 liters equals 2.113376 US liquid quarts, because one quart is exactly 0.946352946 liters and 2 divided by 0.946353 gives 2.11 qt.",
      },
      {
        question: "How do I convert liters to quarts?",
        answer:
          "Divide the number of liters by 0.946352946 — the exact liter volume of one US liquid quart. For example, 1 L gives 1.056688 qt.",
      },
      {
        question: "Is a liter bigger than a quart?",
        answer:
          "Yes — one liter is 1.056688 US quarts, about 5.7% larger. The liters-to-quarts factor of 0.946352946 liters per quart is exact by definition.",
      },
    ],
  },
  {
    slug: "cups-to-ml",
    categorySlug: "volume",
    fromUnitId: "cup",
    toUnitId: "ml",
    titleCaseFrom: "Cups",
    titleCaseTo: "Milliliters",
    h1: "Cups to Milliliters",
    phrase: "cups to ml",
    defaultValue: 2,
    tableValues: [0.25, 0.5, 1, 1.5, 2, 4],
    intro:
      "The US legal cup is exactly 236.5882365 milliliters — the figure this page uses, matching US nutrition labels and most modern recipes. Converting cups to ml is therefore exact multiplication, though it remains the messiest kitchen conversion because “a cup” varies by country (a metric cup is 250 ml, a Japanese cup 200 ml). Bakers scaling recipes, cooks translating US food blogs, and nutrition apps logging servings all need the exact US figure. The converter above applies it live; the table starts at quarter cups for tablespoon math.",
    faqs: [
      {
        question: "How many ml is 2 cups?",
        answer:
          "2 US cups equals 473.176473 ml, because one US legal cup is exactly 236.5882365 ml and 2 times 236.588 gives 473.18 ml — one US pint.",
      },
      {
        question: "How do I convert cups to ml?",
        answer:
          "Multiply the number of US cups by 236.5882365, the exact milliliter volume of one US legal cup. For example, 1.5 cups gives 354.882355 ml.",
      },
      {
        question: "How many ml is a quarter cup?",
        answer:
          "A quarter US cup is 59.1470591 ml (0.25 times the exact 236.5882365 ml per cup) — four US tablespoons.",
      },
    ],
  },

  // ------------------------------------------------------------------ TIME
  {
    slug: "days-to-hours",
    categorySlug: "time",
    fromUnitId: "d",
    toUnitId: "h",
    titleCaseFrom: "Days",
    titleCaseTo: "Hours",
    h1: "Days to Hours",
    phrase: "days to hours",
    defaultValue: 7,
    tableValues: [1, 2, 3, 7, 14, 30],
    intro:
      "Days-to-hours is exact arithmetic: one day is defined as 24 hours of 3600 seconds each, so converting is multiplication by 24 with no averages or fudge factors anywhere. Project managers quoting sprint lengths, hospital staff tracking shift cycles, students converting lab durations and travelers counting layover hours all use it. Seven days is 168 hours — the exact length of a week — and a 30-day month is 720 hours on the nose. The converter above updates as you type, and the table lists the day counts that planning conversations use most.",
    faqs: [
      {
        question: "How many hours is 7 days?",
        answer:
          "7 days equals 168 hours, because one day is exactly 24 hours and 7 times 24 gives 168 — one full week.",
      },
      {
        question: "How do I convert days to hours?",
        answer:
          "Multiply the number of days by 24, the exact hour count in one day. For example, 3 days gives 72 hours.",
      },
      {
        question: "How many hours is 30 days?",
        answer:
          "30 days equals 720 hours exactly (30 times the 24 hours per day). The days-to-hours factor of 24 is a definition, not an approximation.",
      },
    ],
  },
  {
    slug: "hours-to-minutes",
    categorySlug: "time",
    fromUnitId: "h",
    toUnitId: "min",
    titleCaseFrom: "Hours",
    titleCaseTo: "Minutes",
    h1: "Hours to Minutes",
    phrase: "hours to minutes",
    defaultValue: 2,
    tableValues: [0.25, 0.5, 1, 2, 4, 8],
    intro:
      "The most ordinary time conversion there is — and still the one people reach for a tool to double-check. One hour is exactly 60 minutes by definition, so converting hours to minutes is multiplication by 60, with zero estimation. Timesheets, cooking timers, meeting lengths, medication intervals and workout blocks all get quoted across this boundary. A 1.5-hour movie is 90 minutes; an 8-hour workday is 480 minutes for payroll systems. The converter above computes it live; the table walks the fractions of an hour that calendars and timesheets produce.",
    faqs: [
      {
        question: "How many minutes is 2 hours?",
        answer:
          "2 hours equals 120 minutes, because one hour is exactly 60 minutes and 2 times 60 gives 120.",
      },
      {
        question: "How do I convert hours to minutes?",
        answer:
          "Multiply the number of hours by 60, the exact minute count in one hour. For example, 4 hours gives 240 minutes.",
      },
      {
        question: "How many minutes is 8 hours?",
        answer:
          "8 hours equals 480 minutes exactly (8 times the 60 minutes per hour) — the standard full workday in timesheet systems.",
      },
    ],
  },
  {
    slug: "weeks-to-days",
    categorySlug: "time",
    fromUnitId: "wk",
    toUnitId: "d",
    titleCaseFrom: "Weeks",
    titleCaseTo: "Days",
    h1: "Weeks to Days",
    phrase: "weeks to days",
    defaultValue: 8,
    tableValues: [1, 2, 4, 8, 12, 52],
    intro:
      "Converting weeks to days is multiplication by exactly 7 — clean, defined, no calendar tricks. It is the conversion that project schedules, pregnancy trackers, rental agreements, prescription courses and school terms all quietly depend on. Two weeks of vacation is 14 days; a 12-week fitness plan runs 84 days; a 52-week year is 364 days, one or two short of the calendar's 365. The converter above applies the exact factor live as you type, and the table below lists the week counts that planning and scheduling conversations use most often.",
    faqs: [
      {
        question: "How many days is 8 weeks?",
        answer:
          "8 weeks equals 56 days, because one week is exactly 7 days and 8 times 7 gives 56.",
      },
      {
        question: "How do I convert weeks to days?",
        answer:
          "Multiply the number of weeks by 7, the exact day count in one week. For example, 12 weeks gives 84 days.",
      },
      {
        question: "How many days is 52 weeks?",
        answer:
          "52 weeks equals 364 days exactly — one or two days short of a calendar year, which is why years sometimes contain 53 weeks.",
      },
    ],
  },

  // ---------------------------------------------------------------- ENERGY
  {
    slug: "kj-to-kcal",
    categorySlug: "energy",
    fromUnitId: "kj",
    toUnitId: "kcal",
    titleCaseFrom: "Kilojoules",
    titleCaseTo: "Kilocalories",
    h1: "Kilojoules to Kilocalories",
    phrase: "kj to kcal",
    defaultValue: 1000,
    tableValues: [100, 200, 500, 1000, 2000, 8700],
    intro:
      "Food energy is labeled in kilojoules in Australia, New Zealand and much of Europe, and in kilocalories (“Calories”) in North America — same energy, two labels. The thermochemical definitions make this exact: one kilocalorie is 4184 joules, so one kilojoule is 0.2390057 kcal. An 8700 kJ daily guideline converts to about 2079 kcal. Dietitians, food manufacturers and anyone reading imported nutrition panels use this daily, and the converter above applies the exact factor live as you type.",
    faqs: [
      {
        question: "How many kcal is 1000 kJ?",
        answer:
          "1000 kJ equals 239.0057 kcal, because one kcal is exactly 4184 joules, so 1000 kJ divided by 4.184 gives 239.01 kcal.",
      },
      {
        question: "How do I convert kJ to kcal?",
        answer:
          "Divide the kilojoule value by 4.184, the exact kilojoules in one thermochemical kilocalorie. For example, 500 kJ gives 119.5029 kcal.",
      },
      {
        question: "What is 8700 kJ in calories?",
        answer:
          "8700 kJ equals 2079.449 kcal, using the exact kj-to-kcal factor of 1/4.184. It is the daily energy intake cited in Australian dietary guidelines.",
      },
    ],
  },
  {
    slug: "kcal-to-kj",
    categorySlug: "energy",
    fromUnitId: "kcal",
    toUnitId: "kj",
    titleCaseFrom: "Kilocalories",
    titleCaseTo: "Kilojoules",
    h1: "Kilocalories to Kilojoules",
    phrase: "kcal to kj",
    defaultValue: 500,
    tableValues: [50, 100, 200, 500, 1000, 2000],
    intro:
      "One kilocalorie — the food “Calorie” with a capital C — is exactly 4184 joules in its thermochemical definition, so converting kcal to kJ is multiplication by 4.184 with nothing estimated. A 2000 kcal daily diet is 8368 kJ; a 100 kcal snack is 418.4 kJ. Nutritionists converting US labels for international audiences, food scientists standardizing recipes, and fitness apps syncing between regions rely on the exact figure, which the converter above applies live as you type.",
    faqs: [
      {
        question: "How many kJ is 500 kcal?",
        answer:
          "500 kcal equals 2092 kJ, because one kilocalorie is exactly 4.184 kilojoules and 500 times 4.184 gives 2092 kJ.",
      },
      {
        question: "How do I convert kcal to kJ?",
        answer:
          "Multiply the kilocalorie value by 4.184, the exact kilojoule content of one thermochemical kilocalorie. For example, 100 kcal gives 418.4 kJ.",
      },
      {
        question: "How many kJ is a 2000 calorie diet?",
        answer:
          "A 2000 kcal daily diet equals 8368 kJ exactly, using the kcal-to-kj factor of 4.184 — the reference value on US nutrition labels.",
      },
    ],
  },
  {
    slug: "kwh-to-joules",
    categorySlug: "energy",
    fromUnitId: "kwh",
    toUnitId: "j",
    titleCaseFrom: "Kilowatt-hours",
    titleCaseTo: "Joules",
    h1: "Kilowatt-hours to Joules",
    phrase: "kWh to joules",
    defaultValue: 1,
    tableValues: [0.1, 0.5, 1, 2, 10, 100],
    intro:
      "Electricity bills speak kilowatt-hours; physics speaks joules. The bridge is exact: one watt is one joule per second, and an hour is 3600 seconds, so one kilowatt-hour is exactly 3,600,000 joules. Converting kWh to joules is multiplication by 3.6e6 — no approximation, just definitions multiplied out. A 10 kWh charge in an electric car is 36 megajoules, and a 100 kWh battery holds 360 MJ. Students, energy engineers and curious EV owners use this daily; the converter above applies the exact factor live.",
    faqs: [
      {
        question: "How many joules is 1 kWh?",
        answer:
          "1 kWh equals 3,600,000 joules (3.6 MJ), because one kilowatt is 1000 joules per second and an hour is 3600 seconds.",
      },
      {
        question: "How do I convert kWh to joules?",
        answer:
          "Multiply the kilowatt-hour value by 3,600,000 — the exact joule content of one kWh. For example, 2 kWh gives 7,200,000 J.",
      },
      {
        question: "How many joules is 10 kWh?",
        answer:
          "10 kWh equals 36,000,000 joules (36 MJ), using the exact kwh-to-joules factor of 3.6 million joules per kilowatt-hour.",
      },
    ],
  },
  {
    slug: "joules-to-calories",
    categorySlug: "energy",
    fromUnitId: "j",
    toUnitId: "cal",
    titleCaseFrom: "Joules",
    titleCaseTo: "Calories",
    h1: "Joules to Calories",
    phrase: "joules to calories",
    defaultValue: 1000,
    tableValues: [100, 500, 1000, 4184, 10000, 4184000],
    intro:
      "The thermochemical calorie is defined as exactly 4.184 joules, so converting joules to calories is division by 4.184 — exact by convention, which is why chemistry and nutrition can agree on a single number. The small calorie (cal) heats one gram of water by one degree; the food Calorie (kcal) is a thousand of them. Exercise bikes reporting “burned calories,” physics homework, and food-science conversions all cross this line. The converter above applies the exact factor live, with the table covering lab-scale and snack-scale energies.",
    faqs: [
      {
        question: "How many calories is 1000 joules?",
        answer:
          "1000 joules equals 239.0057 small calories (cal), because one calorie is exactly 4.184 joules. That is about 0.239 food Calories (kcal).",
      },
      {
        question: "How do I convert joules to calories?",
        answer:
          "Divide the joule value by 4.184, the exact joule content of one thermochemical calorie. For example, 500 J gives 119.5029 cal.",
      },
      {
        question: "How many joules is one food Calorie?",
        answer:
          "One food Calorie (1 kcal) is exactly 4184 joules. The joules-to-calories factor of 4.184 applies to small calories; divide by 4184 for food Calories.",
      },
    ],
  },

  // -------------------------------------------------------------- PRESSURE
  {
    slug: "psi-to-bar",
    categorySlug: "pressure",
    fromUnitId: "psi",
    toUnitId: "bar",
    titleCaseFrom: "Psi",
    titleCaseTo: "Bar",
    h1: "Psi to Bar",
    phrase: "psi to bar",
    defaultValue: 30,
    tableValues: [1, 10, 30, 32, 35, 100],
    intro:
      "Tire gauges in North America read psi; European pumps and most industrial specs read bar. The psi (pound-force per square inch) converts to bar through exact definitions — one psi is exactly 6894.757293168 pascals and one bar is exactly 100,000 pascals — giving an exact ratio of 0.0689475729 bar per psi. A typical 32 psi tire reading is about 2.21 bar. Drivers abroad, tire-shop techs and divers checking tank fills use this constantly; the converter above applies the exact factor live.",
    faqs: [
      {
        question: "How many bar is 30 psi?",
        answer:
          "30 psi equals 2.0684272 bar, because one psi is exactly 1/14.5037738 bar and 30 times 0.0689476 gives 2.07 bar.",
      },
      {
        question: "How do I convert psi to bar?",
        answer:
          "Multiply the psi value by 0.0689476 — the exact bar equivalent of one psi (6894.757293168 Pa per psi, 100000 Pa per bar). For example, 35 psi gives 2.413165 bar.",
      },
      {
        question: "How many bar is 32 psi?",
        answer:
          "32 psi equals 2.2063223 bar, using the exact psi-to-bar factor of 0.0689475729. That sits inside the typical 2.0-2.4 bar tire range.",
      },
    ],
  },
  {
    slug: "bar-to-psi",
    categorySlug: "pressure",
    fromUnitId: "bar",
    toUnitId: "psi",
    titleCaseFrom: "Bar",
    titleCaseTo: "Psi",
    h1: "Bar to Psi",
    phrase: "bar to psi",
    defaultValue: 2.2,
    tableValues: [1, 1.5, 2, 2.2, 2.4, 10],
    intro:
      "One bar — exactly 100,000 pascals — is metric pressure's everyday unit, close enough to one atmosphere (101,325 Pa) that meteorology and industry use it interchangeably. Converting bar to psi multiplies by 14.5037738, an exact figure derived from the psi's definition of 6894.757293168 pascals. A 2.2 bar tire is about 31.9 psi. Anyone filling tires at a European pump, reading a compressor label, or calibrating a diver's regulator depends on this exact conversion, live above.",
    faqs: [
      {
        question: "How many psi is 2.2 bar?",
        answer:
          "2.2 bar equals 31.9083 psi, because one bar is exactly 14.5037738 psi and 2.2 times 14.5038 gives 31.91 psi.",
      },
      {
        question: "How do I convert bar to psi?",
        answer:
          "Multiply the bar value by 14.5037738, the exact psi equivalent of one bar. For example, 1 bar gives 14.5037738 psi — roughly one atmosphere.",
      },
      {
        question: "How many psi is 2.4 bar?",
        answer:
          "2.4 bar equals 34.80906 psi, using the exact bar-to-psi factor of 14.5037738 — the upper end of the typical passenger-tire range.",
      },
    ],
  },
  {
    slug: "psi-to-kpa",
    categorySlug: "pressure",
    fromUnitId: "psi",
    toUnitId: "kpa",
    titleCaseFrom: "Psi",
    titleCaseTo: "Kilopascals",
    h1: "Psi to Kilopascals",
    phrase: "psi to kPa",
    defaultValue: 32,
    tableValues: [1, 10, 30, 32, 35, 100],
    intro:
      "Canadian tire-pressure placards, many Asian vehicle stickers and most engineering datasheets quote kilopascals, while US gauges quote psi. The conversion is exact: one psi is 6894.757293168 pascals — 6.894757293168 kPa — a figure fixed by the definitions of the pound-force, inch and pascal. A 32 psi tire runs at 220.6 kPa; the typical 30-35 psi range spans about 207-241 kPa. Techs, engineers and cross-border drivers use this daily; results above update as you type.",
    faqs: [
      {
        question: "How many kPa is 32 psi?",
        answer:
          "32 psi equals 220.6322 kPa, because one psi is exactly 6.894757293168 kPa and 32 times 6.89476 gives 220.63 kPa.",
      },
      {
        question: "How do I convert psi to kPa?",
        answer:
          "Multiply the psi value by 6.894757, the exact kilopascal equivalent of one psi. For example, 30 psi gives 206.8427 kPa.",
      },
      {
        question: "How many kPa is 35 psi?",
        answer:
          "35 psi equals 241.3165 kPa, using the exact psi-to-kPa factor of 6.894757293168 — within the typical passenger-car tire range.",
      },
    ],
  },
  {
    slug: "kpa-to-psi",
    categorySlug: "pressure",
    fromUnitId: "kpa",
    toUnitId: "psi",
    titleCaseFrom: "Kilopascals",
    titleCaseTo: "Psi",
    h1: "Kilopascals to Psi",
    phrase: "kPa to psi",
    defaultValue: 220,
    tableValues: [100, 180, 200, 220, 240, 101.325],
    intro:
      "Converting kPa to psi divides by 6.894757293168 — or multiplies by 0.1450377 — an exact figure, since the psi is defined as 6894.757293168 pascals and the kPa is simply 1000 pascals. Vehicle-door placards in metric countries, industrial pressure ratings and pump spec sheets all feed this conversion. A 220 kPa reading is 31.9 psi; standard sea-level air pressure at 101.325 kPa is 14.7 psi. The converter above applies the exact ratio live, and the table lists placard-style values in round numbers.",
    faqs: [
      {
        question: "How many psi is 220 kPa?",
        answer:
          "220 kPa equals 31.9083 psi, because one kPa is exactly 0.1450377 psi (the reciprocal of 6.894757 kPa per psi).",
      },
      {
        question: "How do I convert kPa to psi?",
        answer:
          "Multiply the kilopascal value by 0.1450377, the exact psi equivalent of one kPa. For example, 240 kPa gives 34.80906 psi.",
      },
      {
        question: "How many psi is atmospheric pressure in kPa?",
        answer:
          "Standard sea-level pressure is 101.325 kPa, which converts to 14.69595 psi — familiar as the “14.7 psi” figure in tire and diving contexts.",
      },
    ],
  },
];

/** All pairs belonging to one category, in file order. */
export function pairsForCategory(categorySlug: string): PairDef[] {
  return pairs.filter((p) => p.categorySlug === categorySlug);
}

/** Look up one pair by its category slug and pair slug. */
export function getPair(
  categorySlug: string,
  pairSlug: string
): PairDef | undefined {
  return pairs.find(
    (p) => p.categorySlug === categorySlug && p.slug === pairSlug
  );
}

/** The pairs featured on the homepage "Popular conversions" section. */
export const POPULAR_PAIR_SLUGS: readonly string[] = [
  "cm-to-inches",
  "inches-to-cm",
  "kg-to-lbs",
  "lbs-to-kg",
  "celsius-to-fahrenheit",
  "fahrenheit-to-celsius",
  "meters-to-feet",
  "feet-to-meters",
  "km-to-miles",
  "miles-to-km",
  "mb-to-gb",
  "liters-to-gallons",
] as const;
