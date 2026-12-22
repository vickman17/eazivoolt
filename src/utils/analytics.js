/* ============================================================
   Analytics helpers (Google Analytics 4)

   The Google tag itself is loaded once in index.html (G-45DKH0JCH5,
   with send_page_view:false so this module owns every page_view).
   Every helper no-ops when the tag has not loaded (blocked, offline or
   still loading), and never throws.

   All events are enriched with shared context (page name/title/url/path,
   anonymous visitor_id/session_id and campaign attribution) from
   src/utils/tracking.js.

   PRIVACY: never pass customer data to GA4. No names, phone numbers,
   email addresses, message contents or other personal information may
   be sent as event parameters.
   ============================================================ */

import { buildPageContext, newEventId, dropEmpty } from './tracking';

/** True when the GA4 tag is present and ready to receive events. */
const canTrack = () => typeof window !== 'undefined' && typeof window.gtag === 'function';

/** Merge shared page context with event-specific parameters. */
const withContext = (extra = {}, pathname) =>
  dropEmpty({ ...buildPageContext(pathname), ...extra });

/**
 * Send a custom GA4 event. Returns true when the event was sent.
 * Silently no-ops when Analytics is unavailable. A unique event_id is
 * attached for traceability / de-duplication.
 */
export function trackEvent(eventName, parameters = {}) {
  if (!eventName || !canTrack()) return false;
  try {
    window.gtag('event', eventName, {
      ...parameters,
      event_id: parameters.event_id || newEventId(),
    });
    return true;
  } catch {
    return false;
  }
}

/* ---------- Navigation ---------- */

/** A page was viewed (GA4 standard name). Fired for the load and every route change. */
export function trackPageView(pathname) {
  return trackEvent('page_view', withContext({}, pathname));
}

/* ---------- Content ---------- */

/** A solution / content page was viewed. */
export function trackViewContent({ contentName, contentCategory, contentType = 'solution' } = {}) {
  return trackEvent(
    'view_content',
    withContext(
      dropEmpty({
        content_type: contentType,
        content_name: contentName,
        content_category: contentCategory,
      })
    )
  );
}

/** The products catalogue was viewed. */
export function trackProductView({ contentName, contentCategory } = {}) {
  return trackEvent(
    'product_view',
    withContext(
      dropEmpty({
        content_type: 'product_listing',
        content_name: contentName,
        content_category: contentCategory,
      })
    )
  );
}

/** A blog article was opened. */
export function trackBlogView({ slug, title, category } = {}) {
  return trackEvent(
    'blog_view',
    withContext(
      dropEmpty({
        content_type: 'blog',
        content_name: title,
        content_category: category,
        content_id: slug,
      })
    )
  );
}

/** The blog listing page was viewed (kept distinct from article views). */
export function trackBlogListView() {
  return trackEvent('blog_list_view', withContext({ content_type: 'blog_listing' }));
}

/* ---------- Conversions ---------- */

/**
 * A WhatsApp button was clicked.
 * @param {string} buttonLocation where the button sits, e.g. 'homepage',
 *   'product_page', 'contact_page', 'header', 'footer'.
 */
export function trackWhatsAppClick(buttonLocation) {
  return trackEvent(
    'whatsapp_click',
    withContext(dropEmpty({ button_location: buttonLocation || 'unknown' }))
  );
}

/** A "request a quote" WhatsApp CTA was clicked. */
export function trackRequestQuote(buttonLocation) {
  return trackEvent('request_quote', withContext(dropEmpty({ button_location: buttonLocation })));
}

/** A "request a consultation" WhatsApp CTA was clicked. */
export function trackRequestConsultation(buttonLocation) {
  return trackEvent(
    'request_consultation',
    withContext(dropEmpty({ button_location: buttonLocation }))
  );
}

/** The visitor first interacted with the contact form. */
export function trackFormStart() {
  return trackEvent('form_start', withContext({ form_name: 'contact_enquiry' }));
}

/** The contact form was submitted (validated or not). */
export function trackFormSubmit() {
  return trackEvent('form_submit', withContext({ form_name: 'contact_enquiry' }));
}

/**
 * A valid website enquiry was accepted and handed off to WhatsApp.
 * This is NOT proof that the customer sent the WhatsApp message — it
 * measures the website-side handoff only. No form data is included.
 */
export function trackContactEnquiry() {
  return trackEvent(
    'generate_lead',
    withContext({ currency: 'NGN', method: 'website_contact_form' })
  );
}
