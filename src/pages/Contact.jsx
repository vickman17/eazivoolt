import { MessageCircle, Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import Icon from '../components/Icon';
import { media, mediaSrcSet, MEDIA_SIZES_HALF, whatsapp, contact, socials, serviceAreas } from '../data/site';
import { faqs } from '../data/seo';

const HEADER_IMAGE = media('/images/products/solarteam.jpg');
const CONSULT_IMAGE = media('/images/products/installation.jpg');

export default function Contact() {
  return (
    <>
      <SEO />

      <PageHeader
        eyebrow="Contact & Consultations"
        title="Let's talk about your energy needs"
        description="Reach us on WhatsApp, call, or send an enquiry — and request a consultation for honest, expert guidance."
        image={HEADER_IMAGE}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      {/* ---------- Contact + form ---------- */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Details */}
            <Reveal>
              <span className="eyebrow">Reach us</span>
              <h2 style={{ marginTop: 14, fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>We&apos;re ready to help</h2>
              <p className="lead mt-16" style={{ marginBottom: 26 }}>
                Whether you need advice, a quote or a full system, start the conversation — we respond during
                business hours.
              </p>

              <div className="contact-cards">
                {[
                  {
                    icon: MessageCircle,
                    title: 'WhatsApp',
                    text: 'Fastest way to reach us — chat or request the catalogue',
                    href: whatsapp.enquiry("Hello Eazivoolt, I'd like to make an enquiry."),
                    external: true,
                  },
                  { icon: Phone, title: 'Call us', text: contact.phoneDisplay, href: `tel:+${contact.phoneRaw}` },
                  { icon: Mail, title: 'Email', text: contact.email, href: `mailto:${contact.email}` },
                  { icon: MapPin, title: 'Location', text: contact.address },
                  { icon: Clock, title: 'Business hours', text: contact.hours },
                ].map((item) => {
                  const Comp = item.href ? 'a' : 'div';
                  const extra = item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {};
                  return (
                    <Comp className="contact-item" href={item.href} key={item.title} {...extra}>
                      <span className="contact-item__icon">
                        <item.icon size={22} aria-hidden="true" />
                      </span>
                      <div className="contact-item__body">
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    </Comp>
                  );
                })}
              </div>

              <div className="mt-32">
                <Button href={whatsapp.catalogue} external variant="primary" icon={ArrowRight} iconRight>
                  View Catalogue
                </Button>
              </div>

              <div className="mt-40">
                <h4 style={{ marginBottom: 14, fontSize: '0.82rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-soft)' }}>
                  Follow Eazivoolt
                </h4>
                <div className="social-row">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="social-btn"
                      style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                      aria-label={s.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name={s.icon} size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal className="form-panel" delay="1">
              <h3 style={{ marginBottom: 6 }}>Send an enquiry</h3>
              <p style={{ marginBottom: 24, fontSize: '0.95rem' }}>
                Fill in the form and we&apos;ll get back to you. Fields marked <span style={{ color: 'var(--gold-strong)' }}>*</span> are required.
              </p>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Service areas ---------- */}
      <section className="section section--soft section--tight">
        <div className="container">
          <SectionHeading
            eyebrow="Service areas"
            title="Where we work"
            description="We serve homes, businesses and projects across Nigeria, with nationwide supply and delivery."
            center
          />
          <Reveal className="area-list" style={{ justifyContent: 'center' }}>
            {serviceAreas.map((area) => (
              <span className="area-chip" key={area}>
                {area}
              </span>
            ))}
          </Reveal>
          <p className="text-center mt-24" style={{ fontSize: '0.86rem', color: 'var(--text-soft)' }}>
            We supply and deliver nationwide across Nigeria — message us to confirm availability for your
            location.
          </p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section">
        <div className="container">
          <FAQ eyebrow="Contact FAQ" title="Getting in touch & getting answers" items={faqs.contact} />
        </div>
      </section>

      {/* ---------- Consultation prompt ---------- */}
      <section className="section section--dark">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow eyebrow--dark">Consultation request</span>
              <h2 style={{ marginTop: 14 }}>Get advice before you buy anything</h2>
              <p className="lead mt-16">
                A short consultation often saves significant money. Tell us your appliances and goals and we
                will help you understand the right capacity and components.
              </p>
              <div className="btn-row mt-32">
                <Button
                  href={whatsapp.enquiry('Hello Eazivoolt, I would like to request a consultation.')}
                  external
                  variant="gold"
                  size="lg"
                  icon={MessageCircle}
                >
                  Request Consultation
                </Button>
              </div>
            </Reveal>
            <Reveal className="split__media split__media--dark" delay="1">
              <img
                src={CONSULT_IMAGE}
                srcSet={mediaSrcSet(CONSULT_IMAGE)}
                sizes={MEDIA_SIZES_HALF}
                alt="A solar consultation in progress"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
