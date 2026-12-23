import { FAMILIES } from './products.js';

export const LIMITS = { name: 60, phone: 20, city: 60, message: 800 };
const FIELDS = ['name', 'phone', 'city', 'product', 'message', 'website'];

/** Removes hidden control characters, trims, and cuts text to its limit. */
export function cleanForm(formData) {
  return Object.fromEntries(FIELDS.map((field) => {
    const value = String(formData.get(field) ?? '').replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, '');
    return [field, value.trim().slice(0, LIMITS[field] ?? 60)];
  }));
}

export function validate({ name, phone, city, product, message }) {
  const errors = {};
  if (name.length < 2) errors.name = 'Enter your full name.';
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 10 || digits.length > 15) errors.phone = 'Enter a phone number, such as 0300 1234567.';
  if (city.length < 2) errors.city = 'Enter your city.';
  if (!FAMILIES.some((f) => f.name === product)) errors.product = 'Choose a product.';
  if (message.length < 5) errors.message = 'Tell us the sizes and quantities you need.';
  return errors;
}

export const buildMessage = ({ name, phone, city, product, message }) =>
  `Hello SPS, I would like a quote.\n\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nProduct: ${product}\n\n${message}`;
