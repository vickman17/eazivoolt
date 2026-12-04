/* ============================================================
   Central SEO layer — single source of truth for page metadata,
   structured data (JSON-LD) and the pre-render route list.

   Used by:
   - src/components/SEO.jsx   (client-side head management)
   - scripts/prerender.mjs    (static HTML head injection + sitemap)
   Keep everything here pure (no DOM / no browser APIs) so it can
   run in Node during the static-site build.
   ============================================================ */

import { siteMeta, brand, contact, serviceAreas, media } from './site';
import { solutions } from './solutions';
import { products } from './products';
import { projects } from './projects';
import { insights } from './insights';

/** Canonical site origin (no trailing slash). */
export const SITE_URL = siteMeta.url.replace(/\/+$/, '');

/** Absolute URL for a site-relative path. */
export const abs = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/** Default social/share image — a real Eazivoolt rooftop solar installation. */
export const DEFAULT_OG_IMAGE = media('/images/products/roofarray.jpg');

/** Social/share image: keep absolute external URLs, resolve local ones. */
export const resolveImage = (image) => {
  const value = image || DEFAULT_OG_IMAGE;
  return /^https?:\/\//i.test(value) ? value : abs(value);
};

const strip = (node) => {
  // eslint-disable-next-line no-unused-vars
  const { '@context': _ctx, ...rest } = node;
  return rest;
};

const brandSuffix = (prefix) => `${prefix} | ${brand.name}`;

/* ---------- Structured data builders ---------- */

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: brand.name,
  alternateName: brand.parent,
  url: SITE_URL,
  description: siteMeta.description,
  email: contact.email,
  telephone: `+${contact.phoneRaw}`,
  image: [abs('/eazivoolt.png'), resolveImage(DEFAULT_OG_IMAGE)],
  logo: abs('/logo.svg'),
  slogan: brand.tagline,
  knowsAbout: [
    'Solar energy',
    'Solar panel installation',
    'Solar system sizing',
    'Hybrid inverters',
    'Lithium (LiFePO4) batteries',
    'Solar streetlighting',
    'Energy consultation',
    'Solar equipment supply and distribution',
  ],
  parentOrganization: { '@type': 'Organization', name: brand.parent },
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
  areaServed: serviceAreas.map((name) => ({ '@type': 'AdministrativeArea', name })),
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: `+${contact.phoneRaw}`,
      email: contact.email,
      areaServed: 'NG',
      availableLanguage: ['en'],
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Solar solutions, products and services',
    itemListElement: [
      ...solutions.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.summary,
          url: abs(`/solutions/${s.slug}`),
        },
      })),
      ...products.map((p) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: p.name,
          category: p.categoryLabel,
          url: abs('/products'),
        },
      })),
    ],
  },
  makesOffer: solutions.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.title },
    areaServed: serviceAreas.map((name) => ({ '@type': 'AdministrativeArea', name })),
  })),
});

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: brand.name,
  description: siteMeta.description,
  inLanguage: 'en-NG',
  publisher: { '@id': `${SITE_URL}/#organization` },
});

export const breadcrumbLd = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

export const serviceLd = (solution) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: solution.title,
  serviceType: solution.title,
  description: solution.summary,
  url: abs(`/solutions/${solution.slug}`),
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: serviceAreas.map((name) => ({ '@type': 'AdministrativeArea', name })),
});

export const productLd = (product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.summary,
  category: product.categoryLabel,
  url: abs('/products'),
  image: resolveImage(product.gallery?.[0]?.[0]),
  brand: { '@type': 'Brand', name: brand.name },
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceCurrency: 'NGN',
    url: abs('/contact'),
    seller: { '@id': `${SITE_URL}/#organization` },
    areaServed: serviceAreas.map((name) => ({ '@type': 'AdministrativeArea', name })),
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'NGN',
      valueAddedTaxIncluded: true,
    },
  },
});

