import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsapp } from '../data/site';
import Button from './Button';
import Reveal from './Reveal';

/** Reusable call-to-action band for the bottom of pages. */
export default function CTABand({
  title = 'Ready to power a better energy experience?',
  text = 'Talk to our team about your home or business energy needs. We will help you understand the right system, not just sell you one.',
  primaryLabel = 'Request Consultation',
  secondaryLabel = 'View Catalogue',
  primaryHref = whatsapp.enquiry('Hello Eazivoolt, I would like to request a consultation.'),
  secondaryHref = whatsapp.catalogue,
}) {
  return (
    <Reveal className="cta-band">
      <div className="cta-band__inner">
        <span className="eyebrow eyebrow--dark">Let&apos;s talk energy</span>
        <h2 style={{ marginTop: 14 }}>{title}</h2>
        <p>{text}</p>
        <div className="btn-row">
          <Button href={primaryHref} external variant="gold" size="lg" icon={ArrowRight} iconRight>
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} external variant="ghost-light" size="lg" icon={MessageCircle}>
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
