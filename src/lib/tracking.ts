/* Ad pixel events and the WhatsApp hand-off.
 * The pixels themselves load from index.html when VITE_META_PIXEL_ID / VITE_TIKTOK_PIXEL_ID are set;
 * without them every call here is a no-op.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

export const WHATSAPP_NUMBER = '38349257164';

/** Someone opened WhatsApp or tapped a phone number or email. */
export const trackContact = (channel: 'whatsapp' | 'phone' | 'email') => {
  window.fbq?.('track', 'Contact', { channel });
  window.ttq?.track('Contact', { channel });
};

/** Someone submitted the quote form. */
export const trackLead = (product: string) => {
  window.fbq?.('track', 'Lead', { content_name: product });
  window.ttq?.track('SubmitForm', { content_name: product });
};

/** utm_campaign from the ad link, so the WhatsApp message says which ad brought the lead. */
export const adSource = () => {
  try {
    return new URLSearchParams(window.location.search).get('utm_campaign') ?? '';
  } catch {
    return '';
  }
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** One listener for every tel:, mailto: and WhatsApp link on the site. */
export const listenForContactClicks = () => {
  document.addEventListener('click', (e) => {
    const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? '';
    if (href.startsWith('tel:')) trackContact('phone');
    else if (href.startsWith('mailto:')) trackContact('email');
    else if (href.includes('wa.me/')) trackContact('whatsapp');
  });
};
