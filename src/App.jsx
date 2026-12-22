import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollToTop from './components/ScrollToTop';
import { trackWhatsAppClick, trackRequestQuote, trackRequestConsultation, trackPageView } from './utils/analytics';
import {
  trackMetaPageView,
  trackMetaContact,
  trackMetaRequestQuote,
  trackMetaRequestConsultation,
} from './utils/metaPixel';

import Home from './pages/Home';
import About from './pages/About';
import Solutions from './pages/Solutions';
import SolutionDetail from './pages/SolutionDetail';
import Products from './pages/Products';
import Projects from './pages/Projects';
import Insights from './pages/Insights';
import InsightDetail from './pages/InsightDetail';
import Partnership from './pages/Partnership';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import AdminApp from './pages/admin/AdminApp';

/**
 * WhatsApp button_locations by route. Any wa.me link can override its
 * location with a `data-wa-location` attribute (used by the header, footer,
 * product cards and the floating button, which are not route-specific).
 */
const WHATSAPP_LOCATIONS = {
  '/': 'homepage',
  '/about': 'about_page',
  '/solutions': 'solutions_page',
  '/products': 'product_page',
  '/projects': 'projects_page',
  '/insights': 'insights_page',
  '/partnership': 'partnership_page',
  '/contact': 'contact_page',
};

const whatsappLocationFor = (pathname) => {
  if (WHATSAPP_LOCATIONS[pathname]) return WHATSAPP_LOCATIONS[pathname];
  if (pathname.startsWith('/solutions/')) return 'solution_page';
  if (pathname.startsWith('/insights/')) return 'insight_page';
  return 'site';
};

/**
 * Resolve the intent of a WhatsApp link so quote and consultation CTAs can be
 * reported as dedicated events. An explicit `data-wa-event` attribute wins;
 * otherwise the prefilled message text is classified. Links that match
 * neither are reported only as a generic WhatsApp click.
 */
const whatsappIntentFor = (link) => {
  const explicit = link.dataset.waEvent;
  if (explicit === 'quote' || explicit === 'consultation') return explicit;
  try {
    const text = new URL(link.href).searchParams.get('text') || '';
    if (/consultation|consult|interested in/i.test(text)) return 'consultation';
    if (/quote|quotation|pricing|price|specification/i.test(text)) return 'quote';
  } catch {
    /* non-standard href — treat as a generic click */
  }
  return null;
};

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
  const lastTrackedPath = useRef(null);
  const isFirstLoad = useRef(true);

  // PageView for both the initial load and every client-side route change:
  //  - GA4 page_view is sent for every path (send_page_view is disabled in
  //    index.html so this is the single source, enriched with page metadata).
  //  - Meta PageView is only sent on in-app navigation; the pixel base code
  //    in index.html already fires the first PageView.
  // The refs stop duplicate events from StrictMode remounts or same-route
  // re-renders. Admin pages are excluded from analytics.
  useEffect(() => {
    if (isAdmin) return;
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    const initial = isFirstLoad.current;
    isFirstLoad.current = false;

    trackPageView(pathname);
    if (!initial) trackMetaPageView(pathname);
  }, [pathname, isAdmin]);

  // WhatsApp conversion tracking for every wa.me link on the site, in one
  // place: the click is reported once, from the anchor actually clicked.
  // Quote and consultation CTAs additionally report a dedicated event. The
  // contact form is not a wa.me link, so it reports `generate_lead` /
  // Meta `Lead` separately and is never counted here as an ordinary click.
  useEffect(() => {
    const onClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="https://wa.me/"]');
      if (!link) return;

      const location = link.dataset.waLocation || whatsappLocationFor(window.location.pathname);
      trackWhatsAppClick(location);
      trackMetaContact();

      const intent = whatsappIntentFor(link);
      if (intent === 'quote') {
        trackRequestQuote(location);
        trackMetaRequestQuote();
      } else if (intent === 'consultation') {
        trackRequestConsultation(location);
        trackMetaRequestConsultation();
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // The admin area renders its own full-screen chrome, separate from the
  // public navbar, footer and floating widgets.
  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/:slug" element={<SolutionDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<InsightDetail />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
