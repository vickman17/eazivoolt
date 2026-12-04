import store from '../../data/insights.json';

/* ============================================================
   Insights / blog — public read model.

   Content lives in data/insights.json and is bundled at build time.
   This module exposes it to the public site.

   - At build time the JSON is bundled and used to pre-render pages
     (see scripts/prerender.mjs + src/data/seo.js).
   - At runtime the pages render directly from this bundled copy.

   Body blocks: p | h2 | ul | callout
   ============================================================ */

export const insights = Array.isArray(store) ? store : [];

/** Categories present in the content, in first-seen order. */
export const insightCategories = [
  ...new Set(insights.map((i) => i.category).filter(Boolean)),
];

export const getInsight = (slug) => insights.find((i) => i.slug === slug);
