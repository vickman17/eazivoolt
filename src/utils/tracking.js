/* ============================================================
   Tracking context — anonymous identity, session, attribution
   and page metadata shared by the GA4 and Meta Pixel helpers.

   Nothing in this module runs until a helper is called from a browser
   effect, so the Node pre-render (scripts/prerender.mjs) is unaffected.

   PRIVACY: only anonymous, first-party identifiers are generated.
   No names, phone numbers, email addresses or message contents are
   ever read, stored or sent.
   ============================================================ */

import { getSolution } from '../data/solutions';
import { getInsight } from '../data/insights';

const VISITOR_KEY = 'ev_vid'; // persistent (localStorage)
const SESSION_KEY = 'ev_sid'; // per-session (sessionStorage)
const SESSION_TIME_KEY = 'ev_sid_ts';
const ATTR_KEY = 'ev_attr';
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 min rolling inactivity window

const hasWindow = () => typeof window !== 'undefined';

function read(storage, key) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function write(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch {
    /* storage disabled/full — tracking degrades gracefully */
  }
}

function randomId() {
  if (hasWindow() && window.crypto && window.crypto.randomUUID) {
    try {
      return window.crypto.randomUUID();
    } catch {
      /* fall through to the manual generator */
    }
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/** Persistent anonymous visitor id (localStorage, first-party). */
export function getVisitorId() {
  if (!hasWindow()) return undefined;
  let id = read(window.localStorage, VISITOR_KEY);
  if (!id) {
    id = randomId();
    write(window.localStorage, VISITOR_KEY, id);
  }
  return id;
}

/**
 * Anonymous session id (sessionStorage). A new id is created when there is
 * none, or when more than SESSION_TIMEOUT has passed since the last event.
 */
export function getSessionId() {
  if (!hasWindow()) return undefined;
  const now = Date.now();
  const last = Number(read(window.sessionStorage, SESSION_TIME_KEY) || 0);
  let id = read(window.sessionStorage, SESSION_KEY);
  if (!id || !last || now - last > SESSION_TIMEOUT) {
    id = randomId();
    write(window.sessionStorage, SESSION_KEY, id);
  }
  write(window.sessionStorage, SESSION_TIME_KEY, String(now));
  return id;
}

/** Meta browser identifiers (_fbp / _fbc), when the pixel has set them. */
export function getMetaBrowserIds() {
  if (typeof document === 'undefined') return {};
  const readCookie = (name) => {
    try {
      const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
      return match ? decodeURIComponent(match[1]) : undefined;
    } catch {
      return undefined;
    }
  };
  return { fbp: readCookie('_fbp'), fbc: readCookie('_fbc') };
}

function classifySource(utmSource, referrer) {
  if (utmSource) return String(utmSource).toLowerCase();
  if (!referrer) return 'direct';
  let host = '';
  try {
    host = new URL(referrer).hostname.replace(/^www\./, '');
  } catch {
    return 'referral';
  }
  const self = hasWindow() ? window.location.hostname.replace(/^www\./, '') : '';
  if (host === self) return 'internal';
  if (/facebook|fb\.com|fb\.me/.test(host)) return 'facebook';
  if (/instagram/.test(host)) return 'instagram';
  if (/tiktok/.test(host)) return 'tiktok';
  if (/google/.test(host)) return 'google';
  if (/bing|yahoo|duckduckgo|ecosia/.test(host)) return 'search';
  if (/whatsapp|wa\.me/.test(host)) return 'whatsapp';
  return host || 'referral';
}

/**
 * Campaign / traffic attribution, captured once per session (first-touch).
 * UTM parameters and fbclid are stored the first time they appear so the
 * original source is still known after in-app navigation.
 */
export function getAttribution() {
  if (!hasWindow()) return {};
  let stored = {};
  try {
    stored = JSON.parse(read(window.sessionStorage, ATTR_KEY) || '{}') || {};
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const pick = (key) => params.get(key) || undefined;
  const incoming = {
    utm_source: pick('utm_source'),
    utm_medium: pick('utm_medium'),
    utm_campaign: pick('utm_campaign'),
    utm_term: pick('utm_term'),
    utm_content: pick('utm_content'),
    fbclid: pick('fbclid'),
  };
  const hasIncoming = Object.values(incoming).some(Boolean);
  const merged = hasIncoming ? { ...stored, ...incoming } : { ...stored };

  if (!merged.landing_page) merged.landing_page = window.location.pathname;
  if (!merged.referrer && document.referrer) merged.referrer = document.referrer;
  merged.traffic_source = merged.traffic_source || classifySource(merged.utm_source, merged.referrer);

  write(window.sessionStorage, ATTR_KEY, JSON.stringify(merged));
  return merged;
}

/** Unique id used for event de-duplication (Meta eventID / GA4 event_id). */
export const newEventId = () => randomId();

/** Drop keys whose value is empty so only meaningful params are sent. */
export const dropEmpty = (obj) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined && value !== null && value !== '')
  );

/* ---------- Page metadata ---------- */

const STATIC_PAGES = {
  '/': 'Home',
  '/about': 'About',
  '/solutions': 'Solutions',
  '/products': 'Products',
  '/projects': 'Projects',
  '/insights': 'Insights',
  '/partnership': 'Partnership',
  '/contact': 'Contact',
};

/** Human page name, content type and (when applicable) content name/category. */
export function describeRoute(pathname = '/') {
  if (pathname.startsWith('/solutions/')) {
    const solution = getSolution(pathname.split('/')[2]);
    return {
      page_name: solution ? solution.title : 'Solution',
      content_type: 'solution',
      content_name: solution ? solution.title : undefined,
      content_category: 'Solution',
    };
  }
  if (pathname.startsWith('/insights/')) {
    const article = getInsight(pathname.split('/')[2]);
    return {
      page_name: article ? article.title : 'Insight',
      content_type: 'blog',
      content_name: article ? article.title : undefined,
      content_category: article ? article.category : undefined,
      content_id: article ? article.slug : undefined,
    };
  }
  if (STATIC_PAGES[pathname]) {
    return {
      page_name: STATIC_PAGES[pathname],
      content_type: pathname === '/insights' ? 'blog_listing' : 'page',
    };
  }
  if (pathname.startsWith('/admin')) return { page_name: 'Admin', content_type: 'admin' };
  return { page_name: 'Page not found', content_type: 'page' };
}

/**
 * The full parameter set attached to every tracked event:
 * page identity, anonymous visitor/session ids and campaign attribution.
 */
export function buildPageContext(pathname) {
  if (!hasWindow()) return {};
  const path = pathname || window.location.pathname;
  const route = describeRoute(path);
  const attribution = getAttribution();
  const title = typeof document !== 'undefined' ? document.title : undefined;

  return dropEmpty({
    page_name: route.page_name,
    page_title: title,
    page_url: window.location.origin + path,
    page_path: path,
    content_type: route.content_type,
    content_name: route.content_name,
    content_category: route.content_category,
    content_id: route.content_id,
    visitor_id: getVisitorId(),
    session_id: getSessionId(),
    traffic_source: attribution.traffic_source,
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
  });
}
