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
 * useful for pages that are not pre-rendered (e.g. an article published
 * after the last build, or the 404 page).
 */

function upsertMeta(attr, key, value) {
  const existing = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (value == null || value === '') {
    // Remove optional tags (e.g. article:*) that no longer apply to the route.
    if (existing) existing.remove();
    return;
  }
  let el = existing;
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

export default function SEO({
  title,
  description,
  image,
  type,
  noindex,
  jsonLd,
  canonical,
  ogTitle,
  ogDescription,
  keywords,
  publishedTime,
  modifiedTime,
} = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const base = headFor(pathname);
    const fullTitle = title || base.title;
    const desc = description || base.description;
    const canonicalUrl = canonical || base.canonical;
    const shareImage = resolveImage(image || base.image);
    const ogType = type || base.type || 'website';
    const isNoindex = noindex ?? base.noindex;
    const ld = jsonLd || base.jsonLd;
    const socialTitle = ogTitle || base.ogTitle || fullTitle;
    const socialDesc = ogDescription || base.ogDescription || desc;
    const keywordList = keywords || base.keywords || [];
    const published = publishedTime || base.publishedTime;
    const modified = modifiedTime || base.modifiedTime;

    document.title = fullTitle;
    upsertMeta('name', 'description', desc);
    upsertLink('canonical', canonicalUrl);
    upsertMeta('name', 'robots', isNoindex ? 'noindex, follow' : ROBOTS_INDEX);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', brand.name);
    upsertMeta('property', 'og:title', socialTitle);
    upsertMeta('property', 'og:description', socialDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', shareImage);
    upsertMeta('property', 'og:locale', 'en_NG');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', socialTitle);
    upsertMeta('name', 'twitter:description', socialDesc);
    upsertMeta('name', 'twitter:image', shareImage);
    upsertMeta(
      'name',
      'keywords',
      Array.isArray(keywordList) && keywordList.length ? keywordList.join(', ') : ''
    );
    upsertMeta('property', 'article:published_time', published);
    upsertMeta('property', 'article:modified_time', modified);

    // Replace structured data for the current route.
    document.querySelectorAll('script[data-seo-ld]').forEach((node) => node.remove());
    (ld || []).forEach((obj) => {
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-seo-ld', '');
      script.textContent = JSON.stringify(obj);
      document.head.appendChild(script);
    });
  }, [
    pathname,
    title,
    description,
    image,
    type,
    noindex,
    jsonLd,
    canonical,
    ogTitle,
    ogDescription,
    keywords,
    publishedTime,
    modifiedTime,
  ]);

  return null;
}
