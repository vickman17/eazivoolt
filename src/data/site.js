/* ============================================================
   Central site configuration — Eazivoolt (a subsidiary of EaziPlux Africa)
   Single source of truth for brand, contact & navigation.
   Replace placeholder values (marked [PLACEHOLDER]) with real
   business details when available.
   ============================================================ */

/**
 * Build a hosted image URL from a descriptive prompt.
 * Swap this helper for real Eazivoolt photography URLs when available.
 */
export function img(prompt, size = 'landscape_4_3') {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=${size}`;
}

/* ---------- Contact ---------- */
export const contact = {
  phoneDisplay: '+234 903 714 6462',
  phoneRaw: '2349037146462',
  email: 'hello@eazivoolt.com', // [PLACEHOLDER] confirm official email
  address: 'Lagos, Nigeria', // [PLACEHOLDER] add full office address
  hours: 'Mon – Sat, 8:00am – 6:00pm', // [PLACEHOLDER] confirm business hours
};

/* ---------- WhatsApp ---------- */
export const whatsapp = {
  /** Catalogue CTA */
  catalogue: 'https://wa.me/c/2349037146462',
  /** Direct enquiry chat */
  enquiry: (message = "Hello Eazivoolt, I'd like to make an enquiry.") =>
    `https://wa.me/2349037146462?text=${encodeURIComponent(message)}`,
};

/* ---------- Social links (replace with real profiles) ---------- */
export const socials = [
  { label: 'Facebook', href: '#', icon: 'Facebook' },
  { label: 'Instagram', href: '#', icon: 'Instagram' },
  { label: 'LinkedIn', href: '#', icon: 'Linkedin' },
  { label: 'X', href: '#', icon: 'Twitter' },
  { label: 'YouTube', href: '#', icon: 'Youtube' },
];

/* ---------- Navigation ---------- */
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

/* ---------- Service areas (replace with confirmed coverage) ---------- */
export const serviceAreas = [
  'Lagos',
  'Abuja (FCT)',
  'Ogun',
  'Oyo',
  'Rivers',
  'Kano',
  'Enugu',
  'Kaduna',
  'Nationwide delivery',
];

/* ---------- Brand ---------- */
export const brand = {
  name: 'Eazivoolt',
  nameFull: 'Eazivoolt',
  sub: 'SOLAR ENERGY',
  parent: 'EaziPlux Africa',
  parentLine: 'A subsidiary of EaziPlux Africa',
  tagline: 'Powering a better energy experience',
  descriptor: 'Solar Energy Solutions, Distribution & Consultation',
};

/* ---------- Default SEO ---------- */
export const siteMeta = {
  url: 'https://eazivoolt.com', // [PLACEHOLDER] confirm production domain
  title: 'Eazivoolt | Powering a better energy experience',
  description:
    'Eazivoolt — a subsidiary of EaziPlux Africa — delivers premium solar energy solutions across Nigeria: residential and commercial solar, energy consultation, equipment supply, installation and project coordination.',
};
