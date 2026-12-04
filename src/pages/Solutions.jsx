import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import FAQ from '../components/FAQ';
import Icon from '../components/Icon';
import { media, mediaSrcSet, MEDIA_SIZES_HALF, whatsapp } from '../data/site';
import { faqs } from '../data/seo';
import { solutions } from '../data/solutions';

// Real Eazivoolt installation photography — local in dev, CDN in prod.
const HEADER_IMAGE = media('/images/products/installation.jpg');

const CONSULT_STEPS = [
  { num: '01', title: 'Share your needs', text: 'Tell us about your appliances, site and what you want power to do for you.' },
  { num: '02', title: 'Load assessment', text: 'We review your energy demand and calculate the capacity you actually need.' },
  { num: '03', title: 'Clear proposal', text: 'You receive a transparent specification with matched components and options.' },
  { num: '04', title: 'Deliver & support', text: 'We coordinate supply and installation, then support you over the long term.' },
];

export default function Solutions() {
  return (
    <>
      <SEO
        title="Solutions & Services"
        description="Residential and commercial solar, energy consultation and system sizing, equipment supply, installations, after-sales support and solar streetlighting across Nigeria."
        image={HEADER_IMAGE}
      />

      <PageHeader
        eyebrow="Solutions & Services"
        title="Solar solutions for every energy need"
        description="From a single home to a commercial site or a community streetlighting project — we consult, supply, install and support."
        image={HEADER_IMAGE}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]}
      />

      {/* ---------- Quick index ---------- */}
      <section className="section section--tight section--cream">
        <div className="container">
          <Reveal className="filters" style={{ marginBottom: 0 }}>
            {solutions.map((s) => (
              <a className="filter-pill" href={`#${s.slug}`} key={s.slug}>
                {s.title}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Solutions (alternating) ---------- */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(60px, 8vw, 110px)' }}>
            {solutions.map((s, i) => (
              <div
                id={s.slug}
                key={s.slug}
                className={`split ${i % 2 === 1 ? 'split--reverse' : ''}`}
                style={{ scrollMarginTop: 100 }}
              >
                <Reveal className="split__media">
                  <img src={s.image} srcSet={mediaSrcSet(s.image)} sizes={MEDIA_SIZES_HALF} alt={s.title} loading="lazy" />
                  <div className="split__badge">
                    <Icon name={s.icon} size={26} />
                    <div>
                      <strong style={{ fontSize: '0.92rem' }}>{s.tagline}</strong>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay="1">
                  <span className="eyebrow">{s.title}</span>
                  <h2 style={{ marginTop: 14 }}>{s.tagline}</h2>
                  <p className="lead mt-16">{s.description}</p>
                  <ul className="check-list">
                    {s.includes.map((item) => (
                      <li key={item}>
                        <Check size={18} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="btn-row mt-32">
                    <Button
                      href={whatsapp.enquiry(`Hello Eazivoolt, I'm interested in: ${s.title}.`)}
                      external
                      variant="primary"
                      icon={MessageCircle}
                    >
                      Request Consultation
                    </Button>
                    <Button to="/contact" variant="outline">
                      Contact us
                    </Button>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Consultation process ---------- */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="How consultation works"
            title="A simple path from question to dependable power"
            description="Our consultation and sizing service turns your needs into a clear, transparent specification."
            center
          />
          <div className="process">
            {CONSULT_STEPS.map((step, i) => (
              <Reveal className="process-step" delay={i > 0 ? String(i) : undefined} key={step.num}>
                <span className="process-step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-40">
            <Button
              href={whatsapp.enquiry('Hello Eazivoolt, I would like a system sizing consultation.')}
              external
              variant="gold"
              size="lg"
              icon={ArrowRight}
              iconRight
            >
              Book a consultation
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section section--soft">
        <div className="container">
          <FAQ eyebrow="Solar services FAQ" title="Common questions about our solar services" items={faqs.solutions} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CTABand
            title="Not sure which solution fits?"
            text="Describe your situation and we will point you to the right approach — no obligation, no pressure."
          />
        </div>
      </section>
    </>
  );
}
