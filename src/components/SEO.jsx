import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { headFor, resolveImage, ROBOTS_INDEX } from '../data/seo';
import { brand } from '../data/site';

/**
 * Head manager — keeps <title>, meta, canonical link and JSON-LD
 * structured data in sync with the current route.
 *
 * Metadata comes from the central registry in src/data/seo.js (keyed by
 * pathname). Any prop passed here overrides the registry value, which is
 * useful for pages that are not pre-rendered (e.g. the 404 page).
 */

function upsertMeta(attr, key, value) {
  if (value == null) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    el.setAttribute('data-seo', '');
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    el.setAttribute('data-seo', '');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SEO({ title, description, image, type, noindex, jsonLd } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const base = headFor(pathname);
    const fullTitle = title || base.title;
    const desc = description || base.description;
    const canonical = base.canonical;
    const shareImage = resolveImage(image || base.image);
    const ogType = type || base.type || 'website';
    const isNoindex = noindex ?? base.noindex;
    const ld = jsonLd || base.jsonLd;

    document.title = fullTitle;
    upsertMeta('name', 'description', desc);
    upsertLink('canonical', canonical);
    upsertMeta('name', 'robots', isNoindex ? 'noindex, follow' : ROBOTS_INDEX);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', brand.name);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', shareImage);
    upsertMeta('property', 'og:locale', 'en_NG');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', desc);
    upsertMeta('name', 'twitter:image', shareImage);

    // Replace structured data for the current route.
    document.querySelectorAll('script[data-seo-ld]').forEach((node) => node.remove());
    (ld || []).forEach((obj) => {
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-seo-ld', '');
      script.textContent = JSON.stringify(obj);
      document.head.appendChild(script);
    });
  }, [pathname, title, description, image, type, noindex, jsonLd]);

  return null;
}
