import { SITE_URL, PHONE_INTL } from './site.js';
import { FAQ } from './content.js';
import { PRODUCTS, findFamily, findProduct, formatRpm, productPath } from './products.js';

const PAGES = {
  '/': {
    title: 'SPS Cutting Wheels & Diamond Blades | Made in Pakistan',
    description: 'Metal and INOX cutting wheels, diamond blades and 14″ chop-saw wheels from our own factory in Swat. EN 12413 certified and delivered across Pakistan and worldwide.',
  },
  '/about/': {
    name: 'About us',
    title: 'About SPS | Cutting Wheel Factory in Swat, Pakistan',
    description: 'Meet the team and factory behind SPS cutting wheels and diamond blades, with offices in Pakistan, the UAE, China and Indonesia.',
  },
  '/products/': {
    name: 'Products',
    title: 'Cutting Wheels, INOX Wheels & Diamond Blades | SPS',
    description: 'See every SPS blade from 5″ to 14″ with sizes and safe top speeds, and use the wheel finder to match one to your grinder.',
  },
  '/contact/': {
    name: 'Contact',
    title: 'Contact SPS | Prices, Stock & Distributors',
    description: 'Ask SPS about prices, stock, sizes or becoming a distributor. Message 0345 6222299 on WhatsApp or find a sales point near you.',
  },
};

const NOT_FOUND = { title: 'Page not found | SPS', description: 'This page does not exist.', noindex: true };

export const ROUTES = [...Object.keys(PAGES), ...PRODUCTS.map((p) => productPath(p.slug))];
export const productSlug = (path) => path.match(/^\/products\/([a-z0-9-]+)\/$/)?.[1];

export function getMeta(path) {
  if (PAGES[path]) return { ...PAGES[path], path };
  const product = findProduct(productSlug(path));
  if (!product) return { ...NOT_FOUND, path };
  const specs = product.rpm ? `${product.dimensions}, max ${formatRpm(product.rpm)} RPM.` : 'Ask us for sizes.';
  return {
    path, product, name: product.name,
    title: `${product.name} | SPS`,
    description: `${product.name} for ${product.cuts.toLowerCase()}. ${specs} Made in the SPS factory in Pakistan.`,
  };
}

/** Structured data that helps search engines understand each page. */
export function getSchema(meta) {
  const url = SITE_URL + meta.path;
  const schema = [];
  if (meta.path === '/') {
    schema.push(
      {
        '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'SPS Global Trading LLP', alternateName: ['SPS', 'Super Power Steel'],
        url: SITE_URL, logo: `${SITE_URL}/favicon.png`, telephone: PHONE_INTL,
        address: { '@type': 'PostalAddress', streetAddress: 'SPS Building, Office No. 1, New Landakai Bazar', addressLocality: 'Barikot, Swat', addressCountry: 'PK' },
      },
      { '@type': 'WebSite', name: 'SPS', url: SITE_URL, publisher: { '@id': `${SITE_URL}/#org` } },
    );
  } else if (!meta.noindex) {
    const crumbs = [['Home', '/'], ...(meta.product ? [['Products', '/products/']] : []), [meta.name, meta.path]];
    schema.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
    });
  }
  if (meta.product) {
    const { product } = meta;
    schema.push({
      '@type': 'Product', name: `SPS ${product.name}`, description: meta.description, url,
      image: `${SITE_URL}/img/${product.image}.webp`, brand: { '@type': 'Brand', name: 'SPS' }, category: findFamily(product.family).name,
      ...(product.rpm && {
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Dimensions', value: product.dimensions },
          { '@type': 'PropertyValue', name: 'Max speed', value: `${formatRpm(product.rpm)} RPM` },
        ],
      }),
    });
  }
  if (meta.path === '/contact/') {
    schema.push({
      '@type': 'FAQPage',
      mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': schema };
}
