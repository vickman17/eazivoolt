import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';

/**
 * Server-render entry used by scripts/prerender.mjs to emit static HTML
 * for each route at build time. Effects never run on the server, so the
 * output is the fully-configured initial render (safe to hydrate).
 */
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