export const projectLd = (project) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: project.title,
  description: project.summary,
  about: project.scope,
  image: resolveImage(project.gallery?.[0]?.[0]),
  url: abs('/projects'),
  locationCreated: { '@type': 'Place', name: project.location },
  creator: { '@id': `${SITE_URL}/#organization` },
});

export const itemListLd = (nodes, name) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  ...(name ? { name } : {}),
  itemListElement: nodes.map((node, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: strip(node),
  })),
});

export const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const articleLd = (insight) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: insight.title,
  description: insight.excerpt,
  image: resolveImage(insight.image),
  articleSection: insight.category,
  inLanguage: 'en-NG',
  author: { '@type': 'Organization', name: brand.name },
  publisher: { '@id': `${SITE_URL}/#organization` },
  mainEntityOfPage: abs(`/insights/${insight.slug}`),
});

/* ---------- Frequently asked questions ---------- */
/* Plain-language answers to the questions people actually search.
   No prices, metrics or claims that cannot be verified are stated. */

export const faqs = {
  home: [
    {
      q: 'What does Eazivoolt do?',
      a: 'Eazivoolt is a Nigerian solar energy brand — a subsidiary of EaziPlux Africa. We provide solar consultation and system sizing, equipment supply and distribution, installation and project coordination, solar streetlighting and after-sales technical support for homes, businesses and communities.',
    },
    {
      q: 'Do you sell solar equipment in bulk and supply installers?',
      a: 'Yes. Alongside complete systems we supply solar panels, hybrid inverters, lithium batteries, streetlights and accessories to households, businesses, installers and resellers — with nationwide delivery. Get in touch for distribution and bulk enquiries.',
    },
    {
      q: 'Which parts of Nigeria do you cover?',
      a: 'We serve customers across Nigeria, including Lagos, Abuja (FCT), Ogun, Oyo, Rivers, Kano, Enugu and Kaduna, with nationwide supply and delivery. Contact us to confirm availability for your specific location.',
    },
    {
      q: 'Can I get advice before I buy anything?',
      a: 'Absolutely. Our consultation and sizing service starts with your appliances, usage hours and backup expectations. We recommend the right capacity and components for your needs rather than a one-size-fits-all kit.',
    },
  ],
  solutions: [
    {
      q: 'How much does a solar system cost in Nigeria?',
      a: 'Cost depends almost entirely on how much energy you need and how long your backup should last. Two homes with different appliances and expectations need very different systems. That is why we size the system around your demand first, then quote accurately — talk to us and we will prepare a transparent specification and quotation.',
    },
    {
      q: 'How do you calculate the right system size?',
      a: 'We start with a load assessment: every appliance, its wattage and its daily hours, giving your total energy need in watt-hours. We then plan battery autonomy, match the inverter to your loads and size the solar array to recharge the battery while powering daytime demand.',
    },
    {
      q: 'Do you handle installation and project coordination?',
      a: 'Yes. We coordinate installations end to end — site readiness, mounting, wiring, safety compliance, commissioning and handover — so you deal with one accountable team from plan to delivered power.',
    },
    {
      q: 'Do you offer support after installation?',
      a: 'Yes. Our after-sales service includes usage guidance, remote troubleshooting, maintenance planning, warranty and replacement support, and upgrade advice as your needs change.',
    },
    {
      q: 'Do you provide solar streetlighting for estates and roads?',
      a: 'Yes. We specify and coordinate solar streetlighting for estates, access roads, compounds and community projects — including integrated and split-type systems with the right pole, panel and battery combination.',
    },
  ],
  contact: [
    {
      q: 'How quickly will you respond to my enquiry?',
      a: 'We respond during business hours (Mon – Sat). WhatsApp is the fastest way to reach us, and you can also call or email — or send the form and we will get back to you.',
    },
    {
      q: 'Can I request a consultation remotely?',
      a: 'Yes. Share your appliances, usage and goals on WhatsApp or through the enquiry form and we can begin an assessment remotely, then confirm any site details needed for a precise specification.',
    },
    {
      q: 'Do you deliver outside your listed service areas?',
      a: 'We supply and deliver nationwide across Nigeria, including Lagos, Abuja (FCT), Ogun, Oyo, Rivers, Kano, Enugu and Kaduna. Contact us and we will confirm delivery to your location.',
    },
    {
      q: 'How do I get a product quotation?',
      a: 'Send your list or describe your project on WhatsApp, and our team will respond with matched components and a clear quotation. Exact specifications and pricing are provided on request.',
    },
  ],
  partnership: [
    {
      q: 'Who can partner with Eazivoolt?',
      a: 'Installers, electrical and solar contractors, equipment resellers, estates and facilities teams, developers, procurement partners and community energy initiatives. If you need reliable solar products and technical collaboration, we would like to hear from you.',
    },
    {
      q: 'What does a partnership involve?',
      a: 'Depending on your focus, a partnership can cover product supply and distribution, system design and sizing collaboration, installation and project coordination support, and technical guidance from our team. We shape the arrangement around your business.',
    },
    {
      q: 'Do you support resellers and installers with supply?',
      a: 'Yes. We supply genuine, correctly specified solar components — panels, hybrid inverters, lithium batteries, streetlights and accessories — to resellers and installers, with nationwide delivery.',
    },
    {
      q: 'How do I start a partnership conversation?',
      a: 'Reach us on WhatsApp or through the contact form and tell us about your business and what you need. We will discuss how we can work together.',
    },
  ],
};

