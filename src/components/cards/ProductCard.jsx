import { MessageCircle, Check } from 'lucide-react';
import { whatsapp } from '../../data/site';
import Button from '../Button';
import Reveal from '../Reveal';
import MediaCarousel from '../MediaCarousel';

/** Product card with a 3-image carousel, specs chips and a Request Quote CTA. */
export default function ProductCard({ product, delay }) {
  const quoteHref = whatsapp.enquiry(`Hello Eazivoolt, I'd like to request a quote for: ${product.name}.`);

  return (
    <Reveal className="card card--flush" delay={delay}>
      <div className="card-media">
        {product.badge ? <span className="card__tag">{product.badge}</span> : null}
        <MediaCarousel slides={product.gallery} alt={product.name} />
      </div>
      <div className="card-body">
        <span className="project-card__cat">{product.categoryLabel}</span>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>

        {product.specs.length > 0 ? (
          <ul className="spec-list" aria-label={`${product.name} specifications`}>
            {product.specs.slice(0, 3).map((spec) => (
              <li className="spec-chip" key={spec.label}>
                <Check size={14} aria-hidden="true" />
                {spec.label}: {spec.value}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="card-foot">
          <Button
            href={quoteHref}
            external
            variant="primary"
            size="sm"
            icon={MessageCircle}
            block
            data-wa-location="product_card"
          >
            Request Quote
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
