/**
 * Category-level FAQs shown on the ten /convert/[slug] pages, plus their
 * FAQPage JSON-LD. Three questions per category, all unique across the
 * site. Numeric answers are computed from the factors in src/data/units.ts.
 */

import type { ConverterId } from "@/data/units";

export type CategoryFaq = {
  question: string;
  answer: string;
};

export const CATEGORY_FAQS: Record<ConverterId, CategoryFaq[]> = {
  length: [
    {
      question: "How many inches are in a foot?",
      answer:
        "There are exactly 12 inches in one foot, and 3 feet in one yard. Since one inch is exactly 2.54 centimeters, a foot is exactly 30.48 centimeters.",
    },
    {
      question: "How many feet are in a mile?",
      answer:
        "One mile is exactly 5280 feet, which works out to 1609.344 meters. In metric terms a mile is 1.609344 kilometers.",
    },
    {
      question: "Which is longer, a meter or a yard?",
      answer:
        "A meter is longer: one yard is exactly 0.9144 meters, so a meter is about 1.0936 yards, roughly 3.37 inches more.",
    },
  ],
  weight: [
    {
      question: "How many ounces are in a pound?",
      answer:
        "There are exactly 16 ounces (oz) in one pound (lb). In metric units, one pound is exactly 453.59237 grams.",
    },
    {
      question: "How many pounds are in a stone?",
      answer:
        "One stone is exactly 14 pounds, or 6.35029318 kilograms. Stones are used for body weight mainly in the UK and Ireland.",
    },
    {
      question: "How many pounds is a metric ton?",
      answer:
        "One metric ton (1000 kilograms) is 2204.6226 pounds. The US short ton of 2000 pounds is lighter — about 907.18 kilograms.",
    },
  ],
  temperature: [
    {
      question: "What is the formula for Celsius to Fahrenheit?",
      answer:
        "Multiply the Celsius value by 9, divide by 5, then add 32. For example, 20 °C gives (20 × 9/5) + 32 = 68 °F.",
    },
    {
      question: "At what temperature are Celsius and Fahrenheit equal?",
      answer:
        "At −40 degrees, both scales read the same value: −40 °C equals −40 °F. It is the single point where the two scales cross.",
    },
    {
      question: "How do Kelvin and Celsius differ?",
      answer:
        "Kelvin and Celsius steps are the same size; the scales just start at different points. To convert Celsius to Kelvin, add 273.15 — absolute zero is 0 K and −273.15 °C.",
    },
  ],
  "data-storage": [
    {
      question: "How many bits are in a byte?",
      answer:
        "One byte is 8 bits. In decimal (SI) units, one kilobyte is 1000 bytes, and in binary (IEC) units one kibibyte is 1024 bytes.",
    },
    {
      question: "What is the difference between a GB and a GiB?",
      answer:
        "A gigabyte (GB) is exactly 1,000,000,000 bytes, while a gibibyte (GiB) is exactly 1,073,741,824 bytes — 1024³. One GB is about 0.9313 GiB.",
    },
    {
      question: "How many MB are in a GB?",
      answer:
        "In decimal (SI) units, 1000 MB make 1 GB. If your software reports binary MiB and GiB instead, the step is 1024 — the data-storage converter above keeps the two families clearly separated.",
    },
  ],
  speed: [
    {
      question: "How fast is 100 km/h in mph?",
      answer:
        "100 km/h equals 62.13712 mph. The factor is exact: one mile is 1609.344 meters, so 1 km/h is exactly 0.621371 mph.",
    },
    {
      question: "How fast is a knot in miles per hour?",
      answer:
        "One knot is one nautical mile (exactly 1852 meters) per hour, which equals 1.150779 mph. Boats and aircraft use knots because navigational distances are measured in nautical miles.",
    },
    {
      question: "How do you convert m/s to km/h?",
      answer:
        "Multiply the m/s value by exactly 3.6, because there are 3600 seconds in an hour and 1000 meters in a kilometer. For example, 15 m/s is 54 km/h.",
    },
  ],
  area: [
    {
      question: "How big is one acre in square meters?",
      answer:
        "One acre is exactly 4046.8564224 square meters, or about 0.4046856 hectares — roughly 43,560 square feet.",
    },
    {
      question: "How many acres are in a hectare?",
      answer:
        "One hectare — exactly 10,000 square meters, a 100-meter square — is 2.4710538 acres, or about two and a half acres.",
    },
    {
      question: "How many square feet are in a square meter?",
      answer:
        "One square meter is exactly 10.763910 square feet. The factor comes from squaring 3.28084 feet per meter, which itself derives from the exact 0.3048-meter foot.",
    },
  ],
  volume: [
    {
      question: "How many milliliters is one US cup?",
      answer:
        "One US legal cup is exactly 236.5882365 milliliters — the figure used on US nutrition labels. A metric cup, used elsewhere, is 250 mL.",
    },
    {
      question: "How many cups are in a US pint?",
      answer:
        "One US liquid pint is exactly 2 cups, 473.176473 milliliters, or 16 US fluid ounces. The imperial pint is larger: exactly 568.26125 mL.",
    },
    {
      question: "How many teaspoons are in a tablespoon?",
      answer:
        "Three US teaspoons make one US tablespoon: 4.92892159375 mL each, so a tablespoon is 14.78676478125 mL — about half a US fluid ounce.",
    },
  ],
  time: [
    {
      question: "How many seconds are in a day?",
      answer:
        "Exactly 86,400: 24 hours of 60 minutes, each of 60 seconds. Days, hours, minutes and weeks convert exactly; months and years vary, so this site uses their Gregorian averages.",
    },
    {
      question: "How many days is a year on average?",
      answer:
        "The average Gregorian year is 365.2425 days, commonly rounded to 365.24. This converter uses 31,556,952 seconds (365.242199 days) for year conversions — the mean tropical year value standards bodies cite.",
    },
    {
      question: "How many hours are in a week?",
      answer:
        "Exactly 168 — seven days of 24 hours. That makes the 40-hour work week 23.8% of a calendar week, a ratio timesheet systems rely on.",
    },
  ],
  energy: [
    {
      question: "How many joules are in one kilowatt-hour?",
      answer:
        "One kilowatt-hour is exactly 3,600,000 joules (3.6 MJ), because a watt is one joule per second and an hour is 3600 seconds.",
    },
    {
      question: "How does a food Calorie relate to kilojoules?",
      answer:
        "One food Calorie is one kilocalorie (kcal), exactly 4184 joules in its thermochemical definition. Labels in kJ divide by 4.184: an 8700 kJ guideline is about 2079 kcal.",
    },
    {
      question: "What is a BTU in joules?",
      answer:
        "The international-table British thermal unit is 1055.05585 joules, used mainly for heating and cooling capacities in the US — about the energy to raise one pound of water by one degree Fahrenheit.",
    },
  ],
  pressure: [
    {
      question: "How many pascals are in one psi?",
      answer:
        "One pound per square inch (psi) is exactly 6894.757293168 pascals, or about 6.895 kilopascals — the figure tire gauges and engineering specs rely on.",
    },
    {
      question: "What is standard atmospheric pressure in bar and psi?",
      answer:
        "One standard atmosphere is exactly 101,325 pascals — 1.01325 bar, or 14.69595 psi. That is the pressure at sea level by international agreement.",
    },
    {
      question: "How does mmHg relate to kilopascals?",
      answer:
        "One conventional millimeter of mercury is 133.322387415 pascals, so blood pressure of 120 mmHg is about 16 kPa. The torr (101325/760 Pa) is nearly identical but not exactly equal, and this site keeps the two units separate.",
    },
  ],
};
