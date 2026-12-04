import { productGallery } from './site';

/* ============================================================
   Products
   NOTE: No prices or technical specifications are invented here.
   Only figures confirmed by the supplier catalogue are listed; anything
   not yet verified is omitted rather than shown as a placeholder value.

   IMAGES
   ------
   All card images are LOCAL, served from public/images/products/.
   Each `gallery` is a list of slides; each slide is a list of candidate
   files tried in order across supported extensions (jpg → webp → jpeg → png).
   Drop more photos into that folder (named as below) to extend a gallery.

   File names used here:
     monocrystalline-solar-panels ... mono, monoanti
     hybrid-inverters .............. hybrid-inverters, offGrid, mppt
     offGrid ....................... offGrid, hybrid-inverters, lifepo4
     lifepo4 ....................... lifepo4, hybrid-inverters, offGrid
     streetlight ................... streetlight, splitLight
     splitLight .................... splitLight, streetlight
     pvcable ....................... pvcable, mono, monoanti
     mppt .......................... mppt, hybrid-inverters, lifepo4
   ============================================================ */

export const productCategories = [
  { slug: 'all', label: 'All Products' },
  { slug: 'solar-panels', label: 'Solar Panels' },
  { slug: 'hybrid-inverters', label: 'Hybrid Inverters' },
  { slug: 'lifepo4', label: 'Lithium Batteries' },
  { slug: 'streetlight', label: 'Solar Streetlights' },
  { slug: 'pvcable', label: 'Accessories' },
];

