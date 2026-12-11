import 'dotenv/config';
import slugify from 'slugify';
import { PrismaClient } from './prisma/generated/prisma/client.ts';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? 'file:./prisma/dev.db',
});
const prisma = new PrismaClient({ adapter });

const num = (id, label, placeholder, hint) => ({ id, type: 'input', label, placeholder, hint });
const pick = (id, label, values, hint) => ({ id, type: 'select', label, values, hint });

const TOOLS = [
  // ---------- finance ----------
  {
    name: 'EMI Calculator',
    category: 'finance',
    data: {
      info: 'Work out your monthly loan instalment, total interest and total repayment.',
      image: '/home/section_6/anthony-rosset-5r5554u-mho-unsplash.webp',
      imageAlt: 'Financial planning workspace showing loan projections',
      note: 'Uses standard reducing-balance monthly amortisation with interest compounded monthly.',
      example: 'Example: ₹5,00,000 at 9% annual interest for 5 years.',
      fields: [
        num('loan', 'Loan amount', '500000', 'Total principal borrowed'),
        num('rate', 'Annual interest rate (%)', '9', 'Nominal yearly rate'),
        num('years', 'Loan term (years)', '5', 'Repayment duration in years'),
      ],
      logic: [
        {
          id: 'emi',
          formula:
            'rate == 0 ? loan / (years * 12) : loan * (rate / 1200) * pow(1 + rate / 1200, years * 12) / (pow(1 + rate / 1200, years * 12) - 1)',
        },
        { id: 'total', formula: 'emi * years * 12' },
        { id: 'interest', formula: 'total - loan' },
      ],
      result: {
        title: 'Your loan breakdown',
        items: [
          { label: 'Monthly EMI', value: 'emi' },
          { label: 'Total interest', value: 'interest' },
          { label: 'Total repayment', value: 'total' },
        ],
      },
    },
  },
  {
    name: 'SIP Calculator',
    category: 'finance',
    data: {
      info: 'See what a monthly investment could grow to at an expected annual return.',
      note: 'Assumes monthly contributions made at the start of each month and compounded monthly.',
      example: 'Example: ₹10,000 monthly at 12% expected annual return for 10 years.',
      fields: [
        num('monthly', 'Monthly investment', '10000', 'Fixed amount invested each month'),
        num('rate', 'Expected return (% per year)', '12', 'Estimated annualised return'),
        num('years', 'Duration (years)', '10', 'Investment horizon in years'),
      ],
      logic: [
        {
          id: 'value',
          formula:
            'rate == 0 ? monthly * years * 12 : monthly * ((pow(1 + rate / 1200, years * 12) - 1) / (rate / 1200)) * (1 + rate / 1200)',
        },
        { id: 'invested', formula: 'monthly * years * 12' },
        { id: 'gain', formula: 'value - invested' },
      ],
      result: {
        title: 'Projected growth',
        items: [
          { label: 'Maturity value', value: 'value' },
          { label: 'Amount invested', value: 'invested' },
          { label: 'Estimated gain', value: 'gain' },
        ],
      },
    },
  },
  {
    name: 'Simple Interest Calculator',
    category: 'finance',
    data: {
      info: 'Calculate interest earned or owed when it is not compounded.',
      note: 'Interest is calculated strictly on the original principal over the full time period.',
      example: 'Example: ₹50,000 at 8% per year for 3 years.',
      fields: [
        num('principal', 'Principal', '50000', 'Initial base amount'),
        num('rate', 'Rate (% per year)', '8', 'Annual interest percentage'),
        num('years', 'Time (years)', '3', 'Duration in years'),
      ],
      logic: [
        { id: 'interest', formula: 'principal * rate * years / 100' },
        { id: 'total', formula: 'principal + interest' },
      ],
      result: {
        title: 'Interest summary',
        items: [
          { label: 'Total amount', value: 'total' },
          { label: 'Interest', value: 'interest' },
        ],
      },
    },
  },
  {
    name: 'Compound Interest Calculator',
    category: 'finance',
    data: {
      info: 'Find the future value of a lump sum with interest added at regular intervals.',
      note: 'Higher compounding frequency increases effective yield over the same annual rate.',
      example: 'Example: ₹1,00,000 at 10% for 5 years compounded Quarterly.',
      fields: [
        num('principal', 'Principal', '100000', 'Initial lump-sum amount'),
        num('rate', 'Rate (% per year)', '10', 'Annual nominal rate'),
        num('years', 'Time (years)', '5', 'Compounding period in years'),
        pick(
          'freq',
          'Compounding',
          ['Yearly', 'Half-yearly', 'Quarterly', 'Monthly'],
          'How often interest is added',
        ),
      ],
      logic: [
        {
          id: 'n',
          type: 'lookup',
          field: 'freq',
          values: { Yearly: 1, 'Half-yearly': 2, Quarterly: 4, Monthly: 12 },
        },
        { id: 'amount', formula: 'principal * pow(1 + rate / (100 * n), n * years)' },
        { id: 'interest', formula: 'amount - principal' },
      ],
      result: {
        title: 'Future value',
        items: [
          { label: 'Final amount', value: 'amount' },
          { label: 'Interest earned', value: 'interest' },
        ],
      },
    },
  },
  {
    name: 'GST Calculator',
    category: 'finance',
    data: {
      info: 'Add GST to a price and see the tax amount and the final total.',
      note: 'Applies exclusive tax on top of the base price using the selected slab.',
      example: 'Example: ₹2,500 base price at 18% GST.',
      fields: [
        num('amount', 'Price before GST', '2500', 'Net taxable amount'),
        pick('gstRate', 'GST rate (%)', ['5', '12', '18', '28'], 'Applicable tax slab'),
      ],
      logic: [
        { id: 'gst', formula: 'amount * gstRate / 100' },
        { id: 'total', formula: 'amount + gst' },
      ],
      result: {
        title: 'GST summary',
        items: [
          { label: 'Price with GST', value: 'total' },
          { label: 'GST amount', value: 'gst' },
        ],
      },
    },
  },

  // ---------- health ----------
  {
    name: 'BMI Calculator',
    category: 'health',
    data: {
      info: 'Check your body mass index from your weight and height.',
      note: 'BMI is a general screening metric and does not directly measure body fat or muscle mass.',
      example: 'Example: 70 kg and 175 cm height.',
      fields: [
        num('weight', 'Weight (kg)', '70', 'Weight in kilograms'),
        num('height', 'Height (cm)', '175', 'Height in centimetres'),
      ],
      logic: [
        { id: 'bmi', formula: 'weight / pow(height / 100, 2)' },
        {
          id: 'category',
          type: 'tier',
          compare: 'bmi',
          ranges: [
            { max: 18.5, label: 'Underweight' },
            { max: 24.9, label: 'Healthy weight' },
            { max: 29.9, label: 'Overweight' },
            { max: 9999, label: 'Obese' },
          ],
        },
      ],
      result: {
        title: 'Your BMI',
        items: [
          { label: 'BMI', value: 'bmi' },
          { label: 'Category', value: 'category' },
        ],
      },
    },
  },
  {
    name: 'Daily Calorie Calculator',
    category: 'health',
    data: {
      info: 'Estimate the calories your body needs each day based on your activity.',
      note: 'Uses the Mifflin-St Jeor basal metabolic rate equation multiplied by your activity factor.',
      example: 'Example: Male, 28 years, 72 kg, 178 cm, Moderate activity.',
      fields: [
        pick('gender', 'Gender', ['Male', 'Female'], 'Used for BMR baseline'),
        num('age', 'Age (years)', '28', 'Age in full years'),
        num('weight', 'Weight (kg)', '72', 'Current weight in kg'),
        num('height', 'Height (cm)', '178', 'Height in cm'),
        pick(
          'activity',
          'Activity level',
          ['Sedentary', 'Light', 'Moderate', 'Very active'],
          'Typical weekly exercise & movement',
        ),
      ],
      logic: [
        { id: 'offset', type: 'lookup', field: 'gender', values: { Male: 5, Female: -161 } },
        {
          id: 'factor',
          type: 'lookup',
          field: 'activity',
          values: { Sedentary: 1.2, Light: 1.375, Moderate: 1.55, 'Very active': 1.725 },
        },
        { id: 'bmr', formula: '10 * weight + 6.25 * height - 5 * age + offset' },
        { id: 'tdee', formula: 'bmr * factor' },
      ],
      result: {
        title: 'Daily energy needs',
        items: [
          { label: 'Calories to maintain weight', value: 'tdee' },
          { label: 'Resting calories (BMR)', value: 'bmr' },
        ],
      },
    },
  },
  {
    name: 'Water Intake Calculator',
    category: 'health',
    data: {
      info: 'Get a simple daily water target based on your body weight.',
      note: 'Warm weather, heavy workouts, or higher altitude may increase daily fluid needs.',
      example: 'Example: 65 kg body weight.',
      fields: [num('weight', 'Weight (kg)', '65', 'Body weight in kilograms')],
      logic: [
        { id: 'litres', formula: 'weight * 0.035' },
        { id: 'glasses', formula: 'litres * 1000 / 250' },
      ],
      result: {
        title: 'Daily water target',
        items: [
          { label: 'Litres per day', value: 'litres' },
          { label: 'Glasses (250 ml)', value: 'glasses' },
        ],
      },
    },
  },

  // ---------- math ----------
  {
    name: 'Percentage Calculator',
    category: 'math',
    data: {
      info: 'Find a percentage of a number, and the number after adding or removing it.',
      note: 'Useful for markups, tax estimates, tips, and quick percentage adjustments.',
      example: 'Example: 20% of 1,500.',
      fields: [
        num('value', 'Number', '1500', 'Base value'),
        num('percent', 'Percentage (%)', '20', 'Percentage to apply'),
      ],
      logic: [
        { id: 'part', formula: 'value * percent / 100' },
        { id: 'plus', formula: 'value + part' },
        { id: 'minus', formula: 'value - part' },
      ],
      result: {
        title: 'Percentage results',
        items: [
          { label: 'Percentage of number', value: 'part' },
          { label: 'Number increased by %', value: 'plus' },
          { label: 'Number decreased by %', value: 'minus' },
        ],
      },
    },
  },
  {
    name: 'Discount Calculator',
    category: 'math',
    data: {
      info: 'See the sale price and how much you save after a discount.',
      note: 'Applies a single percentage markdown to the original price.',
      example: 'Example: ₹1,999 item with 25% off.',
      fields: [
        num('price', 'Original price', '1999', 'Listed price before discount'),
        num('discount', 'Discount (%)', '25', 'Percentage discount'),
      ],
      logic: [
        { id: 'saved', formula: 'price * discount / 100' },
        { id: 'final', formula: 'price - saved' },
      ],
      result: {
        title: 'Sale price',
        items: [
          { label: 'You pay', value: 'final' },
          { label: 'You save', value: 'saved' },
        ],
      },
    },
  },

  // ---------- conversion ----------
  {
    name: 'Temperature Converter',
    category: 'conversion',
    data: {
      info: 'Convert Celsius to Fahrenheit and Kelvin instantly.',
      note: 'Kelvin uses an absolute zero baseline (-273.15 °C); 0 °C equals 32 °F.',
      example: 'Example: 25 °C room temperature.',
      fields: [num('celsius', 'Temperature (°C)', '25', 'Value in degrees Celsius')],
      logic: [
        { id: 'f', formula: 'celsius * 9 / 5 + 32' },
        { id: 'k', formula: 'celsius + 273.15' },
      ],
      result: {
        title: 'Converted values',
        items: [
          { label: 'Fahrenheit (°F)', value: 'f' },
          { label: 'Kelvin (K)', value: 'k' },
        ],
      },
    },
  },
  {
    name: 'Length Converter',
    category: 'conversion',
    data: {
      info: 'Convert metres into kilometres, feet, inches and miles.',
      note: 'Uses exact metric and international imperial conversion factors.',
      example: 'Example: 100 metres.',
      fields: [num('meters', 'Length (metres)', '100', 'Distance in metres')],
      logic: [
        { id: 'km', formula: 'meters / 1000' },
        { id: 'ft', formula: 'meters * 3.28084' },
        { id: 'inch', formula: 'meters * 39.3701' },
        { id: 'mi', formula: 'meters / 1609.344' },
      ],
      result: {
        title: 'Converted lengths',
        items: [
          { label: 'Feet', value: 'ft' },
          { label: 'Kilometres', value: 'km' },
          { label: 'Inches', value: 'inch' },
          { label: 'Miles', value: 'mi' },
        ],
      },
    },
  },

  // ---------- date-time ----------
  {
    name: 'Time Duration Calculator',
    category: 'date-time',
    data: {
      info: 'Turn days and hours into total hours, minutes and seconds.',
      note: 'Converts calendar days at 24 hours per day plus any additional hours.',
      example: 'Example: 2 days and 6 hours.',
      fields: [
        num('days', 'Days', '2', 'Number of days'),
        num('hours', 'Hours', '6', 'Additional hours'),
      ],
      logic: [
        { id: 'totalHours', formula: 'days * 24 + hours' },
        { id: 'minutes', formula: 'totalHours * 60' },
        { id: 'seconds', formula: 'minutes * 60' },
      ],
      result: {
        title: 'Total duration',
        items: [
          { label: 'Hours', value: 'totalHours' },
          { label: 'Minutes', value: 'minutes' },
          { label: 'Seconds', value: 'seconds' },
        ],
      },
    },
  },
  {
    name: 'Age Calculator',
    category: 'date-time',
    data: {
      info: 'Find your age in years, months and days from your birth year.',
      note: 'Calculated from whole years between your birth year and current year (365 days/year).',
      example: 'Example: Born 1996 in current year 2026.',
      fields: [
        num('birthYear', 'Birth year', '1996', 'Four-digit birth year'),
        num('currentYear', 'Current year', '2026', 'Four-digit reference year'),
      ],
      logic: [
        { id: 'years', formula: 'currentYear - birthYear' },
        { id: 'months', formula: 'years * 12' },
        { id: 'days', formula: 'years * 365' },
      ],
      result: {
        title: 'Your age',
        items: [
          { label: 'Years', value: 'years' },
          { label: 'Months', value: 'months' },
          { label: 'Days (approx.)', value: 'days' },
        ],
      },
    },
  },
];

async function main() {
  let created = 0;
  for (const t of TOOLS) {
    const slug = slugify(t.name, { lower: true, strict: true, trim: true });
    const exists = await prisma.tool.findUnique({ where: { slug } });
    if (exists) {
      console.log(`skip   ${slug}`);
      continue;
    }
    await prisma.tool.create({ data: { name: t.name, slug, category: t.category, data: t.data } });
    console.log(`create ${slug}`);
    created++;
  }
  console.log(`Done. ${created} new tools.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
