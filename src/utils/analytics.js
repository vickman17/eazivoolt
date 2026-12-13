/* ============================================================
   Analytics helpers (Google Analytics 4)

   The Google tag itself is loaded once in index.html (G-45DKH0JCH5).
   This module only sends events to it, and never breaks the UI if the
   tag has not loaded (blocked, offline or still loading).

   PRIVACY: never pass customer data to GA4. No names, phone numbers,
   email addresses, message contents or other personal information may
   be sent as event parameters.
   ============================================================ */

/** True when the GA4 tag is present and ready to receive events. */
const canTrack = () => typeof window !== 'undefined' && typeof window.gtag === 'function';

/**
 * Send a custom GA4 event. Returns true when the event was sent.
 * Silently no-ops when Analytics is unavailable.
 */
export function trackEvent(eventName, parameters = {}) {
  if (!eventName || !canTrack()) return false;
  try {
    window.gtag('event', eventName, parameters);
    return true;
  } catch {
    return false;
  }
}

/**
 * A valid website enquiry was accepted and handed off to WhatsApp.
 * This is NOT proof that the customer sent the WhatsApp message — it
 * measures the website-side handoff only. No form data is included.
 */
export function trackContactEnquiry() {
  return trackEvent('generate_lead', {
    currency: 'NGN',
    method: 'website_contact_form',
  });
}

/**
 * A WhatsApp link/button was clicked.
 * @param {string} buttonLocation where the button sits, e.g. 'homepage',
 *   'product_page', 'contact_page', 'header', 'footer'.
 */
export function trackWhatsAppClick(buttonLocation) {
  return trackEvent('whatsapp_click', {
    button_location: buttonLocation || 'unknown',
  });
}
