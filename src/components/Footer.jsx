import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowRight, MessageCircle } from 'lucide-react';
import { brand, navLinks, contact, socials, whatsapp } from '../data/site';
import Icon from './Icon';
import Button from './Button';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__about">
            <Link to="/" className="brand" aria-label={`${brand.nameFull} home`}>
              <span className="brand__mark" aria-hidden="true">
                <img src="/eazivoolt.png" alt="" />
              </span>
              <span className="brand__name">
                {brand.name}
                <small>{brand.sub}</small>
              </span>
            </Link>
            <p>
              Premium solar energy solutions, distribution, consultation and project coordination for homes
              and businesses across Nigeria. {brand.name} is {brand.parentLine.toLowerCase()}.
            </p>
            <div className="footer__cta">
              <Button
                href={whatsapp.catalogue}
                external
                variant="gold"
                size="sm"
                icon={ArrowRight}
                iconRight
                data-wa-location="footer"
              >
                View Catalogue
              </Button>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <nav className="footer__links" aria-label="Footer">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4>Get in touch</h4>
            <div className="footer__contact">
              <p>
                <MessageCircle size={17} aria-hidden="true" />
                <a
                  href={whatsapp.enquiry()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-location="footer"
                >
                  WhatsApp Enquiries
                </a>
              </p>
              <p>
                <Phone size={17} aria-hidden="true" />
                <a href={`tel:+${contact.phoneRaw}`}>{contact.phoneDisplay}</a>
              </p>
              <p>
                <Mail size={17} aria-hidden="true" />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
            <div className="social-row" aria-label="Social media">
              {socials.map((s) => (
                <a
                  key={s.label}
                  className="social-btn"
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>Visit / Reach us</h4>
            <div className="footer__contact">
              <p>
                <MapPin size={17} aria-hidden="true" />
                <span>{contact.address}</span>
              </p>
              <p>
                <Clock size={17} aria-hidden="true" />
                <span>{contact.hours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {brand.nameFull}. {brand.parentLine}.
          </p>
          <p>
            <Link to="/contact">Contact</Link> · <Link to="/solutions">Solutions</Link> ·{' '}
            <Link to="/insights">Insights</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
