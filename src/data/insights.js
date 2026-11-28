import { img } from './site';

/* ============================================================
   Insights — educational articles
   General solar-energy education written for Nigerian readers.
   These are informational guides, not claims about Eazivoolt
   projects or performance. Body content blocks: p | h2 | ul | callout
   ============================================================ */

export const insightCategories = [
  'System Sizing',
  'Batteries',
  'Inverters',
  'Solar Panels',
  'Energy Efficiency',
  'Buying Advice',
];

export const insights = [
  {
    slug: 'solar-system-sizing-watts-hours-autonomy',
    title: 'Understanding Solar System Sizing: Watts, Hours & Battery Autonomy',
    category: 'System Sizing',
    readTime: '6 min read',
    excerpt:
      'Getting sizing right is the difference between a system that quietly works and one that constantly disappoints. Here is how the basics fit together.',
    image: img(
      'Engineer calculating solar system sizing with calculator and appliance energy worksheet on a desk, professional close-up',
      'landscape_16_9'
    ),
    body: [
      {
        type: 'p',
        text: 'Most solar disappointments are not caused by bad equipment — they come from sizing a system before the energy demand is properly understood. Sizing is simply the process of matching what you need (demand) with what you can generate and store (supply).',
      },
      { type: 'h2', text: 'Start with the load, not the products' },
      {
        type: 'p',
        text: 'Every appliance consumes power (watts) over time (hours). That combination — watts × hours — gives you watt-hours (Wh), the real unit of energy your system must provide. Before choosing any panel, inverter or battery, list your appliances and estimate their daily usage.',
      },
      {
        type: 'ul',
        items: [
          'List each appliance and its wattage (usually printed on a label).',
          'Estimate how many hours per day it runs.',
          'Multiply for daily watt-hours, then add them together.',
          'Note which appliances must run during a power cut (critical load).',
        ],
      },
      { type: 'h2', text: 'Battery autonomy: how long should it last?' },
      {
        type: 'p',
        text: 'Autonomy is how long your battery can carry the load without solar input — overnight, or through an extended outage. Decide your target: enough for the night, a full day, or longer. Longer autonomy means more battery capacity, which affects both cost and space.',
      },
      {
        type: 'callout',
        text: 'Rule of thumb: define your daily energy need first, then your backup duration. Products come last — they are chosen to fit the numbers, not the other way around.',
      },
      { type: 'h2', text: 'Inverter and array matching' },
      {
        type: 'p',
        text: 'Your inverter must comfortably handle both the continuous load and the surge from motors (fridges, pumps, air conditioners). Your solar array must be large enough to recharge the battery while also powering daytime loads. When these three — array, battery and inverter — are matched correctly, the system performs as designed.',
      },
    ],
  },
  {
    slug: 'lithium-vs-tubular-batteries',
    title: 'Lithium vs Tubular Batteries: Choosing the Right Storage',
    category: 'Batteries',
    readTime: '5 min read',
    excerpt:
      'Battery technology shapes how your solar system feels day to day. Here is a practical comparison to guide the decision.',
    image: img(
      'Comparison of lithium and tubular solar batteries side by side in a clean showroom, professional product photography',
      'landscape_16_9'
    ),
    body: [
      {
        type: 'p',
        text: 'Your battery determines how long your power lasts, how quickly it recharges and how much maintenance it needs. Two common choices are tubular (lead-acid) and lithium (LiFePO4) batteries.',
      },
      { type: 'h2', text: 'Tubular batteries' },
      {
        type: 'ul',
        items: [
          'Generally lower upfront cost per unit of capacity.',
          'Heavier and bulkier for the same usable energy.',
          'Typically need more ventilation and periodic maintenance.',
          'Usually shallower usable depth of discharge to preserve life.',
        ],
      },
      { type: 'h2', text: 'Lithium (LiFePO4) batteries' },
      {
        type: 'ul',
        items: [
          'Higher usable capacity and deeper discharge tolerance.',
          'Lighter, more compact and often modular.',
          'Very low maintenance and faster charging.',
          'Generally longer service life, which can offset the higher upfront cost.',
        ],
      },
      {
        type: 'callout',
        text: 'If budget allows and you value low maintenance and longevity, lithium is usually the better long-term choice. Tubular can still make sense for tighter budgets and lighter use.',
      },
      { type: 'h2', text: 'What matters most' },
      {
        type: 'p',
        text: 'Focus on usable capacity (not just the label number), cycle life, warranty terms and whether the battery integrates cleanly with your inverter. A well-matched battery will always outperform a mismatched premium one.',
      },
    ],
  },
  {
    slug: 'hybrid-vs-off-grid-inverters',
    title: 'Hybrid vs Off-Grid Inverters: What Is the Difference?',
    category: 'Inverters',
    readTime: '5 min read',
    excerpt:
      'Both convert and manage power, but they are built for different situations. Knowing which you need avoids an expensive mistake.',
    image: img(
      'Two modern solar inverters mounted side by side on a clean wall, technical product photography, soft studio lighting',
      'landscape_16_9'
    ),
    body: [
      {
        type: 'p',
        text: 'The inverter is the brain of a solar system. It converts DC power from panels and batteries into the AC power your appliances use, and it decides where power comes from at any moment.',
      },
      { type: 'h2', text: 'Hybrid inverters' },
      {
        type: 'p',
        text: 'Hybrid inverters work with solar, batteries and the grid together. They can charge batteries from solar or grid, run loads from any source, and switch automatically during outages. They suit homes and businesses that have grid access but want to reduce dependence on it.',
      },
      { type: 'h2', text: 'Off-grid inverters' },
      {
        type: 'p',
        text: 'Off-grid inverters are designed for locations without dependable grid supply. They rely on solar and batteries to run everything, often with their own charge control and generator support. They suit remote homes, farms, and sites where the grid is unavailable or unreliable.',
      },
      {
        type: 'callout',
        text: 'Rule of thumb: if you have grid access and want backup plus savings, you usually want a hybrid inverter. If you have no reliable grid, you are designing an off-grid system.',
      },
      { type: 'h2', text: 'What to check' },
      {
        type: 'ul',
        items: [
          'Continuous and surge power ratings relative to your loads.',
          'Battery compatibility (voltage and communication).',
          'Whether you need grid-tie, generator input or both.',
          'Expandability if you plan to grow the system later.',
        ],
      },
    ],
  },
  {
    slug: 'how-many-solar-panels-do-you-need',
    title: 'How Many Solar Panels Do You Actually Need?',
    category: 'Solar Panels',
    readTime: '5 min read',
    excerpt:
      'Panel count is an output of good sizing, not a starting point. Here is how to reason about it sensibly.',
    image: img(
      'Rows of modern solar panels on a rooftop catching morning sunlight, clean geometric composition, premium photography',
      'landscape_16_9'
    ),
    body: [
      {
        type: 'p',
        text: 'There is no single "correct" number of panels. The right count depends on your daily energy use, the sunlight your location receives, and how much you want to recharge and store.',
      },
      { type: 'h2', text: 'Work backwards from demand' },
      {
        type: 'p',
        text: 'Once you know your daily watt-hours, you can estimate the array size needed to generate that energy — accounting for real-world factors like shade, orientation and weather. A well-designed system also produces enough surplus to recharge the battery each day.',
      },
      { type: 'h2', text: 'Why two homes with the same panels feel different' },
      {
        type: 'ul',
        items: [
          'Different appliance mixes and usage hours.',
          'Different backup-duration expectations.',
          'Different site conditions — shading and roof orientation.',
          'Different habits, such as running heavy loads at night.',
        ],
      },
      {
        type: 'callout',
        text: 'Improving efficiency first — efficient appliances, reduced waste — often lets you achieve the same comfort with fewer panels.',
      },
      { type: 'h2', text: 'The takeaway' },
      {
        type: 'p',
        text: 'Design the system around your demand and desired autonomy, then let the panel count follow. If a supplier quotes panels before asking about your usage, that is a warning sign.',
      },
    ],
  },
  {
    slug: 'reduce-energy-consumption-before-solar',
    title: '7 Ways to Reduce Energy Consumption Before Going Solar',
    category: 'Energy Efficiency',
    readTime: '4 min read',
    excerpt:
      'The cheapest kilowatt is the one you never use. Efficiency measures shrink the system you need — and the budget.',
    image: img(
      'Energy-efficient modern home interior with LED lighting and efficient appliances, bright natural daylight, premium interior photography',
      'landscape_16_9'
    ),
    body: [
      {
        type: 'p',
        text: 'Every watt you avoid consuming is a watt you do not need to generate or store. Cutting waste first makes your solar investment smaller, cheaper and more effective.',
      },
      {
        type: 'ul',
        items: [
          'Switch to LED lighting throughout the home or office.',
          'Replace old, inefficient appliances with energy-rated models.',
          'Turn off standby loads and unused devices at the socket.',
          'Use timers or schedules for heavy appliances.',
          'Prioritise efficient cooling and set thermostats sensibly.',
          'Insulate and shade to reduce cooling demand.',
          'Shift heavy usage to daylight hours when solar is producing.',
        ],
      },
      {
        type: 'callout',
        text: 'Efficiency and solar are complementary. Do both, and you get more comfort from a smaller, more affordable system.',
      },
    ],
  },
  {
    slug: 'buying-solar-in-nigeria-guide',
    title: "Buying Solar in Nigeria: A Practical Buyer's Guide",
    category: 'Buying Advice',
    readTime: '6 min read',
    excerpt:
      'How to tell a properly specified system from a tempting but disappointing one — and the questions to ask before you pay.',
    image: img(
      'Customer and solar consultant discussing a quote at a clean showroom table with panels visible, warm professional lighting',
      'landscape_16_9'
    ),
    body: [
      {
        type: 'p',
        text: 'Solar is a long-term purchase. A little diligence up front protects you from costly disappointment later. Here is what to look for.',
      },
      { type: 'h2', text: 'Insist on proper sizing' },
      {
        type: 'p',
        text: 'A serious supplier will ask about your appliances, usage hours and backup expectations before recommending anything. If you are quoted a system without a demand assessment, be cautious.',
      },
      { type: 'h2', text: 'Ask about the components' },
      {
        type: 'ul',
        items: [
          'What are the exact make and model of panels, inverter and batteries?',
          'Are the components genuine and warranty-backed?',
          'Do the parts integrate correctly as a system?',
          'What is and is not covered by warranty?',
        ],
      },
      { type: 'h2', text: 'Understand installation and support' },
      {
        type: 'p',
        text: 'Good workmanship and clear handover matter as much as the hardware. Ask how installation is supervised, how the system is commissioned, and what after-sales support is included.',
      },
      {
        type: 'callout',
        text: 'Be wary of guarantees that sound too good to be true. Reliable solar performance comes from correct sizing, quality components and sound installation — not bold promises.',
      },
      { type: 'h2', text: 'Plan for the future' },
      {
        type: 'p',
        text: 'Choose a system that can grow. Whether it is adding batteries or extra panels later, expandable designs save you from replacing everything when your needs increase.',
      },
    ],
  },
];

export const getInsight = (slug) => insights.find((i) => i.slug === slug);
