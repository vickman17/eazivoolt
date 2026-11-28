import { img } from './site';

/* ============================================================
   Projects / Portfolio
   IMPORTANT: No completed projects, clients, capacities, dates or
   testimonials are fabricated. Every entry below is a clearly
   marked PLACEHOLDER awaiting real Eazivoolt project content.
   Replace the fields and set `placeholder: false` once real
   project details and photos are available.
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
    id: 'ph-1',
    title: 'Residential Solar Project',
    category: 'residential',
    location: '[Location to be confirmed]',
    scope: '[System scope to be confirmed]',
    year: '[Year]',
    summary:
      'Placeholder for a completed residential installation. Real project photos, system details and outcome will appear here.',
    placeholder: true,
    image: null,
  },
  {
    id: 'ph-2',
    title: 'Commercial Rooftop Solar',
    category: 'commercial',
    location: '[Location to be confirmed]',
    scope: '[System scope to be confirmed]',
    year: '[Year]',
    summary:
      'Placeholder for a commercial rooftop deployment. Real project photos and specification will replace this card.',
    placeholder: true,
    image: null,
  },
  {
    id: 'ph-3',
    title: 'Institutional Solar System',
    category: 'institutional',
    location: '[Location to be confirmed]',
    scope: '[System scope to be confirmed]',
    year: '[Year]',
    summary:
      'Placeholder for a school, clinic or institutional solar project awaiting verified content.',
    placeholder: true,
    image: null,
  },
  {
    id: 'ph-4',
    title: 'Estate Solar Streetlighting',
    category: 'streetlighting',
    location: '[Location to be confirmed]',
    scope: '[Lighting scope to be confirmed]',
    year: '[Year]',
    summary:
      'Placeholder for a solar streetlighting deployment across an estate or access road.',
    placeholder: true,
    image: null,
  },
  {
    id: 'ph-5',
    title: 'Hybrid & Backup Installation',
    category: 'hybrid',
    location: '[Location to be confirmed]',
    scope: '[System scope to be confirmed]',
    year: '[Year]',
    summary:
      'Placeholder for a hybrid and battery-backup installation. Awaiting real project documentation.',
    placeholder: true,
    image: null,
  },
  {
    id: 'ph-6',
    title: 'Residential Off-Grid Installation',
    category: 'residential',
    location: '[Location to be confirmed]',
    scope: '[System scope to be confirmed]',
    year: '[Year]',
    summary:
      'Placeholder for an off-grid residential system serving a location without dependable grid access.',
    placeholder: true,
    image: null,
  },
];

/* Showcase imagery used in the "project types" educational band.
   These illustrate the kinds of work we do — they are not presented
   as completed client projects. */
export const projectShowcase = [
  {
    title: 'Rooftop Solar Arrays',
    text: 'Residential and commercial rooftop systems, sized and installed to a consistent standard.',
    image: img(
      'Rooftop solar array of modern panels on a commercial building in Nigeria, aerial view, bright daylight, professional',
      'landscape_4_3'
    ),
  },
  {
    title: 'Battery & Inverter Rooms',
    text: 'Neat, safe and expandable storage and power-conversion installations.',
    image: img(
      'Organised solar inverter and lithium battery room installation with clear labelling, professional technical photography',
      'landscape_4_3'
    ),
  },
  {
    title: 'Solar Streetlighting',
    text: 'Autonomous lighting for estates, roads, compounds and community spaces.',
    image: img(
      'Solar streetlights illuminating a paved road in a Nigerian estate at dusk, warm glow, premium photography',
      'landscape_4_3'
    ),
  },
];
