import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Info, ShieldCheck, Truck, BadgeCheck } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CTABand from '../components/CTABand';
import ProductCard from '../components/cards/ProductCard';
import { media, whatsapp } from '../data/site';
import { products, productCategories, filterProducts } from '../data/products';
import { trackProductView } from '../utils/analytics';
import { trackMetaViewContent } from '../utils/metaPixel';

const HEADER_IMAGE = media('/images/products/lifepo4.webp');

const SUPPLY_POINTS = [
  { icon: BadgeCheck, title: 'Genuine products', text: 'Quality, warranty-backed solar components from trusted sources.' },
  { icon: ShieldCheck, title: 'Correctly specified', text: 'Matched to your system so the parts work together as designed.' },
  { icon: Truck, title: 'Wide availability', text: 'Supply for homes, businesses, installers and resellers — with delivery.' },
];

export default function Products() {
  const [active, setActive] = useState('all');
  const list = filterProducts(active);
  // Products that carry verified, model-level specifications.
  const specProducts = list.filter((p) => p.models?.length);

  // Catalogue view — the products listing was viewed.
  // Fires once per page view, not on category filter changes.
  useEffect(() => {
    trackProductView({ contentName: 'Products & Supply', contentCategory: 'Product' });
    trackMetaViewContent({ contentName: 'Products & Supply', contentCategory: 'Product' });
  }, []);

  return (
    <>
      <SEO />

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

          <Reveal className="info-note mt-32">
            <Info size={16} aria-hidden="true" />
            Exact specifications and pricing are provided on request — message us and we&apos;ll share
            accurate details for each product.
          </Reveal>
        </div>
      </section>

      {/* ---------- Model specifications ---------- */}
      {specProducts.length > 0 ? (
        <section className="section section--tight section--cream">
          <div className="container">
            <SectionHeading
              eyebrow="Specifications"
              title="Model specifications"
              description="Confirmed specifications for the models we can verify. Figures not listed here are confirmed against the specific model or datasheet on enquiry."
            />

            {specProducts.map((p) => (
              <ModelSpecs key={p.slug} product={p} />
            ))}

            <Reveal className="info-note mt-32">
              <Info size={16} aria-hidden="true" />
              Specifications are listed per model and are not shared across a range. Send us the model
              you are considering and we&apos;ll confirm exact figures and current pricing.
            </Reveal>
          </div>
        </section>
      ) : null}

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

/**
 * Renders a verified, model-level specification table for one product.
 * Rows are the union of spec labels; columns are the models/brands, kept
 * distinct so a WTHD figure is never shown against a VANYO model.
 */
function ModelSpecs({ product }) {
  const { models } = product;

  const labels = [];
  models.forEach((m) => {
    m.specs.forEach((s) => {
      if (!labels.includes(s.label)) labels.push(s.label);
    });
  });

  const notes = models.filter((m) => m.note);
  const keyOf = (m) => `${m.brand}-${m.name}`;

  return (
    <div className="model-block">
      <div className="model-block__head">
        <h3>{product.name}</h3>
        <span className="project-card__cat">{product.categoryLabel}</span>
      </div>

      <div className="model-table-wrap">
        <table className="model-table">
          <caption className="visually-hidden">{product.name} — specifications by model</caption>
          <thead>
            <tr>
              <th scope="col">Specification</th>
              {models.map((m) => (
                <th scope="col" key={keyOf(m)}>
                  <span className="model-table__brand">{m.brand}</span>
                  {m.name}
                  {m.variants ? (
                    <span className="model-table__variant">{m.variants.join(' · ')}</span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((label) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {models.map((m) => {
                  const spec = m.specs.find((s) => s.label === label);
                  return <td key={`${keyOf(m)}-${label}`}>{spec ? spec.value : '—'}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {notes.length > 0 ? (
        <ul className="model-notes">
          {notes.map((m) => (
            <li key={`${keyOf(m)}-note`}>
              <strong>
                {m.brand} {m.name}:
              </strong>{' '}
              {m.note}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="btn-row mt-16">
        <Button
          href={whatsapp.enquiry(
            `Hello Eazivoolt, I'd like specifications and pricing for the ${product.name.toLowerCase()} listed on your website.`
          )}
          external
          variant="outline"
          size="sm"
          icon={MessageCircle}
        >
          Ask about these models
        </Button>
      </div>
    </div>
  );
}
