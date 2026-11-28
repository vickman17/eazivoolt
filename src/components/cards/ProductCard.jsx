import { useState } from 'react';
import { MessageCircle, Check } from 'lucide-react';
import { whatsapp } from '../../data/site';
import Button from '../Button';
import Reveal from '../Reveal';

/** Product card with specs shown as neutral chips and a Request Quote CTA. */
export default function ProductCard({ product, delay }) {
  const quoteHref = whatsapp.enquiry(`Hello Eazivoolt, I'd like to request a quote for: ${product.name}.`);

  // Try each local image candidate (one per extension), then the generated placeholder.
  const sources = [...(product.images ?? [product.image]), product.fallbackImage].filter(Boolean);
  const [idx, setIdx] = useState(0);
  const src = sources[Math.min(idx, sources.length - 1)];

  const handleError = () => setIdx((i) => Math.min(i + 1, sources.length - 1));

  return (
    <Reveal className="card card--flush" delay={delay}>
      <div className="card-media">
        {product.badge ? <span className="card__tag">{product.badge}</span> : null}
        <img src={src} alt={product.name} loading="lazy" onError={handleError} />
      </div>
      <div className="card-body">
        <span className="project-card__cat">{product.categoryLabel}</span>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>

        <ul className="spec-list" aria-label={`${product.name} specifications`}>
          {product.specs.slice(0, 3).map((spec) => (
            <li className="spec-chip" key={spec.label}>
              <Check size={14} aria-hidden="true" />
              {spec.label}: {spec.value}
            </li>
          ))}
        </ul>

        <div className="card-foot">
          <Button href={quoteHref} external variant="primary" size="sm" icon={MessageCircle} block>
            Request Quote
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
