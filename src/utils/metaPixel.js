/* ============================================================
   Analytics helpers — Meta (Facebook) Pixel

   The pixel base code lives in index.html (ID 1182864500993011) and fires
   the first PageView on a full page load. This module adds the standard
   events for the client-side routed pages plus meaningful custom events.

   Every helper no-ops when the pixel is blocked or has not loaded yet, and
   never throws. Each event carries a unique eventID for de-duplication and
   the anonymous visitor_id/session_id + attribution from tracking.js.

   PRIVACY: never pass customer data to the pixel — no names, phone numbers,
   email addresses or enquiry message contents.
   ============================================================ */

import { buildPageContext, getMetaBrowserIds, newEventId, dropEmpty } from './tracking';

/** True when the Meta Pixel is present (base code or queue shim). */
const canTrack = () => typeof window !== 'undefined' && typeof window.fbq === 'function';

/** Shared context for a Meta event (page identity, ids, attribution, _fbp/_fbc). */
const metaContext = (extra = {}, pathname) =>
  dropEmpty({ ...buildPageContext(pathname), ...getMetaBrowserIds(), ...extra });

function send(method, eventName, parameters, eventID) {
  if (!eventName || !canTrack()) return false;
  try {
    window.fbq(method, eventName, parameters || {}, { eventID: eventID || newEventId() });
    return true;
  } catch {
    return false;
  }
}

/** Send a Meta standard event. */
export function trackMetaEvent(eventName, parameters, eventID) {
  return send('track', eventName, parameters, eventID);
}

/** Send a Meta custom event (non-standard action names). */
export function trackMetaCustomEvent(eventName, parameters, eventID) {
  return send('trackCustom', eventName, parameters, eventID);
}

/* ---------- Navigation ---------- */

/**
 * PageView for client-side route changes. The initial page load is already
 * covered by the base code in index.html, so callers must only use this for
 * in-app navigation (never on first render) to avoid double counting.
 */
export function trackMetaPageView(pathname) {
  return trackMetaEvent('PageView', metaContext({}, pathname));
}

/* ---------- Content ---------- */

/**
 * ViewContent for a solution or product page.
 * Only public page/solution titles are sent — never customer data.
 */
export function trackMetaViewContent({ contentName, contentCategory, contentType = 'solution' } = {}) {
  return trackMetaEvent(
    'ViewContent',
    metaContext(
      dropEmpty({
        content_type: contentType,
        content_name: contentName,
        content_category: contentCategory,
      })
    )
  );
}

/** A blog article was opened. */
export function trackMetaBlogView({ slug, title, category } = {}) {
  return trackMetaCustomEvent(
    'BlogView',
    metaContext(
      dropEmpty({
        content_type: 'blog',
        content_name: title,
        content_category: category,
        content_id: slug,
      })
    )
  );
}

/* ---------- Conversions ---------- */

/** A WhatsApp enquiry button was clicked. */
export function trackMetaContact() {
  return trackMetaEvent('Contact', metaContext());
}

/** The visitor first interacted with the contact form. */
export function trackMetaFormStart() {
  return trackMetaCustomEvent('FormStart', metaContext({ form_name: 'contact_enquiry' }));
}

/** The contact form was submitted (validated or not). */
export function trackMetaFormSubmit() {
  return trackMetaCustomEvent('FormSubmit', metaContext({ form_name: 'contact_enquiry' }));
}

/** A "request a quote" CTA was clicked. */
export function trackMetaRequestQuote() {
  return trackMetaCustomEvent('RequestQuote', metaContext({ content_type: 'product' }));
}

/** A "request a consultation" CTA was clicked. */
export function trackMetaRequestConsultation() {
  return trackMetaCustomEvent('RequestConsultation', metaContext({ content_type: 'solution' }));
}

/**
 * The contact form passed validation and initiated the WhatsApp handoff.
 * This is NOT a confirmed WhatsApp message or a sale — it measures the
 * website-side handoff only. No form data is included.
 */
export function trackMetaLead() {
  return trackMetaEvent('Lead', metaContext());
}
