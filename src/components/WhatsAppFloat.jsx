import { MessageCircle } from 'lucide-react';
import { whatsapp } from '../data/site';

/** Persistent floating WhatsApp CTA (direct enquiry). */
export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={whatsapp.enquiry("Hello Eazivoolt, I'd like to make an enquiry about solar solutions.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Eazivoolt on WhatsApp"
      data-wa-location="floating_button"
    >
      <span className="wa-float__icon" aria-hidden="true">
        <MessageCircle size={22} strokeWidth={2.2} color="#fff" />
      </span>
      <span className="wa-float__text">
        <small>Chat with us</small>
        <strong>WhatsApp</strong>
      </span>
    </a>
  );
}