/* ---------- Page metadata registry ---------- */

function buildPageMeta() {
  const map = {};

  map['/'] = {
    title: siteMeta.title,
    description:
      'Eazivoolt is a Nigerian solar energy company — a subsidiary of EaziPlux Africa — delivering solar solutions, equipment supply, consultation, sizing, installation and after-sales support nationwide.',
    image: resolveImage(DEFAULT_OG_IMAGE),
    type: 'website',
    jsonLd: [organizationLd(), websiteLd(), faqLd(faqs.home)],
  };

  map['/about'] = {
    title: brandSuffix('About Eazivoolt — Solar Energy Company in Nigeria'),
    description:
      'Learn about Eazivoolt, a subsidiary of EaziPlux Africa: a Nigerian solar energy brand built on honest consultation, correctly sized systems, genuine components, dependable installation and long-term support.',
    jsonLd: [organizationLd(), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
  };

  map['/solutions'] = {
    title: brandSuffix('Solar Solutions & Services in Nigeria'),
    description:
      'Explore Eazivoolt solar solutions and services in Nigeria: residential and commercial solar, energy consultation and system sizing, equipment supply, installation and project coordination, after-sales technical support and solar streetlighting.',
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Solutions', path: '/solutions' }]),
      itemListLd(solutions.map(serviceLd), 'Eazivoolt solar solutions and services'),
      faqLd(faqs.solutions),
    ],
  };

  solutions.forEach((s) => {
    map[`/solutions/${s.slug}`] = {
      title: brandSuffix(`${s.title} in Nigeria`),
      description: `${s.summary} Eazivoolt serves homes, businesses and projects across Nigeria. Request a consultation or quote.`,
      image: s.image,
      jsonLd: [
        serviceLd(s),
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
          { name: s.title, path: `/solutions/${s.slug}` },
        ]),
      ],
    };
  });

  map['/products'] = {
    title: brandSuffix('Solar Products & Equipment Supply in Nigeria'),
    description:
      'Browse solar products supplied by Eazivoolt — monocrystalline solar panels, hybrid inverters, lithium (LiFePO4) batteries, solar streetlights and accessories. Genuine, warranty-backed components. Specifications and pricing on request.',
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }]),
      itemListLd(products.map(productLd), 'Eazivoolt solar products'),
    ],
  };

  map['/projects'] = {
    title: brandSuffix('Solar Projects & Installation Coordination'),
    description:
      'See the solar projects Eazivoolt designs, supplies and coordinates across Nigeria — residential, commercial, institutional, streetlighting and hybrid backup systems — managed end to end.',
    image: resolveImage(projects[0]?.gallery?.[0]?.[0]),
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }]),
      itemListLd(projects.map(projectLd), 'Eazivoolt solar projects'),
    ],
  };

  map['/insights'] = {
    title: brandSuffix('Solar Insights, Guides & Learning'),
    description:
      'Learn about solar with Eazivoolt insights: system sizing, batteries, inverters, solar panels, energy efficiency and buying solar in Nigeria — clear, practical guides written for Nigerian homes and businesses.',
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }]),
      itemListLd(insights.map(articleLd), 'Eazivoolt solar insights and guides'),
    ],
  };

  insights.forEach((a) => {
    map[`/insights/${a.slug}`] = {
      title: brandSuffix(a.title),
      description: a.excerpt,
      image: a.image,
      type: 'article',
      jsonLd: [
        articleLd(a),
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: a.title, path: `/insights/${a.slug}` },
        ]),
      ],
    };
  });

  map['/partnership'] = {
    title: brandSuffix('Solar Partnership, Distribution & Reseller Programme'),
    description:
      'Partner with Eazivoolt — solar distribution, reseller and installer partnerships across Nigeria. Reliable supply of solar panels, inverters and batteries, plus design, installation and technical collaboration.',
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Partnership', path: '/partnership' }]),
      faqLd(faqs.partnership),
    ],
  };

  map['/contact'] = {
    title: brandSuffix('Contact Eazivoolt — Solar Consultation & Support'),
    description:
      'Contact Eazivoolt on WhatsApp, phone or email for solar consultation, sizing, quotations, supply and technical support. Serving Lagos, Abuja and nationwide across Nigeria.',
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
      faqLd(faqs.contact),
    ],
  };

  return map;
}

