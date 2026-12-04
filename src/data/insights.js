import store from '../../data/insights.json';

/* ============================================================
   Insights / blog — public read model.

   Content lives in data/insights.json and is managed through the
   admin area (/admin). This module exposes it to the public site.

   - At build time the JSON is bundled and used to pre-render pages
     (see scripts/prerender.mjs + src/data/seo.js).
   - At runtime the pages hydrate from the live API (see
     src/data/useInsights.js) so edits appear without a rebuild when
     the backend is running, and fall back to this bundled copy when
     it is not.

   Body blocks: p | h2 | ul | callout
   ============================================================ */

export const insights = Array.isArray(store) ? store : [];

/** Categories present in the content, in first-seen order. */
export const insightCategories = [
  ...new Set(insights.map((i) => i.category).filter(Boolean)),
];

export const getInsight = (slug) => insights.find((i) => i.slug === slug);
