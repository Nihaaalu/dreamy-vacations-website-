export const WHATSAPP_CONTACT_NUMBER = '919902960484';
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_CONTACT_NUMBER}`;

const BASE_ENQUIRY_MESSAGE =
  'Hello 👋🏻 Dreamy Vacations,\n\nI would like to enquire about room availability and booking.';

export const WHATSAPP_MESSAGES = {
  couples: `${BASE_ENQUIRY_MESSAGE}\n\nRoom Type: Couple Room / Package`,
  families: `${BASE_ENQUIRY_MESSAGE}\n\nRoom Type: Family Room / Package`,
  'group-booking': `${BASE_ENQUIRY_MESSAGE}\n\nBooking Type: Family Room / Package`,
  default: BASE_ENQUIRY_MESSAGE,
} as const;

export function normalizeWhatsAppPathname(pathname?: string): string {
  const rawPath =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const cleanPath = rawPath.split(/[?#]/)[0].trim().replace(/\/+$/, '').toLowerCase();
  return cleanPath || '/';
}

export function getWhatsAppEnquiryMessage(pathname?: string): string {
  const normalizedPath = normalizeWhatsAppPathname(pathname);

  if (normalizedPath === '/rooms/couples') {
    return WHATSAPP_MESSAGES.couples;
  }

  if (normalizedPath === '/rooms/families') {
    return WHATSAPP_MESSAGES.families;
  }

  if (normalizedPath === '/rooms/group-booking') {
    return WHATSAPP_MESSAGES['group-booking'];
  }

  return WHATSAPP_MESSAGES.default;
}

export function getWhatsAppEnquiryUrl(pathname?: string): string {
  const message = getWhatsAppEnquiryMessage(pathname);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
