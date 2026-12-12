/**
 * Content for the four long-form guides under /guides/[slug].
 *
 * Tone: factual, author-free, hedged where exactness varies ("about",
 * "typically"). All exact figures match the unit tables in
 * src/data/units.ts; approximate figures are marked APPROXIMATE in the
 * table captions where relevant.
 */

export type GuideTable = {
  caption: string;
  headers: string[];
  rows: string[][];
  /** Optional footnote under the table. */
  note?: string;
};

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  table?: GuideTable;
};

export type GuideDef = {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  sections: GuideSection[];
  /** Converter category pages to link under "Related converters". */
  relatedConverters: { label: string; href: string }[];
  /** Preset pair pages to link inline and at the bottom. */
  relatedPairs: { label: string; href: string }[];
};

export const guides: GuideDef[] = [
  {
    slug: "metric-vs-imperial",
    h1: "Metric vs imperial: who uses what, and why it still matters",
    metaTitle:
      "Metric vs imperial: who uses what, and why it still matters | Convertly",
    metaDescription:
      "Which countries use metric and which still use imperial or US customary units, why the split persists, and when exact conversion factors matter.",
    intro: [
      "Two measurement systems still share the planet. The metric system — meters, kilograms, liters, Celsius — is the official standard in nearly every country, while the United States, Liberia and Myanmar are the commonly cited holdouts that still run daily life on imperial or US customary units: feet, pounds, gallons, Fahrenheit. The metric system grew out of late-18th-century France and spread with trade and science; the imperial units it displaced were a patchwork of body-based and agricultural measures, standardized only in the 19th century.",
    ],
    sections: [
      {
        heading: "Who uses what",
        paragraphs: [
          "Metric units are the legal standard for commerce and science across essentially all of Europe, Asia, Africa, South America and Oceania. The United States uses US customary units — similar to but not always identical with British imperial units — for road signs, packaged food, weather and construction. Liberia and Myanmar are commonly listed alongside the US as the remaining non-metric countries, though both have taken steps toward metrication in trade. Even in fully metric countries, exceptions survive: aviation altitude in feet, television screens in inches, and tire pressures often in psi or bar.",
        ],
        table: {
          caption: "Everyday measurements in each system",
          headers: ["What", "Metric", "US customary / imperial"],
          rows: [
            ["Height of a person", "centimeters", "feet and inches"],
            ["Body weight", "kilograms", "pounds (stone in the UK)"],
            ["Road distance", "kilometers", "miles"],
            ["Speed limit", "km/h", "mph"],
            ["Fuel", "liters", "US gallons"],
            ["Oven temperature", "Celsius", "Fahrenheit"],
          ],
        },
      },
      {
        heading: "When exactness matters",
        paragraphs: [
          "Most imperial-to-metric factors are exact by definition, not approximation: one inch is precisely 25.4 millimeters, one pound is precisely 453.59237 grams, and one US liquid gallon is precisely 3785.411784 milliliters. These definitions were fixed by international agreement, so a careful conversion loses nothing to rounding. The one common conversion that cannot use a factor at all is temperature, where Celsius and Fahrenheit need real formulas. If you are filling a prescription, torquing a bolt or interpreting a science paper, use the exact figures; for a weather forecast, a rough mental factor is usually enough.",
        ],
      },
    ],
    relatedConverters: [
      { label: "Length Converter", href: "/convert/length" },
      { label: "Weight & Mass Converter", href: "/convert/weight" },
      { label: "Temperature Converter", href: "/convert/temperature" },
    ],
    relatedPairs: [
      { label: "cm to inches", href: "/convert/length/cm-to-inches" },
      { label: "kg to lbs", href: "/convert/weight/kg-to-lbs" },
      { label: "celsius to fahrenheit", href: "/convert/temperature/celsius-to-fahrenheit" },
    ],
  },
  {
    slug: "cooking-conversion-tables",
    h1: "Cooking conversion tables: cups, grams, mL and oven temperatures",
    metaTitle:
      "Cooking conversion tables: cups, grams, mL, oven temperatures | Convertly",
    metaDescription:
      "US cups to mL, cups to grams for common ingredients, and oven temperature equivalents in °C, °F and gas mark. Free reference tables with exact and typical values.",
    intro: [
      "Recipes cross borders badly. A US recipe asks for cups of flour; a European scale answers in grams; a British oven dial speaks gas mark while the recipe says 180 °C. This guide collects the conversions cooks reach for most, with exact liquid measures and clearly marked approximations for ingredients whose weight depends on how they are packed.",
    ],
    sections: [
      {
        heading: "US cups to milliliters (exact)",
        paragraphs: [
          "The US legal cup used on nutrition labels is exactly 236.5882365 milliliters. Volume conversions between US cups, tablespoons, teaspoons and fluid ounces are therefore exact — the mess only starts when cups from other countries appear: a metric cup is 250 mL and a Japanese cup is 200 mL.",
        ],
        table: {
          caption: "US cups to mL, tablespoons and fluid ounces (exact)",
          headers: ["Cups", "Milliliters", "Tablespoons (US)", "Fluid ounces (US)"],
          rows: [
            ["1/4", "59.1", "4", "2"],
            ["1/3", "78.9", "5.33", "2.67"],
            ["1/2", "118.3", "8", "4"],
            ["2/3", "157.7", "10.67", "5.33"],
            ["3/4", "177.4", "12", "6"],
            ["1", "236.6", "16", "8"],
          ],
          note: "One US tablespoon is exactly 14.78676478125 mL; one US teaspoon is exactly 4.92892159375 mL.",
        },
      },
      {
        heading: "Cups to grams for common ingredients (approximate)",
        paragraphs: [
          "A cup is a volume, but flour and sugar are sold and weighed — so the gram equivalent depends on density and on how firmly the cup was scooped. The figures below are typical values that most bakers use; treat them as a starting scale, not a law.",
        ],
        table: {
          caption: "Typical weight of one US cup — APPROXIMATE, varies by packing and brand",
          headers: ["Ingredient", "Typical grams per US cup", "Common range"],
          rows: [
            ["All-purpose flour", "125", "about 120-125"],
            ["Granulated sugar", "200", "about 200"],
            ["Butter", "227", "exactly 227 for standard US sticks"],
            ["Rolled oats", "90", "about 90"],
            ["Cocoa powder", "110", "about 100-120"],
            ["Rice (uncooked)", "190", "about 185-200"],
          ],
          note: "APPROXIMATE: scoop density varies by brand, sifting and humidity. For baking that matters, weigh the ingredient.",
        },
      },
      {
        heading: "Oven temperatures",
        paragraphs: [
          "Oven dials cluster around a few standard settings. The °C and °F figures below are commonly published equivalents; gas marks follow the UK scale. Your oven may run hot or cold regardless of what the dial says.",
        ],
        table: {
          caption: "Common oven settings",
          headers: ["°C", "°F", "Gas mark"],
          rows: [
            ["140", "275", "1"],
            ["150", "300", "2"],
            ["160", "320", "3"],
            ["180", "350", "4"],
            ["190", "375", "5"],
            ["200", "400", "6"],
            ["220", "450", "7"],
          ],
        },
      },
    ],
    relatedConverters: [
      { label: "Volume Converter", href: "/convert/volume" },
      { label: "Temperature Converter", href: "/convert/temperature" },
      { label: "Weight & Mass Converter", href: "/convert/weight" },
    ],
    relatedPairs: [
      { label: "cups to ml", href: "/convert/volume/cups-to-ml" },
      { label: "oz to ml", href: "/convert/volume/oz-to-ml" },
      { label: "grams to ounces", href: "/convert/weight/grams-to-ounces" },
    ],
  },
  {
    slug: "tire-pressure-guide",
    h1: "Tire pressure: reading psi, bar and kPa on any gauge",
    metaTitle: "Tire pressure: reading psi, bar and kPa on any gauge | Convertly",
    metaDescription:
      "What psi, bar and kPa measure, the typical passenger-car tire pressure range in all three units, and how to convert between them exactly.",
    intro: [
      "Tire pressures are quoted in psi in North America, bar on European pumps, and kilopascals on Canadian door stickers and many Asian vehicles. They are all the same physical quantity — force per area — so every gauge reading can be translated exactly.",
    ],
    sections: [
      {
        heading: "What each unit means",
        paragraphs: [
          "Psi (pounds per square inch) is the pressure of one pound-force spread over one square inch — exactly 6894.757293168 pascals. The bar is exactly 100,000 pascals, conveniently close to standard atmospheric pressure (101,325 Pa). The kilopascal is simply 1000 pascals, the everyday metric pressure unit. Because all three are pinned to the pascal, converting between them is exact arithmetic.",
        ],
        table: {
          caption: "The same typical tire pressures in all three units",
          headers: ["psi", "bar", "kPa"],
          rows: [
            ["30", "2.07", "207"],
            ["32", "2.21", "221"],
            ["35", "2.41", "241"],
          ],
          note: "Typical passenger-car pressures are commonly quoted as about 30-35 psi, 2.0-2.4 bar or 210-240 kPa. Always follow the sticker on your driver's door jamb, not a generic range.",
        },
      },
      {
        heading: "How to convert between them",
        paragraphs: [
          "To go from psi to bar, multiply by 0.0689476 (one psi is exactly 1/14.5037738 bar). To go from psi to kPa, multiply by 6.894757. In the other direction, one bar is exactly 14.5037738 psi and 100 kPa. A quick sanity check: a tire at 32 psi reads about 2.2 bar and 220 kPa — if your three gauges agree after converting, they are all telling the truth.",
          "Two practical notes. First, tire pressures are meant to be measured cold; driving even a few kilometers heats the air and raises the reading by several psi. Second, never rely on a hand pump's dial for the final number — verify with a gauge.",
        ],
      },
    ],
    relatedConverters: [
      { label: "Pressure Converter", href: "/convert/pressure" },
    ],
    relatedPairs: [
      { label: "psi to bar", href: "/convert/pressure/psi-to-bar" },
      { label: "bar to psi", href: "/convert/pressure/bar-to-psi" },
      { label: "psi to kPa", href: "/convert/pressure/psi-to-kpa" },
      { label: "kPa to psi", href: "/convert/pressure/kpa-to-psi" },
    ],
  },
  {
    slug: "understanding-data-sizes",
    h1: "Why your 500 GB drive shows 465 GB: SI vs IEC units explained",
    metaTitle: "Why your 500 GB drive shows 465 GB: SI vs IEC explained | Convertly",
    metaDescription:
      "The difference between decimal (SI) and binary (IEC) units: kB vs KiB, GB vs GiB, and the worked example showing why a 500 GB drive shows 465 GB.",
    intro: [
      "Buy a drive labeled 500 GB, plug it in, and the operating system reports about 465 GB — or 465 GiB, depending on how honest the labeling is. Nothing is missing. The drive and the operating system are using the same word, \"gigabyte,\" for two different units.",
    ],
    sections: [
      {
        heading: "1000 versus 1024",
        paragraphs: [
          "Decimal (SI) storage units step up by 1000, matching how the International System of Units handles every other prefix: one kilobyte (kB) is 1000 bytes, one megabyte (MB) is 1000 kB, one gigabyte (GB) is 1000 MB. Binary (IEC) units step up by 1024, because memory chips naturally organize themselves in powers of two: one kibibyte (KiB) is 1024 bytes, one mebibyte (MiB) is 1024 KiB, one gibibyte (GiB) is 1024 MiB. The IEC introduced the -ibi- names in the 1990s precisely to remove this ambiguity.",
        ],
        table: {
          caption: "Decimal (SI) versus binary (IEC) steps",
          headers: ["Decimal (SI)", "Bytes", "Binary (IEC)", "Bytes"],
          rows: [
            ["1 kB", "1,000", "1 KiB", "1,024"],
            ["1 MB", "1,000,000", "1 MiB", "1,048,576"],
            ["1 GB", "1,000,000,000", "1 GiB", "1,073,741,824"],
            ["1 TB", "1,000,000,000,000", "1 TiB", "1,099,511,627,776"],
          ],
        },
      },
      {
        heading: "The worked example: 500 GB",
        paragraphs: [
          "A drive marketed as 500 GB holds 500,000,000,000 bytes — the decimal claim, and drive manufacturers are consistent about it. Windows and many other systems, however, compute capacity in binary units and then label the result \"GB\" out of habit. Divide the byte count by the size of one GiB: 500,000,000,000 ÷ 1,073,741,824 = 465.66 GiB. That is the entire gap — 465.66 \"GB\" on the screen versus 500 GB on the box, a difference of about 6.9% that grows as drives get bigger (a 1 TB drive shows 931.32 GiB, an 8 TB drive shows 7276.8 TiB-scale losses).",
          "The fix is not new math but clearer labeling: report binary values as GiB, as most Linux tools and macOS versions now do, and the confusion disappears. For quick conversions, the data-storage converter below keeps the two families in separate groups so you always know which one you are using.",
        ],
      },
    ],
    relatedConverters: [
      { label: "Data Storage Converter", href: "/convert/data-storage" },
    ],
    relatedPairs: [
      { label: "gb to gib", href: "/convert/data-storage/gb-to-gib" },
      { label: "mb to mib", href: "/convert/data-storage/mb-to-mib" },
      { label: "tb to gb", href: "/convert/data-storage/tb-to-gb" },
    ],
  },
];

export function getGuide(slug: string): GuideDef | undefined {
  return guides.find((g) => g.slug === slug);
}
