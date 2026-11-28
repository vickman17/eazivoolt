import { img } from './site';

/* ============================================================
   Products
   NOTE: No prices or technical specifications are invented here.
   Specification values are intentionally marked "On request" and
   should be replaced with real datasheet figures.

   IMAGES
   ------
   Each product's `images` is a list of candidate LOCAL files served
   from the site root, tried in order until one loads:
       public/images/products/<slug>.webp
       public/images/products/<slug>.jpg
       public/images/products/<slug>.jpeg
       public/images/products/<slug>.png
   Drop your photo into that folder using the product slug as the
   filename — any of the extensions above works, no code change needed.
   `fallbackImage` — the generated placeholder — is used only while no
   local file is found. To change which extensions are tried, pass your
   own list: localImage('hybrid-inverters', ['avif', 'webp', 'jpg']).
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

/** Extensions tried, in order, when resolving a local product image. */
const IMAGE_EXTS = ['webp', 'jpg', 'jpeg', 'png'];

/** Candidate local paths for a product image — one per supported extension. */
const localImage = (slug, exts = IMAGE_EXTS) =>
  exts.map((ext) => `/images/products/${slug}.${ext}`);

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
    images: localImage('monocrystalline-solar-panels'),
    fallbackImage: img(
      'Close-up of premium monocrystalline solar panel surface with reflection of sky, clean macro product photography',
      'landscape_4_3'
    ),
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
    images: localImage('hybrid-inverters'),
    fallbackImage: img(
      'Modern hybrid solar inverter mounted on a clean wall with cables, sleek industrial product photography, soft light',
      'landscape_4_3'
    ),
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
    images: localImage('offGrid'),
    fallbackImage: img(
      'Off-grid solar power system in a rural Nigerian home, wall-mounted inverter and battery, warm natural lighting, documentary',
      'landscape_4_3'
    ),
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
    images: localImage('lifepo4'),
    fallbackImage: img(
      'Stack of modern lithium LiFePO4 solar batteries in a rack, clean technical product photography, soft studio light',
      'landscape_4_3'
    ),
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
    images: localImage('streetlight'),
    fallbackImage: img(
      'Integrated all-in-one solar streetlight on a pole at dusk, modern estate road, premium outdoor product photography',
      'landscape_4_3'
    ),
  },
  {
    slug: 'split-type-solar-streetlights',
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
    images: localImage('split-type-solar-streetlights'),
    fallbackImage: img(
      'Split-type solar streetlight with separate panel on a tall pole lighting a road at night in Africa, cinematic',
      'landscape_4_3'
    ),
  },
  {
    slug: 'pvcable',
    name: 'PVC Cables',
    category: 'pvcable',
    categoryLabel: 'Accessories',
    summary:
      'Roof and ground mounting structures, cables, connectors and protection components to complete a safe, tidy installation.',
    features: [
      'Aluminium and galvanised mounting options',
      'Roof and ground-mount configurations',
      'DC cabling, connectors and trunking',
      'Protection and isolation components',
    ],
    specs: [
      { label: 'Mount type', value: 'Roof / Ground' },
      { label: 'Material', value: ON_REQUEST },
      { label: 'Cable rating', value: ON_REQUEST },
      { label: 'Availability', value: 'Sold with systems / bulk' },
    ],
    images: localImage('pvcable'),
    fallbackImage: img(
      'Solar panel mounting rails, brackets and tidy DC cabling on a rooftop, organised workmanship, professional detail shot',
      'landscape_4_3'
    ),
  },
  {
    slug: 'mppt',
    name: 'Charge Controllers & Monitoring',
    category: 'pvcable',
    categoryLabel: 'Accessories',
    summary:
      'MPPT charge controllers and monitoring accessories that protect your batteries and help you track system performance.',
    features: [
      'MPPT charge controllers available',
      'Battery protection and regulation',
      'System monitoring accessories',
      'Compatible components supplied together',
    ],
    specs: [
      { label: 'Controller type', value: 'MPPT' },
      { label: 'Current rating', value: ON_REQUEST },
      { label: 'Monitoring', value: 'App / Display options' },
      { label: 'Compatibility', value: ON_REQUEST },
    ],
    images: localImage('mppt'),
    fallbackImage: img(
      'MPPT solar charge controller and monitoring display mounted on a wall, clean technical product photography, soft light',
      'landscape_4_3'
    ),
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const filterProducts = (category) =>
  category === 'all' ? products : products.filter((p) => p.category === category);
