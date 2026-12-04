import { productGallery } from './site';

/* ============================================================
   Products
   NOTE: No prices or technical specifications are invented here.
   Specification values are intentionally marked "On request" and
   should be replaced with real datasheet figures.

   IMAGES
   ------
   All card images are LOCAL, served from public/images/products/.
   Each `gallery` is a list of slides; each slide is a list of candidate
   files tried in order across supported extensions (webp → jpg → jpeg → png).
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

const ON_REQUEST = 'On request';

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
    specs: [
      { label: 'Wattage class', value: ON_REQUEST },
      { label: 'Cell type', value: 'Monocrystalline' },
      { label: 'Efficiency', value: ON_REQUEST },
      { label: 'Warranty', value: ON_REQUEST },
    ],
    gallery: productGallery('mono', 'monoanti', 'monohorizon', 'roofarray'),
  },
  {
    slug: 'hybrid-inverters',
    name: 'Hybrid Inverters',
    category: 'hybrid-inverters',
    categoryLabel: 'Hybrid Inverters',
    badge: 'Best Seller',
    summary:
      'Hybrid inverters that combine solar input, battery storage and grid supply to keep power available and switch sources intelligently.',
    features: [
      'Solar + battery + grid integration',
      'Pure sine wave output',
      'Expandable for future battery additions',
      'App and monitoring compatible (model dependent)',
    ],
    specs: [
      { label: 'Capacity range', value: ON_REQUEST },
      { label: 'Output waveform', value: 'Pure sine wave' },
      { label: 'Battery compatibility', value: ON_REQUEST },
      { label: 'Monitoring', value: 'Model dependent' },
    ],
    gallery: productGallery('wthdhybrid', 'vanyohybrid', 'kva2,5', 'kva2,5des'),
  },
  {
    slug: 'offGrid',
    name: 'Off-Grid Inverters',
    category: 'inverters',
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
      { label: 'Capacity range', value: ON_REQUEST },
      { label: 'Output waveform', value: 'Pure sine wave' },
      { label: 'Charge controller', value: 'Model dependent' },
      { label: 'Warranty', value: ON_REQUEST },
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
      'Lithium iron phosphate (LiFePO4) battery storage — deep-cycle, safe and durable — the recommended storage for modern solar systems.',
    features: [
      'Deep-cycle LiFePO4 chemistry',
      'Long service life and stable performance',
      'Rack, wall and modular formats',
      'Integrates with hybrid inverters',
    ],
    specs: [
      { label: 'Capacity', value: ON_REQUEST },
      { label: 'Chemistry', value: 'LiFePO4' },
      { label: 'Cycle life', value: ON_REQUEST },
      { label: 'Warranty', value: ON_REQUEST },
    ],
    gallery: productGallery('kw8', 'kw15', 'KW2,5', 'KW5', 'V12,100AH', 'vandry'),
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
    specs: [
      { label: 'Lumen output', value: ON_REQUEST },
      { label: 'Battery capacity', value: ON_REQUEST },
      { label: 'Pole height', value: ON_REQUEST },
      { label: 'Warranty', value: ON_REQUEST },
    ],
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
    specs: [
      { label: 'Lumen output', value: ON_REQUEST },
      { label: 'Panel wattage', value: ON_REQUEST },
      { label: 'Battery capacity', value: ON_REQUEST },
      { label: 'Warranty', value: ON_REQUEST },
    ],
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
