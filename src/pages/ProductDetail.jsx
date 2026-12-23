import { useState } from 'react';
import { IconAward, IconBuildingWarehouse, IconCheck, IconFlask, IconPackage } from '@tabler/icons-react';
import ShieldCheck from '../components/ShieldCheck.jsx';
import { PRODUCTS, SIZE_GUIDE, findFamily, formatRpm, productPath } from '../data/products.js';
import { SAFETY } from '../data/content.js';
import { Link } from '../router.jsx';
import { Breadcrumbs, Button, CheckList, Eyebrow, IconTile, WhatsAppButton } from '../components/ui.jsx';
import CountUp from '../components/CountUp.jsx';
import Crossfade from '../components/Crossfade.jsx';
import Img from '../components/Img.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { QuoteBanner } from '../sections/company.jsx';

const NAMES = { metal: 'Metal cutting wheel', inox: 'INOX cutting wheel', chop: 'Chop-saw wheel', diamond: 'Diamond blade' };
const headline = (product) => (product.size ? `SPS ${product.size} ${NAMES[product.family].replace(/\b[a-z]/g, (c) => c.toUpperCase())}` : `SPS ${product.name.replace(/\b[a-z]/g, (c) => c.toUpperCase())}`);

const featuresFor = (product) => [
  { icon: IconPackage, title: `Thin ${product.thickness} mm profile`, text: 'Cuts fast with less heat and less waste.', image: 'thin' },
  { icon: ShieldCheck, title: 'Max speed on every wheel', text: `${formatRpm(product.rpm)} RPM marked, so you can match your grinder.`, image: 'speed' },
  { icon: IconAward, title: 'Made to EN 12413', text: 'The European safety standard for cutting wheels.', image: 'standard' },
  { icon: IconBuildingWarehouse, title: 'Made in our own factory', text: 'Pressed and checked in-house before packing.', image: 'pressed' },
].slice(product.family === 'chop' ? 1 : 0);

const specsFor = (product) => (product.rpm ? [
  ['Size', `${product.size} (${product.mm} mm)`], ['Diameter', `${product.mm} mm`], ['Thickness', `${product.thickness} mm`], ['Bore', `${product.bore} mm`],
  ['Max RPM', formatRpm(product.rpm)], ['Max speed', '80 m/s'], ['Safety standard', 'EN 12413'], ['Cuts', product.cuts],
] : [['Cuts', product.cuts], ['Sizes', 'Ask us on WhatsApp']]);

/** Other sizes to pick from. The 14″ wheel belongs to every metal size list. */
function sizesFor({ family }) {
  if (family === 'diamond') return PRODUCTS.filter((p) => p.family === 'diamond');
  const base = family === 'inox' ? 'inox' : 'metal';
  return PRODUCTS.filter((p) => p.family === base || p.family === 'chop');
}

