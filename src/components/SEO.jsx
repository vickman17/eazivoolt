import { useEffect } from 'react';
import { siteMeta } from '../data/site';

const DEFAULT_TITLE = siteMeta.title;
const DEFAULT_DESC = siteMeta.description;

function setMeta(attr, key, value) {
  if (!value) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/**
 * Lightweight SEO head manager — sets document title and core meta tags
 * on mount/update without extra dependencies.
 *
 * @param {string} title  Page title (brand suffix added automatically)
 * @param {string} description  Meta description
 * @param {string} image  Optional social share image URL
 */
export default function SEO({ title, description, image }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | Eazivoolt` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESC;
    document.title = fullTitle;

    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    if (image) {
      setMeta('property', 'og:image', image);
      setMeta('name', 'twitter:image', image);
    }
  }, [title, description, image]);

  return null;
}