export const pageMeta = buildPageMeta();

/** Ordered list of paths to pre-render to static HTML. */
export const PRERENDER_ROUTES = [
  '/',
  '/about',
  '/solutions',
  ...solutions.map((s) => `/solutions/${s.slug}`),
  '/products',
  '/projects',
  '/insights',
  ...insights.map((a) => `/insights/${a.slug}`),
  '/partnership',
  '/contact',
];

/** Resolve the SEO head data for a given path. */
export function headFor(path) {
  const meta = pageMeta[path];
  if (!meta) {
    return {
      title: `${brand.name} | Page not found`,
      description: 'The page you are looking for could not be found.',
      canonical: abs(path || '/'),
      image: resolveImage(DEFAULT_OG_IMAGE),
      type: 'website',
      noindex: true,
      jsonLd: [],
    };
  }
  return {
    title: meta.title,
    description: meta.description,
    canonical: abs(path),
    image: resolveImage(meta.image),
    type: meta.type || 'website',
    noindex: !!meta.noindex,
    jsonLd: meta.jsonLd || [],
  };
}

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const ROBOTS_INDEX =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

/** Build the full <head> SEO markup for a page (used at pre-render time). */
export function headTagsHtml(meta) {
  const robots = meta.noindex ? 'noindex, follow' : ROBOTS_INDEX;
  const ld = (meta.jsonLd || [])
    .map(
      (obj) =>
        `<script type="application/ld+json" data-seo-ld>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`
    )
    .join('\n    ');

  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${esc(meta.canonical)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta property="og:type" content="${esc(meta.type)}" />`,
    `<meta property="og:site_name" content="${esc(brand.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(meta.canonical)}" />`,
    `<meta property="og:image" content="${esc(meta.image)}" />`,
    `<meta property="og:locale" content="en_NG" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(meta.image)}" />`,
  ].join('\n    ') + (ld ? `\n    ${ld}` : '');
}

export { ROBOTS_INDEX };
