import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollToTop from './components/ScrollToTop';
import { trackWhatsAppClick } from './utils/analytics';
import { trackMetaPageView, trackMetaContact } from './utils/metaPixel';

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

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
  const lastTrackedPath = useRef(pathname);

  // Meta PageView for client-side navigation. The first render is skipped
  // because the pixel base code in index.html already fires PageView for the
  // initial page load, and the ref keeps it from firing twice for the same
  // route (StrictMode remounts, same-route re-renders).
  useEffect(() => {
    if (pathname === lastTrackedPath.current) return;
    lastTrackedPath.current = pathname;
    trackMetaPageView();
  }, [pathname]);

  // WhatsApp conversion tracking for every wa.me link on the site, in one
  // place: the click is reported once, from the anchor actually clicked.
  // The contact form is not a wa.me link, so it reports `generate_lead` /
  // Meta `Lead` separately and is never counted here as an ordinary click.
  useEffect(() => {
    const onClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="https://wa.me/"]');
      if (!link) return;
      trackWhatsAppClick(link.dataset.waLocation || whatsappLocationFor(window.location.pathname));
      trackMetaContact();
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
