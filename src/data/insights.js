import { useEffect, useSyncExternalStore } from 'react';
import { fetchInsights } from './insightsApi';

/* ============================================================
   Insights / blog — public read model.

   MongoDB (served by EazivooltServer) is the single source of truth for
   articles; their images are stored on Cloudinary. There is NO bundled JSON:
   article content only ever comes from the CMS API.

   - `useInsights()` — the live list. On mount the app fetches the published
     articles from the CMS API (and again whenever the list is invalidated).

   - `hydrateInsights(list)` — used by the build (scripts/prerender.mjs) and by
     the client bootstrap (src/main.jsx) to seed the store with the articles
     produced by the API, so the static HTML, the sitemap and the SEO head are
     generated from the database, and hydration matches what was rendered.

   Body blocks: p | h2 | ul | callout | youtube
   ============================================================ */

/** Published-only guard. Articles without a status predate the CMS and are
 *  treated as published so existing content keeps working. */
export const isPublished = (article) =>
  !!article && (!article.status || article.status === 'published');

const toPublished = (list) => (Array.isArray(list) ? list : []).filter(isPublished);

/** Build-time / SSR snapshot. Empty until hydrateInsights() seeds it. */
let SSR_SNAPSHOT = { list: [], status: 'idle' };

let state = SSR_SNAPSHOT;
let inflight = null;
const listeners = new Set();

const emit = () => listeners.forEach((listener) => listener());

export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const getSnapshot = () => state;
export const getServerSnapshot = () => SSR_SNAPSHOT;

/**
 * Seed the store from an already-fetched article list (the API response, or the
 * build-time snapshot embedded in the HTML). Keeps the first render identical
 * between server and client so hydration never mismatches.
 */
export function hydrateInsights(list) {
  SSR_SNAPSHOT = { list: toPublished(list), status: 'idle' };
  state = SSR_SNAPSHOT;
  emit();
}

/**
 * Load the live published articles from the CMS once. A failure is non-fatal:
 * whatever is currently in the store stays in place and status becomes "error".
 */
export function ensureInsightsLoaded() {
  if (inflight || state.status === 'ready') return inflight;

  state = { ...state, status: 'loading' };
  emit();

  inflight = fetchInsights()
    .then((list) => {
      state = { list: toPublished(list), status: 'ready' };
      emit();
    })
    .catch(() => {
      state = { ...state, status: 'error' };
      emit();
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

/** Live single-article lookup. */
export const getInsight = (slug) => state.list.find((i) => i.slug === slug);

/** Live published list + load status. Fetches once on first mount. */
export function useInsights() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => {
    ensureInsightsLoaded();
  }, []);
  return snapshot;
}
