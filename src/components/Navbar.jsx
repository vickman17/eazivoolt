import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';
import { navLinks, brand, contact, whatsapp } from '../data/site';
import Button from './Button';

function BrandMark() {
  return (
    <span className="brand__mark" aria-hidden="true">
      <img src="/eazivoolt.png" alt="" />
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on navigation + lock body scroll while open
  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link to="/" className="brand" aria-label={`${brand.nameFull} home`}>
            <BrandMark />
            <span className="brand__name">
              {brand.name}
              <small>{brand.sub}</small>
            </span>
          </Link>

          <nav className="navbar__links" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar__actions">
            <Button
              href={whatsapp.enquiry('Hello Eazivoolt, I would like to request a consultation.')}
              external
              variant="gold"
              size="sm"
              icon={ArrowRight}
              iconRight
              data-wa-location="header"
            >
              Request Consultation
            </Button>
            <button
              className="navbar__toggle"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <div className="mobile-menu__top">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <BrandMark />
            <span className="brand__name">
              {brand.name}
              <small>{brand.sub}</small>
            </span>
          </Link>
          <button className="mobile-menu__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="mobile-menu__links" aria-label="Mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
              <ArrowRight size={18} aria-hidden="true" />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__cta">
          <Button
            href={whatsapp.enquiry('Hello Eazivoolt, I would like to request a consultation.')}
            external
            variant="gold"
            icon={ArrowRight}
            iconRight
            data-wa-location="header"
          >
            Request Consultation
          </Button>
          <Button href={`tel:+${contact.phoneRaw}`} variant="ghost-light" icon={Phone}>
            {contact.phoneDisplay}
          </Button>
        </div>

        <div className="mobile-menu__contact">
          <p>
            Email us at{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </div>
    </>
  );
}
