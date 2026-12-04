import { createServer } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Static-site generation step.
 *
 * Runs AFTER `vite build` (client bundle in dist/). For every route it:
 *   1. server-renders the React app to real HTML,
 *   2. writes the correct <head> (title/meta/canonical/OG/JSON-LD) via the
 *      central registry in src/data/seo.js,
 *   3. emits dist/<route>/index.html so crawlers get fully-populated HTML.
 * Finally it regenerates dist/sitemap.xml from the same route list.
 */

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const distDir = resolve(root, 'dist');

const SEO_START = '<!--seo-start-->';
const SEO_END = '<!--seo-end-->';

async function main() {
  const vite = await createServer({
    root,
    logLevel: 'warn',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
    const { PRERENDER_ROUTES, headFor, headTagsHtml, SITE_URL } = await vite.ssrLoadModule(
      '/src/data/seo.js'
    );

    const templatePath = resolve(distDir, 'index.html');
    const template = readFileSync(templatePath, 'utf8');

    if (!template.includes(SEO_START) || !template.includes(SEO_END)) {
      throw new Error('index.html is missing the <!--seo-start--> / <!--seo-end--> markers.');
    }
    if (!template.includes('<div id="root"></div>')) {
      throw new Error('index.html is missing the empty <div id="root"></div> mount point.');
    }

    for (const route of PRERENDER_ROUTES) {
      const meta = headFor(route);
      const appHtml = render(route);

      let html = template.replace(
        /<!--seo-start-->[\s\S]*?<!--seo-end-->/,
        `${SEO_START}\n    ${headTagsHtml(meta)}\n    ${SEO_END}`
      );
      html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

      const outFile =
        route === '/'
          ? templatePath
          : resolve(distDir, route.replace(/^\//, ''), 'index.html');

      mkdirSync(dirname(outFile), { recursive: true });
      writeFileSync(outFile, html);
    }

    // ---- sitemap.xml ----
    const today = new Date().toISOString().slice(0, 10);
    const urls = PRERENDER_ROUTES.map((route) => {
      const isDetail = route.startsWith('/solutions/') || route.startsWith('/insights/');
      const priority = route === '/' ? '1.0' : isDetail ? '0.7' : '0.8';
      const changefreq = route.startsWith('/insights') ? 'monthly' : 'weekly';
      return `  <url><loc>${SITE_URL}${route}</loc><lastmod>${today}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
    }).join('\n');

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