function Options({ product }) {
  const other = product.size && PRODUCTS.find((p) => p.size === product.size && p.family !== product.family);
  const materials = other ? [product, other].toSorted((a) => (a.family === 'inox' ? 1 : -1)) : [];
  const label = (p) => p.size ?? (p.slug.startsWith('turbo') ? 'Turbo' : 'Segmented');
  return (
    <>
      <h2 className="caps">{product.size ? 'Size' : 'Type'}</h2>
      <ul className="options">{sizesFor(product).map((p) => <li key={p.slug}><Link className="chip" to={productPath(p.slug)} aria-current={p === product ? 'page' : undefined}>{label(p)}</Link></li>)}</ul>
      {other && (
        <>
          <h2 className="caps">Material</h2>
          <ul className="options">
            {materials.map((p) => (
              <li key={p.slug}><Link className="chip chip-soft" to={productPath(p.slug)} aria-current={p === product ? 'page' : undefined}>{p === product && <IconCheck size={14} aria-hidden="true" />}{p.family === 'inox' ? 'Stainless steel' : 'Steel'}</Link></li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function ProductPhotos({ product }) {
  const photos = [product.image, ...(product.family === 'metal' ? ['stack', 'on-grinder', 'in-box'] : [])];
  const [photo, setPhoto] = useState(photos[0]);
  return (
    <div className="product-photos">
      <div className="product-stage" data-cutout={photo === product.image || photo === 'stack'}>
        <Crossfade name={photo} alt={`SPS ${product.name}`} eager sizes="(max-width: 800px) 90vw, 471px" />
        {product.rpm && <p><ShieldCheck size={14} aria-hidden="true" />EN 12413 certified</p>}
      </div>
      {photos.length > 1 && <div className="product-thumbs">{photos.map((name, i) => <button key={name} type="button" aria-label={`Show photo ${i + 1}`} aria-pressed={name === photo} onClick={() => setPhoto(name)}><Img name={name} thumb={name === product.image} /></button>)}</div>}
    </div>
  );
}

export default function ProductDetail({ product }) {
  const family = findFamily(product.family);
  const uses = product.family === 'diamond' ? family.uses.filter((u) => u.text.toLowerCase().startsWith(product.slug.split('-')[0])) : family.uses;
  const related = [...PRODUCTS.filter((p) => p !== product && p.family === product.family), ...PRODUCTS.filter((p) => p.family === 'inox' && p.size === product.size && p !== product), ...PRODUCTS.filter((p) => p !== product)];
  const message = `Hello SPS, I need a price for the ${product.name}.`;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs trail={[{ label: 'Products', to: '/products/' }, { label: product.name }]} />
          <div className="product-hero">
            <ProductPhotos product={product} />
            <div className="product-info">
              <p className="product-tags caps"><span>{NAMES[product.family]}</span><span>Made in our factory</span></p>
              <h1>{headline(product)}</h1>
              <p className="lead">{family.intro}</p>
              {product.rpm && <p className="rpm"><CountUp value={product.rpm} /> <span>RPM max</span></p>}
              <hr />
              <Options product={product} />
              {product.rpm && (
                <dl className="quick-specs">
                  <div><dt>Dimensions</dt><dd>{product.mm} × {product.thickness} mm</dd></div><div><dt>Bore</dt><dd>{product.bore} mm</dd></div>
                  <div><dt>Max speed</dt><dd>80 m/s</dd></div><div><dt>Standard</dt><dd>EN 12413</dd></div>
                </dl>
              )}
              <div className="product-actions"><Button to="/contact/" section="quote">Get a quote</Button><WhatsAppButton variant="outline" message={message} /></div>
              <ul className="assurances">{product.rpm && <><li><ShieldCheck size={16} />Safety certified</li><li><IconFlask size={16} />Tested in Germany</li></>}<li><IconBuildingWarehouse size={16} />Made in-house</li></ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container specs">
          <div data-reveal><h2>Specifications</h2><dl className="spec-table">{specsFor(product).map(([term, value]) => <div key={term}><dt>{term}</dt><dd data-hot={term === 'Max RPM'}>{value}</dd></div>)}</dl></div>
          <div data-reveal><h2>Good for</h2><ul className="uses">{uses.map(({ title, text, image }) => <li key={title}><Img name={image} thumb /><span><strong>{title}</strong><small>{text}</small></span></li>)}</ul></div>
        </div>
      </section>
      {product.rpm && (
        <section className="section sand">
          <div className="container">
            <h2 className="mini-head" data-reveal>Why this wheel</h2>
            <ul className="features" data-reveal data-stagger>{featuresFor(product).map(({ icon, title, text, image }) => <li key={title}><span className="feature-photo"><Img name={image} /></span><div><IconTile icon={icon} /><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container"><div className="safety" data-reveal><div className="safety-photo"><Img name="safety" alt="Worker in a face shield and gloves cutting steel" /></div><div className="safety-copy"><div><Eyebrow>Safety & care</Eyebrow><h2>Use it safely, every time.</h2></div><CheckList items={SAFETY} className="pop" /></div></div></div>
      </section>
      {product.rpm && (
        <section className="section sand" id="size-guide">
          <div className="container">
            <header className="section-head" data-reveal><h2>Size guide</h2><p>Always match the wheel’s max RPM to your machine.</p></header>
            <div className="table-wrap" data-reveal>
              <table>
                <thead className="caps"><tr><th scope="col">Size</th><th scope="col">Dimensions (mm)</th><th scope="col">Max RPM</th><th scope="col">Best for</th></tr></thead>
                <tbody>{SIZE_GUIDE.map((s) => <tr key={s.size} data-current={s.size === product.size}><th scope="row"><Img name={s.size === '14″' ? 'chop' : 'wheel'} thumb />{s.size}</th><td>{s.mm} × {s.thickness} × {s.bore}</td><td>{formatRpm(s.rpm)}</td><td>{s.bestFor}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container"><h2 className="related-head" data-reveal>You may also need</h2><div className="grid-4" data-reveal data-stagger>{[...new Set(related)].slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} />)}</div></div>
      </section>
      <QuoteBanner />
    </>
  );
}
