/* ============================================================
   Analytics helpers — Meta (Facebook) Pixel

   The pixel base code lives in index.html (ID 1182864500993011) and fires
   the first PageView on a full page load. This module adds the standard
   events for the client-side routed pages.

   Every helper no-ops when the pixel is blocked or has not loaded yet, and
   never throws. PRIVACY: never pass customer data to the pixel — no names,
   phone numbers, email addresses or enquiry message contents.
   ============================================================ */

/** True when the Meta Pixel is present (base code or queue shim). */
const canTrack = () => typeof window !== 'undefined' && typeof window.fbq === 'function';

/**
 * Send a Meta standard event. Returns true when the event was queued/sent.
 */
export function trackMetaEvent(eventName, parameters) {
  if (!eventName || !canTrack()) return false;
  try {
    if (parameters) {
      window.fbq('track', eventName, parameters);
    } else {
      window.fbq('track', eventName);
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * PageView for client-side route changes. The initial page load is already
 * covered by the base code in index.html, so callers must only use this for
 * in-app navigation (never on first render) to avoid double counting.
 */
export function trackMetaPageView() {
  return trackMetaEvent('PageView');
}

/**
 * ViewContent for a product or solution page.
 * Only public page/solution titles are sent — never customer data.
 */
export function trackMetaViewContent({ contentName, contentCategory, contentType = 'product' }) {
  const parameters = { content_type: contentType };
  if (contentName) parameters.content_name = contentName;
  if (contentCategory) parameters.content_category = contentCategory;
  return trackMetaEvent('ViewContent', parameters);
}

/** A WhatsApp enquiry button was clicked. */
export function trackMetaContact() {
  return trackMetaEvent('Contact');
}

/**
 * The contact form passed validation and initiated the WhatsApp handoff.
 * This is NOT a confirmed WhatsApp message or a sale — it measures the
 * website-side handoff only. No form data is included.
 */
export function trackMetaLead() {
  return trackMetaEvent('Lead');
}