export const products = [
  {
    slug: 'monocrystalline-solar-panels',
    name: 'Monocrystalline Solar Panels',
    category: 'solar-panels',
    categoryLabel: 'Solar Panels',
    badge: 'Core Product',
    summary:
      'High-efficiency monocrystalline panels for residential and commercial arrays, selected for reliable output in Nigerian conditions.',
    features: [
      'Suitable for rooftop and ground-mount arrays',
      'Available in multiple wattage classes',
      'Genuine, warranty-backed units',
      'Matched to your inverter and battery',
    ],
    specs: [{ label: 'Cell type', value: 'Monocrystalline' }],
    gallery: productGallery('mono', 'monoanti', 'monohorizon', 'roofarray'),
  },
  {
    slug: 'hybrid-inverters',
    name: 'Hybrid Inverters',
    category: 'hybrid-inverters',
    categoryLabel: 'Hybrid Inverters',
    badge: 'Best Seller',
    summary:
      'Hybrid inverters that combine solar input, battery storage, grid and generator supply — pure sine wave output with MPPT solar charging.',
    features: [
      'Solar + battery + grid integration',
      'Pure sine wave output',
      'Expandable for future battery additions',
      'App and monitoring compatible (model dependent)',
    ],
    specs: [
      { label: 'Output waveform', value: 'Pure sine wave' },
      { label: 'Monitoring', value: 'Model dependent' },
    ],
    gallery: productGallery('wthdhybrid', 'vanyohybrid', 'kva2,5', 'kva2,5des'),
    /* Verified model data only. Per-model electrical ratings that are not
       confirmed by the catalogue are omitted — never inferred, and never
       copied from one variant to another. */
    models: [
      {
        brand: 'WTHD',
        name: 'HE200 series',
        format: 'Hybrid inverter',
        variants: ['3 kVA', '5.5 kVA', '6.2 kVA'],
        note:
          'Electrical ratings differ between the 3 kVA, 5.5 kVA and 6.2 kVA models — confirm per model before ordering.',
        specs: [
          { label: 'Output waveform', value: 'Pure sine wave' },
          { label: 'Output voltage', value: '230 V AC' },
          { label: 'Nominal battery voltage', value: '48 VDC' },
          { label: 'Solar input', value: 'MPPT controller, up to 500 V' },
          { label: 'Energy sources', value: 'Grid, solar, battery, generator' },
        ],
      },
    ],
  },
  {
    slug: 'offGrid',
    name: 'Off-Grid Inverters',
    category: 'hybrid-inverters',
    categoryLabel: 'Hybrid Inverters',
    summary:
      'Off-grid inverter solutions for locations without dependable grid access, built around battery storage and solar charging.',
    features: [
      'Ideal for off-grid homes and sites',
      'Battery-first energy architecture',
      'Built-in charge control (model dependent)',
      'Scalable for growing demand',
    ],
    specs: [
      { label: 'Output waveform', value: 'Pure sine wave' },
      { label: 'Charge controller', value: 'Model dependent' },
    ],
    gallery: productGallery('wthdsetup', 'inverterarray', 'kva11', 'wthd3kva'),
  },
  {
    slug: 'lifepo4',
    name: 'Lithium (LiFePO4) Batteries',
    category: 'lifepo4',
    categoryLabel: 'Lithium Batteries',
    badge: 'Long Life',
    summary:
      'Deep-cycle LiFePO4 storage in 51.2 V wall-mount, rack-mount and stacked formats — safe, long-life storage for modern solar systems.',
    features: [
      'Deep-cycle LiFePO4 chemistry',
      'Long service life and stable performance',
      'Rack, wall and modular formats',
      'Integrates with hybrid inverters',
    ],
    specs: [{ label: 'Chemistry', value: 'LiFePO4' }],
    gallery: productGallery('kw8', 'kw15', 'KW2,5', 'KW5', 'V12,100AH', 'vandry'),
    /* Verified model data only, kept distinct per brand. "Marketed capacity"
       (a round number used in product naming) is separated from "Nominal
       energy" (the calculated Wh figure). Cycle-life and design-life values
       are shown with their conditions where stated, and are never presented
       as a warranty or a guaranteed service life. */
    models: [
      {
        brand: 'WTHD',
        name: 'Wall-mount 5 kWh class',
        format: 'Wall-mount',
        note: 'Exact model code to be confirmed.',
        specs: [
          { label: 'Nominal voltage', value: '51.2 V' },
          { label: 'Capacity (Ah)', value: '100 Ah' },
          { label: 'Marketed capacity', value: '5 kWh class' },
          { label: 'Nominal energy', value: '5.12 kWh' },
          { label: 'Chemistry', value: 'LiFePO4' },
          { label: 'Cycle life', value: '6000+ cycles at 80% DOD' },
          { label: 'BMS', value: 'Smart BMS' },
          { label: 'Communication', value: 'RS485 / CAN' },
          { label: 'Warranty', value: '5 years' },
        ],
      },
      {
        brand: 'VANYO',
        name: 'WY51.2-100',
        format: 'Wall-mount & 3U rack-mount',
        note: 'Supplied in wall-mount and 3U rack-mount formats.',
        specs: [
          { label: 'Nominal voltage', value: '51.2 V' },
          { label: 'Capacity (Ah)', value: '100 Ah' },
          { label: 'Marketed capacity', value: '5 kWh class' },
          { label: 'Nominal energy', value: '5.12 kWh' },
          { label: 'Cell configuration', value: '16S-1P' },
          { label: 'Chemistry', value: 'LiFePO4' },
          { label: 'Cycle life', value: '6000 cycles at 25 °C, 80% DOD' },
          { label: 'Communication', value: 'RS485 / CAN' },
          { label: 'Parallel capability', value: 'Up to 16 modules' },
          { label: 'Rack-mount size (3U)', value: '442 × 420 × 133.5 mm' },
        ],
      },
      {
        brand: 'WTHD',
        name: 'High-capacity 15 kWh class',
        format: 'High-capacity storage',
        note: 'Exact model code and cycle-test conditions to be confirmed.',
        specs: [
          { label: 'Nominal voltage', value: '51.2 V' },
          { label: 'Capacity (Ah)', value: '300 Ah' },
          { label: 'Marketed capacity', value: '15 kWh class' },
          { label: 'Nominal energy', value: '15.36 kWh' },
          { label: 'Chemistry', value: 'LiFePO4' },
          { label: 'Cycle life', value: '6000 cycles' },
          { label: 'BMS', value: 'Smart BMS' },
          { label: 'Warranty', value: '5 years (manufacturer)' },
        ],
      },
      {
        brand: 'VANYO',
        name: 'Modular stacking range',
        format: 'Stacked modules',
        note:
          'Design life is a manufacturer specification, not a warranty or a guaranteed service life.',
        specs: [
          { label: 'Models', value: 'WY51.2-100 – WY307.2-100' },
          { label: 'Capacity range', value: '5.12 – 30.72 kWh' },
          { label: 'Chemistry', value: 'LiFePO4' },
          { label: 'Cycle life', value: '6000 cycles' },
          { label: 'Communication', value: 'RS485 / CAN' },
          { label: 'Design life (manufacturer claim)', value: '15 years' },
        ],
      },
    ],
  },
  {
    slug: 'streetlight',
    name: 'Solar Streetlights',
    category: 'streetlight',
    categoryLabel: 'Solar Streetlights',
    summary:
      'All-in-one solar streetlights with panel, battery and LED integrated into a single unit — simple to install and maintain.',
    features: [
      'All-in-one compact design',
      'Motion-sensing and dimming modes (model dependent)',
      'No grid connection or trenching required',
      'Suited to estates, roads and compounds',
    ],
    specs: [],
    gallery: productGallery('streetlight', 'allin', 'allstr', 'allinstr', 'eyes4', 'eyes10', 'eyes10vid', 'eyes20vid' ),
  },
  {
    slug: 'splitLight',
    name: 'Split-Type Solar Streetlights',
    category: 'streetlight',
    categoryLabel: 'Solar Streetlights',
    summary:
      'Separate-panel solar streetlights for broader lighting coverage and higher output on roads and large compounds.',
    features: [
      'Separately mounted panel for better capture',
      'Higher output for roads and open areas',
      'Configurable pole and mounting options',
      'Community and estate deployments',
    ],
    specs: [],
    gallery: productGallery('splitLight', 'split2'),
  },
  // {
  //   slug: 'pvcable',
  //   name: 'PVC Cables',
  //   category: 'pvcable',
  //   categoryLabel: 'Accessories',
  //   summary:
  //     'Roof and ground mounting structures, cables, connectors and protection components to complete a safe, tidy installation.',
  //   features: [
  //     'Aluminium and galvanised mounting options',
  //     'Roof and ground-mount configurations',
  //     'DC cabling, connectors and trunking',
  //     // 'Protection and isolation components',
  //   ],
  //   specs: [
  //     { label: 'Mount type', value: 'Roof / Ground' },
  //     { label: 'Material', value: ON_REQUEST },
  //     { label: 'Cable rating', value: ON_REQUEST },
  //     { label: 'Availability', value: 'Sold with systems / bulk' },
  //   ],
  //   gallery: productGallery('pvcable', 'mono', 'monoanti'),
  // },
  // {
  //   slug: 'mppt',
  //   name: 'Charge Controllers & Monitoring',
  //   category: 'pvcable',
  //   categoryLabel: 'Accessories',
  //   summary:
  //     'MPPT charge controllers and monitoring accessories that protect your batteries and help you track system performance.',
  //   features: [
  //     'MPPT charge controllers available',
  //     'Battery protection and regulation',
  //     'System monitoring accessories',
  //     'Compatible components supplied together',
  //   ],
  //   specs: [
  //     { label: 'Controller type', value: 'MPPT' },
  //     { label: 'Current rating', value: ON_REQUEST },
  //     { label: 'Monitoring', value: 'App / Display options' },
  //     { label: 'Compatibility', value: ON_REQUEST },
  //   ],
  //   gallery: productGallery('mppt', 'hybrid-inverters', 'lifepo4'),
  // },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const filterProducts = (category) =>
  category === 'all' ? products : products.filter((p) => p.category === category);
