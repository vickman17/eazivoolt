import { useState } from 'react';
import { ArrowRight, MessageCircle, Info, ShieldCheck, Truck, BadgeCheck } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import ProductCard from '../components/cards/ProductCard';
import { img, whatsapp } from '../data/site';
import { products, productCategories, filterProducts } from '../data/products';

const HEADER_IMAGE = img(
  'Clean display of solar panels, hybrid inverter and lithium battery in a modern showroom, neat product arrangement, premium retail photography',
  'landscape_16_9'
);

const SUPPLY_POINTS = [
  { icon: BadgeCheck, title: 'Genuine products', text: 'Quality, warranty-backed solar components from trusted sources.' },
  { icon: ShieldCheck, title: 'Correctly specified', text: 'Matched to your system so the parts work together as designed.' },
  { icon: Truck, title: 'Wide availability', text: 'Supply for homes, businesses, installers and resellers — with delivery.' },
];

export default function Products() {
  const [active, setActive] = useState('all');
  const list = filterProducts(active);

  return (
    <>
      <SEO
        title="Products"
        description="Browse solar panels, hybrid inverters, lithium (LiFePO4) batteries, solar streetlights and accessories supplied by Eazivoolt. Specifications and pricing on request."
        image={HEADER_IMAGE}
      />

      <PageHeader
        eyebrow="Products & Supply"
        title="Quality solar equipment, keenly supplied"
        description="Solar panels, hybrid inverters, lithium batteries, streetlights and accessories — genuine components, correctly matched to your system."
        image={HEADER_IMAGE}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />

      {/* ---------- Supply points ---------- */}
      <section className="section section--tight section--cream">
        <div className="container">
          <div className="grid grid--3">
            {SUPPLY_POINTS.map((p, i) => (
              <Reveal className="card" delay={i > 0 ? String(i) : undefined} key={p.title}>
                <span className="card-icon">
                  <p.icon size={24} aria-hidden="true" />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Catalogue ---------- */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our catalogue"
            title="Explore our product range"
            description="Filter by category to find what you need. Every item can be quoted on request."
            split
          >
            <Button href={whatsapp.catalogue} external variant="gold" icon={ArrowRight} iconRight>
              View Catalogue
            </Button>
          </SectionHeading>

          <div className="filters" role="tablist" aria-label="Product categories">
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active === cat.slug}
                className={`filter-pill ${active === cat.slug ? 'is-active' : ''}`}
                onClick={() => setActive(cat.slug)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid--3">
            {list.map((p, i) => (
              <ProductCard product={p} delay={i % 3 ? String(i % 3) : undefined} key={p.slug} />
            ))}
          </div>

          <Reveal className="placeholder-note mt-32">
            <Info size={16} aria-hidden="true" />
            Exact specifications and pricing are provided on request. We do not publish figures we cannot
            confirm — ask us and we&apos;ll share accurate details for each product.
          </Reveal>
        </div>
      </section>

      {/* ---------- Quote CTA ---------- */}
      <section className="section section--dark">
        <div className="container">
          <Reveal style={{ maxWidth: 760 }}>
            <span className="eyebrow eyebrow--dark">Request a quote</span>
            <h2 style={{ marginTop: 14 }}>Tell us what you need — we&apos;ll quote accurately</h2>
            <p className="lead mt-16">
              Send us your list or describe your project, and our team will respond with matched components and
              a clear quotation.
            </p>
            <div className="btn-row mt-32">
              <Button
                href={whatsapp.enquiry("Hello Eazivoolt, I'd like a quote for solar products.")}
                external
                variant="gold"
                size="lg"
                icon={MessageCircle}
              >
                Request a Quote
              </Button>
              <Button href={whatsapp.catalogue} external variant="ghost-light" size="lg" icon={ArrowRight} iconRight>
                View Catalogue
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CTABand
            title="Buying for a project or resale?"
            text="We supply installers, estates and businesses in bulk. Talk to us about distribution and bulk pricing."
            primaryLabel="Discuss bulk supply"
            primaryHref={whatsapp.enquiry("Hello Eazivoolt, I'd like to discuss bulk supply / distribution.")}
          />
        </div>
      </section>
    </>
  );
}
