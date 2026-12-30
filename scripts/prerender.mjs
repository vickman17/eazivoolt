import { createServer } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Static-site generation step.
 *
 * Runs AFTER `vite build` (client bundle in dist/). Content comes straight from
 * the CMS (MongoDB, served by EazivooltServer) — there is no committed JSON.
 * For every route it:
 *   1. server-renders the React app to real HTML,
 *   2. writes the correct <head> (title/meta/canonical/OG/JSON-LD) via the
 *      central registry in src/data/seo.js,
 *   3. emits dist/<route>/index.html so crawlers get fully-populated HTML.
 * Finally it regenerates dist/sitemap.xml from the same route list.
 *
 * The published articles are fetched from the public API before rendering and
 * embedded into each page as the #__INSIGHTS_DATA__ snapshot, which the client
 * reads on load so hydration matches the pre-rendered HTML.
 *
 * Configure the backend origin with CONTENT_API_BASE (default http://localhost:4000).
 */

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const distDir = resolve(root, 'dist');

const SEO_START = '<!--seo-start-->';
const SEO_END = '<!--seo-end-->';

const API_BASE = (
  process.env.CONTENT_API_BASE ||
  process.env.VITE_CONTENT_API_BASE ||
  'http://localhost:4000'
).replace(/\/+$/, '');

/** Fetch the published articles that drive the article routes, head and sitemap. */
async function fetchPublished() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(`${API_BASE}/api/insights`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } finally {
    clearTimeout(timer);
  }
}

/** Drop Mongo internals so the embedded snapshot stays lean. */
const strip = (article) => {
  const { _id, __v, ...rest } = article;
  return rest;
};

async function main() {
  const vite = await createServer({
    root,
    logLevel: 'warn',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
    const seo = await vite.ssrLoadModule('/src/data/seo.js');
    const { hydrateInsights } = await vite.ssrLoadModule('/src/data/insights.js');

    // Pull the published articles from the CMS and seed the SEO registry and the
    // article store, so routes/head/sitemap/HTML all come from the database.
    let articles = [];
    try {
      articles = (await fetchPublished()).map(strip);
      console.log(`[prerender] loaded ${articles.length} published article(s) from ${API_BASE}.`);
    } catch (err) {
      const reason = err?.name === 'AbortError' ? 'timed out' : err?.message || err;
      console.warn(`[prerender] could not reach ${API_BASE} (${reason}).`);
      console.warn('[prerender] article routes will be skipped — set CONTENT_API_BASE to the CMS origin.');
    }
    seo.setArticles(articles);
    hydrateInsights(articles);

    const { PRERENDER_ROUTES, headFor, headTagsHtml, sitemapEntries } = seo;

    // The build-time content snapshot, re-embedded into every page.
    const snapshotScript = `<script id="__INSIGHTS_DATA__" type="application/json">${JSON.stringify(
      articles
    ).replace(/</g, '\\u003c')}</script>`;

    const templatePath = resolve(distDir, 'index.html');
    const template = readFileSync(templatePath, 'utf8');

    if (!template.includes(SEO_START) || !template.includes(SEO_END)) {
      throw new Error('index.html is missing the <!--seo-start--> / <!--seo-end--> markers.');
    }
    if (!template.includes('<div id="root"></div>')) {
      throw new Error('index.html is missing the empty <div id="root"></div> mount point.');
    }
    if (!template.includes('id="__INSIGHTS_DATA__"')) {
      throw new Error('index.html is missing the #__INSIGHTS_DATA__ snapshot script.');
    }

    for (const route of PRERENDER_ROUTES) {
      const meta = headFor(route);
      const appHtml = render(route);

      let html = template.replace(
        /<!--seo-start-->[\s\S]*?<!--seo-end-->/,
        `${SEO_START}\n    ${headTagsHtml(meta)}\n    ${SEO_END}`
      );
      html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
      html = html.replace(
        /<script id="__INSIGHTS_DATA__" type="application\/json">[\s\S]*?<\/script>/,
        snapshotScript
      );

      const outFile =
        route === '/'
          ? templatePath
          : resolve(distDir, route.replace(/^\//, ''), 'index.html');

      mkdirSync(dirname(outFile), { recursive: true });
      writeFileSync(outFile, html);
    }

    // ---- sitemap.xml ----
    // Built from the same published-only route list, so drafts, archived and
    // noindex pages never appear. <lastmod> uses an article's updated/published
    // date when available.
    const urls = sitemapEntries()
      .map(
        (entry) =>
          `  <url><loc>${entry.loc}</loc><lastmod>${entry.lastmod}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`
      )
      .join('\n');

    writeFileSync(
      resolve(distDir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    );

    // App shell for client-only routes (e.g. /admin) and the custom 404.
    // Both are rendered from the original Vite build (empty #root) so the
    // browser renders them from scratch, and both carry a noindex head so a
    // private or not-found response never exposes the home page's canonical.
    const { brand } = await vite.ssrLoadModule('/src/data/site.js');
    const noindexHead = [
      `<title>${brand.name}</title>`,
      `<meta name="robots" content="noindex, nofollow" />`,
    ].join('\n    ');
    const shell = template.replace(
      /<!--seo-start-->[\s\S]*?<!--seo-end-->/,
      `${SEO_START}\n    ${noindexHead}\n    ${SEO_END}`
    );
    writeFileSync(resolve(distDir, 'app-shell.html'), shell);
    // Vercel serves this for any unmatched path with a real 404 status code.
    writeFileSync(resolve(distDir, '404.html'), shell);

    console.log(`[prerender] ${PRERENDER_ROUTES.length} routes written to dist/`);
    console.log('[prerender] sitemap.xml, app-shell.html and 404.html regenerated');
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error('[prerender] failed:', err);
  process.exit(1);
});
