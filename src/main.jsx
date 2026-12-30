import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { hydrateInsights } from './data/insights';
import { setArticles } from './data/seo';
import './index.css';
import './styles/components.css';

// Seed the content stores from the build-time snapshot embedded in the HTML so
// the first render is identical to the pre-rendered markup (no hydration
// mismatch) and the SEO metadata is built from the same CMS data. The live API
// fetch still runs on mount and replaces it. There is no committed JSON store.
try {
  const node = document.getElementById('__INSIGHTS_DATA__');
  const snapshot = node ? JSON.parse(node.textContent || '[]') : [];
  if (Array.isArray(snapshot) && snapshot.length) {
    hydrateInsights(snapshot);
    setArticles(snapshot);
  }
} catch {
  /* malformed/absent snapshot — fall back to the live API fetch */
}

const container = document.getElementById('root');

const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pre-rendered builds ship real HTML inside #root → hydrate it.
// Dev server serves an empty #root → render from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
