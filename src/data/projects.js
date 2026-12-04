import { productGallery } from './site';

/* ============================================================
   Projects / Portfolio
   Real Eazivoolt project work — installations designed, supplied
   and delivered across Nigeria.

   IMAGES: all card images and videos are real Eazivoolt installations,
   served LOCALLY from public/images/products/. Video files are
   referenced with their extension (e.g. 'clip.mp4') so the card plays
   them; images are referenced by name so any supported image extension
   resolves.
   ============================================================ */

export const projectCategories = [
  { slug: 'all', label: 'All Projects' },
  { slug: 'residential', label: 'Residential' },
  { slug: 'commercial', label: 'Commercial' },
  { slug: 'institutional', label: 'Institutional' },
  { slug: 'streetlighting', label: 'Streetlighting' },
  { slug: 'hybrid', label: 'Hybrid & Backup' },
];

export const projects = [
  {
    id: 'proj-1',
    title: 'Residential Rooftop Solar & Backup',
    category: 'residential',
    location: 'Nigeria',
    scope: 'Rooftop array, hybrid inverter & battery storage',
    summary:
      'A home installation combining a rooftop solar array with a hybrid inverter and battery storage, sized around the household load so essential appliances stay powered through grid outages.',
    gallery: productGallery('vanins.mp4', 'wthdinpro.mp4', 'wthdsetup', 'wthd5kwset', 'roofarray', 'jamesogun.mp4'),
  },
  {
    id: 'proj-2',
    title: 'Commercial Rooftop Solar',
    category: 'commercial',
    location: 'Nigeria',
    scope: 'Rooftop array & hybrid power system',
    summary:
      'A commercial rooftop solar deployment built to cut daytime running costs and keep business operations going without interruption.',
    gallery: productGallery('bensol.mp4', 'benpro.mp4', 'shopins.mp4'),
  },
  {
    id: 'proj-3',
    title: 'Institutional Solar System',
    category: 'institutional',
    location: 'Nigeria',
    scope: 'Rooftop array, battery bank & inverter',
    summary:
      'An institutional installation supplying dependable solar power and battery backup for essential equipment and daily operations.',
    gallery: productGallery('ltvroof.mp4', 'ltvbatvid.mp4', 'ltvpanel', 'industins'),
  },
  {
    id: 'proj-4',
    title: 'Estate Solar Streetlighting',
    category: 'streetlighting',
    location: 'Nigeria',
    scope: 'Integrated & split solar streetlights',
    summary:
      'Solar streetlighting delivered for an estate — autonomous illumination for roads, walkways and common areas with no grid supply or cabling required.',
    gallery: productGallery('lightins2', 'lightins3', 'lighins1', 'inslight1', 'inslight2', 'inslight3', 'eyes20vid.mp4'),
  },
  {
    id: 'proj-5',
    title: 'Hybrid & Battery Backup Installation',
    category: 'hybrid',
    location: 'Nigeria',
    scope: 'Hybrid inverter & lithium battery storage',
    summary:
      'A hybrid and battery-backup installation that keeps power flowing during outages and supplements the grid, with expandable storage for growing demand.',
    gallery: productGallery('james5kw.mp4', 'wthdhom.mp4', 'jjays.mp4', 'jjayset.mp4'),
  },
  {
    id: 'proj-6',
    title: 'Off-Grid Residential Solar',
    category: 'residential',
    location: 'Nigeria',
    scope: 'Off-grid array, storage & inverter',
    summary:
      'An off-grid residential system providing fully independent solar power for a location without dependable grid access.',
    gallery: productGallery('inverterarray', 'vaninst.mp4', 'vanfel'),
  },
];

/* Showcase imagery used in the "project types" band — real Eazivoolt
   installations. */
export const projectShowcase = [
  {
    title: 'Rooftop Solar Arrays',
    text: 'Residential and commercial rooftop systems, designed, supplied and installed to a consistent standard.',
    gallery: productGallery('ltvroof.mp4', 'homarray.mp4', 'carpark.mp4'),
  },
  {
    title: 'Battery & Inverter Rooms',
    text: 'Neat, safe and expandable battery storage and power-conversion installations.',
    gallery: productGallery('vaninst.mp4', 'installation', 'james5kw.mp4'),
  },
  {
    title: 'Solar Streetlighting',
    text: 'Autonomous solar lighting for estates, roads, compounds and community spaces.',
    gallery: productGallery('lighins1', 'lightins3', 'streetlight', 'splitLight'),
  },
]; 

