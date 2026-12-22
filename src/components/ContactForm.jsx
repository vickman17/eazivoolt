import { useRef, useState } from 'react';
import { Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { whatsapp } from '../data/site';
import { solutions } from '../data/solutions';
import { trackContactEnquiry, trackFormStart, trackFormSubmit } from '../utils/analytics';
import { trackMetaLead, trackMetaFormStart, trackMetaFormSubmit } from '../utils/metaPixel';
import Button from './Button';

const initial = { name: '', email: '', phone: '', interest: '', message: '' };

/**
 * Contact / consultation request form.
 * No backend is wired up — on submit the message is composed and passed to
 * WhatsApp, and a success confirmation is shown. Connect to an API/endpoint
 * later by replacing handleSubmit.
 */
export default function ContactForm({ compact = false }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const startedRef = useRef(false);

  // FormStart — reported once, the first time the visitor interacts.
  const onFirstInteraction = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackFormStart();
    trackMetaFormStart();
  };

  const update = (field) => (e) => {
    onFirstInteraction();
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.phone.trim() && !values.email.trim())
      next.phone = 'Add a phone number or email so we can reach you.';
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = 'Please enter a valid email address.';
    if (!values.message.trim()) next.message = 'Tell us briefly what you need.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // FormSubmit — every submit attempt, before validation.
    trackFormSubmit();
    trackMetaFormSubmit();

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setSent(false);
      return;
    }

    const lines = [
      'New enquiry from the Eazivoolt website',
      `Name: ${values.name}`,
      values.phone ? `Phone: ${values.phone}` : null,
      values.email ? `Email: ${values.email}` : null,
      values.interest ? `Interested in: ${values.interest}` : null,
      '',
      values.message,
    ].filter(Boolean);

    window.open(whatsapp.enquiry(lines.join('\n')), '_blank', 'noopener,noreferrer');

    // Valid enquiry handed off to WhatsApp. No form data is sent to GA4 or
    // the Meta Pixel — this counts the website-side handoff, not a sent
    // WhatsApp message or a sale.
    trackContactEnquiry();
    trackMetaLead();

    setSent(true);
    setValues(initial);
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit} onFocus={onFirstInteraction} noValidate>
      <div className="field">
        <label htmlFor="cf-name">
          Full name <span className="req">*</span>
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          placeholder="e.g. Ada Okafor"
          value={values.name}
          onChange={update('name')}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name ? <span className="hint" style={{ color: '#C0392B' }}>{errors.name}</span> : null}
      </div>

      <div className="field">
        <label htmlFor="cf-phone">Phone / WhatsApp</label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          placeholder="e.g. 0803 000 0000"
          value={values.phone}
          onChange={update('phone')}
          aria-invalid={Boolean(errors.phone)}
        />
        {errors.phone ? <span className="hint" style={{ color: '#C0392B' }}>{errors.phone}</span> : null}
      </div>

      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={update('email')}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <span className="hint" style={{ color: '#C0392B' }}>{errors.email}</span> : null}
      </div>

      <div className="field">
        <label htmlFor="cf-interest">What do you need?</label>
        <select id="cf-interest" name="interest" value={values.interest} onChange={update('interest')}>
          <option value="">Select a service (optional)</option>
          {solutions.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Products / Equipment">Products / Equipment supply</option>
          <option value="Other">Something else</option>
        </select>
      </div>

      <div className="field field--full">
        <label htmlFor="cf-message">
          Message <span className="req">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          placeholder="Tell us about your home or business, your appliances, or the challenge you want to solve."
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? (
          <span className="hint" style={{ color: '#C0392B' }}>{errors.message}</span>
        ) : null}
      </div>

      {sent ? (
        <div className="field--full form-status form-status--success" role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>
            Thank you — your enquiry is ready. We&apos;ve opened WhatsApp so you can send it directly. You can
            also reach us any time using the details on this page.
          </span>
        </div>
      ) : null}

      <div className="field--full">
        <Button variant="gold" size="lg" icon={MessageCircle} type="submit">
          Send Enquiry via WhatsApp
        </Button>
        {!compact ? (
          <p className="hint mt-16">
            Prefer email? Write to us and we&apos;ll respond within business hours.
          </p>
        ) : null}
      </div>
    </form>
  );
}
