// Change SITE_URL to the live domain before launch.
// It feeds canonical links, social previews, structured data and the sitemap.
export const SITE_URL = 'https://www.example.com';

export const PHONE = '0345 6222299';
export const PHONE_INTL = '+923456222299';

/** Turns a local number such as "0345 6222299" into a WhatsApp link. */
export function whatsapp(message = 'Hello SPS, I have a question about your blades.', phone = PHONE) {
  const digits = phone.replace(/\D/g, '').replace(/^0/, '92');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const tel = (phone) => `tel:${phone.replace(/\D/g, '').replace(/^0/, '+92')}`;

export const mapLink = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  { label: 'Products', to: '/products/' },
  { label: 'Wheel finder', to: '/products/', section: 'wheel-finder' },
  { label: 'Worldwide', to: '/about/', section: 'worldwide' },
  { label: 'Contact', to: '/contact/' },
];
