import { ArrowRight, MessageCircle, ShieldCheck, Sparkles, GraduationCap, Wrench, Zap, Check } from 'lucide-react';
import SEO from '../components/SEO';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import FAQ from '../components/FAQ';
import MediaCarousel from '../components/MediaCarousel';
import SolutionCard from '../components/cards/SolutionCard';
import ProductCard from '../components/cards/ProductCard';
import InsightCard from '../components/cards/InsightCard';
import { media, mediaSrcSet, MEDIA_SIZES_FULL, MEDIA_SIZES_HALF, whatsapp } from '../data/site';
import { faqs } from '../data/seo';
import { solutions } from '../data/solutions';
import { products } from '../data/products';
import { projectShowcase } from '../data/projects';
import { useInsights } from '../data/insights';

// Real Eazivoolt installation photography — local in dev, CDN in prod.
const HERO_IMAGE = media('/images/products/roofarray.jpg');

const TRUST = [
  { icon: ShieldCheck, title: 'Quality Components', text: 'Genuine, warranty-backed solar equipment — specified to work together as one system.' },
  { icon: Sparkles, title: 'Honest Consultation', text: 'Clear, transparent sizing advice. We recommend what you need, not what is easiest to sell.' },
  { icon: Wrench, title: 'Professional Installations', text: 'Safe, tidy installations managed end-to-end and properly commissioned at handover.' },
  { icon: GraduationCap, title: 'Education First', text: 'We help you understand your energy so you can make confident, informed decisions.' },
];

const WHY_IMAGE = media('/images/products/solarteam.jpg');

const STATS = [
  { value: 'Residential', label: '& commercial solar' },
  { value: '7+', label: 'Service categories' },
  { value: 'Nationwide', label: 'Supply & delivery' },
  { value: 'Expert-led', label: 'Consultation & sizing' },
];

export default function Home() {
  const { list: insights } = useInsights();
  return (
    <>
      <SEO />

      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <img src={HERO_IMAGE} srcSet={mediaSrcSet(HERO_IMAGE)} sizes={MEDIA_SIZES_FULL} alt="" />
        </div>
        <div className="container">
          <div className="hero__inner">
            <div className="hero__content">
              <span className="badge badge--dark">
                <Zap size={15} aria-hidden="true" />
                Solar Energy Solutions · Nigeria
              </span>
              <h1>
                Powering a better <span>energy experience</span>
              </h1>
              <p className="hero__copy">
                Premium solar solutions, distribution, consultation and project coordination for homes and
                businesses across Nigeria. Reliable power, properly designed — built around your real energy
                needs.
              </p>
              <div className="btn-row">
                <Button to="/solutions" variant="gold" size="lg" icon={ArrowRight} iconRight>
                  Explore Solutions
                </Button>
                <Button
                  href={whatsapp.enquiry('Hello Eazivoolt, I would like to request a consultation.')}
                  external
                  variant="ghost-light"
                  size="lg"
                  icon={MessageCircle}
                >
                  Request Consultation
                </Button>
              </div>
            </div>

            <div className="hero__stats">
              {STATS.map((s) => (
                <div className="hero__stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Trust ---------- */}
      <section className="section section--tight section--cream">
        <div className="container">
          <Reveal className="text-center mb-24">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              Why Eazivoolt
            </span>
          </Reveal>
          <div className="grid grid--4">
            {TRUST.map((t, i) => (
              <Reveal className="value-card" delay={i > 0 ? String(i) : undefined} key={t.title}>
                <t.icon size={28} strokeWidth={1.8} aria-hidden="true" />
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Split: approach ---------- */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">Our approach</span>
              <h2 style={{ marginTop: 14 }}>
                Energy solutions designed around you — not off a shelf
              </h2>
              <p className="lead mt-16">
                Every home and business uses energy differently. We start by understanding your appliances,
                usage and expectations, then design a system that actually fits — correctly sized, quality
                components, professionally installed.
              </p>
              <ul className="check-list">
                <li>
                  <Check size={18} aria-hidden="true" />
                  Load assessment and accurate system sizing
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  Genuine equipment, matched as one reliable system
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  Installation coordination with clear handover
                </li>
                <li>
                  <Check size={18} aria-hidden="true" />
                  After-sales support that continues beyond day one
                </li>
              </ul>
              <div className="btn-row mt-32">
                <Button to="/about" variant="primary" icon={ArrowRight} iconRight>
                  More about us
                </Button>
                <Button to="/solutions" variant="outline">
                  Our solutions
                </Button>
              </div>
            </Reveal>
            <Reveal className="split__media" delay="1">
              <img src={WHY_IMAGE} srcSet={mediaSrcSet(WHY_IMAGE)} sizes={MEDIA_SIZES_HALF} alt="An Eazivoolt energy consultant explaining a solar design to a family" loading="lazy" />
              <div className="split__badge">
                <Sparkles size={26} aria-hidden="true" />
                <div>
                  <strong>Consultation first</strong>
                  <span>Understand before you buy</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Solutions overview ---------- */}
      <section className="section section--soft" id="solutions">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Complete solar solutions under one roof"
            description="From consultation and supply to installation and support — everything you need to move to clean, dependable power."
            center
          />
          <div className="grid grid--3">
            {solutions.slice(0, 6).map((s, i) => (
              <Reveal delay={i % 3 ? String(i % 3) : undefined} key={s.slug}>
                <SolutionCard solution={s} />
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-40">
            <Button to="/solutions" variant="primary" size="lg" icon={ArrowRight} iconRight>
              View all solutions
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Featured products ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Equipment & distribution"
            title="Quality solar products, supplied with confidence"
            description="Solar panels, hybrid inverters, lithium batteries and streetlights — genuine components, correctly specified for your system."
            split
          >
            <Button href={whatsapp.catalogue} external variant="outline" icon={ArrowRight} iconRight>
              View Catalogue
            </Button>
          </SectionHeading>
          <div className="grid grid--3">
            {products.slice(0, 3).map((p, i) => (
              <ProductCard product={p} delay={i > 0 ? String(i) : undefined} key={p.slug} />
            ))}
          </div>
          <div className="text-center mt-40">
            <Button to="/products" variant="primary" size="lg" icon={ArrowRight} iconRight>
              Browse all products
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Project showcase ---------- */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="Projects & coordination"
            title="Systems we design, supply and coordinate"
            description="From rooftop arrays to battery rooms and solar streetlighting — we manage installations to a consistent standard."
            center
          />
          <div className="grid grid--3">
            {projectShowcase.map((p, i) => (
              <Reveal className="card card--dark card--flush" delay={i > 0 ? String(i) : undefined} key={p.title}>
                <div className="card-media">
                  <MediaCarousel slides={p.gallery} alt={p.title} />
                </div>
                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-40">
            <Button to="/projects" variant="ghost-light" size="lg" icon={ArrowRight} iconRight>
              Explore projects
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Education ---------- */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="Learn with us"
            title="Solar energy, made understandable"
            description="Practical guides on sizing, batteries, inverters and buying solar in Nigeria — so you can decide with confidence."
            split
          >
            <Button to="/insights" variant="outline" icon={ArrowRight} iconRight>
              All insights
            </Button>
          </SectionHeading>
          <div className="article-grid">
            {insights.slice(0, 3).map((a, i) => (
              <InsightCard insight={a} delay={i > 0 ? String(i) : undefined} key={a.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section section--soft">
        <div className="container">
          <FAQ eyebrow="Solar FAQ" title="Solar questions, answered" items={faqs.home} />
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section section--tight">
        <div className="container">
          <CTABand />
        </div>
      </section>
    </>
  );
}
