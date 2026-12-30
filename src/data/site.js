/* ============================================================
   Central site configuration — Eazivoolt (a subsidiary of EaziPlux)
   Single source of truth for brand, contact & navigation.
   Replace placeholder values (marked [PLACEHOLDER]) with real
   business details when available.
   ============================================================ */

/* ---------- Media (CDN) ----------
   Every image/video URL is produced here, so moving media to a CDN is a
   one-line change. Set MEDIA_BASE_URL to your provider base
   (e.g. https://res.cloudinary.com/<cloud_name>) in production; leave it
   empty in development to serve the local public/images/ files. */

// Base is empty in dev (falls back to /images/products/…) and points at the CDN in prod.
const MEDIA_BASE = (import.meta.env.MEDIA_BASE_URL || '').trim().replace(/\/+$/, '');

// Local dev serves media from public/images/products/…; the CDN stores the
// same files under /products/…, so rewrite the folder when building CDN URLs.
const LOCAL_MEDIA_DIR = '/images/products/';
const CDN_MEDIA_DIR = '/products/';

const VIDEO_RE = /\.(mp4|webm|mov|m4v|ogv|ogg)$/i;

// One place that turns a filename into an optimized CDN URL.
export const media = (name, { w, h } = {}) => {
  if (typeof name !== 'string' || !name) return name;
  // Already-absolute URLs (legacy hosted images) pass through untouched.
  if (/^(https?:)?\/\//i.test(name) || name.startsWith('data:')) return name;
  const file = name.startsWith('/') ? name : `${LOCAL_MEDIA_DIR}${name}`;
  if (!MEDIA_BASE) return file; // local dev / fallback
  // Cloudinary transform example — swap this string for ImageKit/Bunny syntax.
  const t = ['f_auto', 'q_auto', w && `w_${w}`, h && `h_${h}`].filter(Boolean).join(',');
  const resource = VIDEO_RE.test(file) ? 'video' : 'image';
  const path = file.startsWith(LOCAL_MEDIA_DIR)
    ? `${CDN_MEDIA_DIR}${file.slice(LOCAL_MEDIA_DIR.length)}`
    : file;
  return `${MEDIA_BASE}/${resource}/upload/${t}${path}`;
};

/** Widths used for responsive <img srcset>. */
export const MEDIA_WIDTHS = [400, 800, 1200];

/** `sizes` hints matching the app's responsive layouts. `sizes` is ignored
 *  by browsers that have no srcset, so it is safe to always set. */
export const MEDIA_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'; // 3-up card grid
export const MEDIA_SIZES_HALF = '(max-width: 900px) 100vw, 50vw'; // 2-up split sections
export const MEDIA_SIZES_FULL = '100vw'; // full-bleed heroes

/**
 * Insert a width transform into a Cloudinary URL. Cloudinary expects the
 * transform before any version segment, so `/image/upload/v123/x.jpg` becomes
 * `/image/upload/w_400/v123/x.jpg` and a plain transform list is extended with
 * the width, e.g. `/image/upload/f_auto,q_auto/x.jpg` → `…/w_400,f_auto,q_auto/…`.
 */
const withWidth = (url, width) =>
  /\/image\/upload\/v\d+\//.test(url)
    ? url.replace('/image/upload/', `/image/upload/w_${width}/`)
    : url.replace('/image/upload/', `/image/upload/w_${width},`);

/**
 * Build a `srcset` string for a resolved media URL. Each width becomes a
 * provider transform; returns undefined in dev (or for videos) so no
 * srcset attribute is emitted.
 */
export const mediaSrcSet = (url, widths = MEDIA_WIDTHS) => {
  if (!MEDIA_BASE || typeof url !== 'string' || !url.includes('/image/upload/')) return undefined;
  return widths.map((sample) => `${withWidth(url, sample)} ${sample}w`).join(', ');
};

/* ---------- Local product images ----------
   Card media resolves through media() so it can be served from the CDN.
   Extensions are tried in order until one loads. A name that already
   includes an extension (e.g. "clip.mp4", "mono.jpg") or an absolute path
   is used as-is, so the same galleries can mix images and video. */

/** Image extensions tried, in order, when resolving a local product image.
 *  `.jpg` first — almost every product photo is a JPG, so the first candidate
 *  usually hits and we avoid a wasted request per card. */
export const PRODUCT_IMAGE_EXTS = ['jpg', 'webp', 'jpeg', 'png'];

/** Video extensions tried, in order, when resolving a local product video. */
export const PRODUCT_VIDEO_EXTS = ['mp4', 'webm', 'mov', 'm4v'];

/** All media extensions tried (images first, then video). */
export const PRODUCT_MEDIA_EXTS = [...PRODUCT_IMAGE_EXTS, ...PRODUCT_VIDEO_EXTS];

/** Ordered candidate URLs for a file in public/images/products/. */
export const productImage = (name) => {
  if (name.startsWith('/') || name.includes('.')) {
    return [media(name.startsWith('/') ? name : `/images/products/${name}`)];
  }
  return PRODUCT_MEDIA_EXTS.map((ext) => media(`/images/products/${name}.${ext}`));
};

/** Real photo used as a last resort if a referenced local image is missing. */
export const PRODUCT_IMAGE_FALLBACK = media('/images/products/mono.jpg');

/**
 * Build a carousel gallery from one or more local image names.
 * Each name becomes a slide; the real fallback photo is the final candidate.
 *   productGallery('mono', 'monoanti')
 */
export const productGallery = (...names) =>
  names.map((name) => [...productImage(name), PRODUCT_IMAGE_FALLBACK]);

/* ---------- Contact ---------- */
export const contact = {
  phoneDisplay: '+234 903 714 6462',
  phoneRaw: '2349037146462',
  email: 'eaziplux@gmail.com',
  address: 'Lakeview Phase 2, Ago Palace Way, Lagos, Lagos State, Nigeria',
  hours: 'Mon – Sat, 8:00am – 6:30pm', // [PLACEHOLDER] confirm business hours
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
  // { label: 'Facebook', href: '#', icon: 'Facebook' },
  // { label: 'Instagram', href: '#', icon: 'Instagram' },
  // { label: 'LinkedIn', href: '#', icon: 'Linkedin' },
  { label: 'X', href: 'https://x.com/eazivoolt', icon: 'Twitter' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@eazivoolt', icon: 'TikTok' },
  // { label: 'YouTube', href: '#', icon: 'Youtube' }, // [PLACEHOLDER] add real channel URL
];

/* ---------- Navigation ---------- */
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Insights', to: '/insights' },
  { label: 'Partnership', to: '/partnership' },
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
  parent: 'EaziPlux',
  parentLine: 'A subsidiary of EaziPlux',
  tagline: 'Powering a better energy experience',
  philosophy: 'Understand Before You Buy',
  descriptor: 'Solar Energy Solutions, Distribution & Consultation',
};

/* ---------- Default SEO ---------- */
export const siteMeta = {
  url: 'https://eazivoolt.vercel.app', // [PLACEHOLDER] switch to the custom domain once it is live
  title: 'Eazivoolt | Powering a better energy experience',
  description:
    'Eazivoolt — a subsidiary of EaziPlux — delivers premium solar energy solutions across Nigeria: residential and commercial solar, energy consultation, equipment supply, installation and project coordination.',
};
