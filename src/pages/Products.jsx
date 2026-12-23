import { useDeferredValue, useState } from 'react';
import { IconSearch } from '@tabler/icons-react';
import { FAMILIES, PRODUCTS } from '../data/products.js';
import { PageHero, WhatsAppButton } from '../components/ui.jsx';
import ProductCard from '../components/ProductCard.jsx';
import BladeFamilies from '../sections/BladeFamilies.jsx';
import WheelFinder from '../sections/WheelFinder.jsx';
import { QuoteBanner } from '../sections/company.jsx';

const SORTS = {
  size: { label: 'Size', compare: () => 0 }, // the list is already in size order
  speed: { label: 'Max RPM', compare: (a, b) => (b.rpm ?? 0) - (a.rpm ?? 0) },
  name: { label: 'Name', compare: (a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }) },
};

export default function Products() {
  const [family, setFamily] = useState('all');
  const [sort, setSort] = useState('size');
  const [query, setQuery] = useState('');
  const search = useDeferredValue(query.trim().toLowerCase());

  const results = PRODUCTS
    .filter((p) => family === 'all' || p.family === family)
    .filter((p) => `${p.name} ${p.cuts} ${p.dimensions ?? ''}`.toLowerCase().includes(search))
    .sort(SORTS[sort].compare);

  const reset = () => { setFamily('all'); setQuery(''); };

  return (
    <>
      <PageHero crumb="Products" title="Cutting blades for every" accent="job."
        text="Metal and INOX cutting wheels, diamond blades and 14″ chop-saw wheels — made in our own factory." />
      <section className="section"><div className="container"><h2 className="sr-only">Shop by family</h2><BladeFamilies /></div></section>
      <section className="section paper" id="all-products">
        <div className="container">
          <div className="list-head">
            <h2>All products</h2>
            <p aria-live="polite">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
            <label className="search"><span className="sr-only">Search blades</span><IconSearch size={18} aria-hidden="true" />
              <input id="search" type="search" maxLength={40} placeholder="Search blades" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
            <label className="sort"><span>Sort:</span> <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(SORTS).map(([id, { label }]) => <option key={id} value={id}>{label}</option>)}</select></label>
          </div>
          <div className="chips" role="group" aria-label="Filter products">
            {[{ id: 'all', tag: 'All' }, ...FAMILIES].map(({ id, tag, filter = tag }) => (
              <button key={id} type="button" className="chip" aria-pressed={family === id} onClick={() => setFamily(id)}>{filter}</button>
            ))}
          </div>
          <div className="product-results">
            {results.length > 0 ? (
              <div className="grid-4 fade-in" key={`${family}-${sort}-${search}`}>{results.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
            ) : (
              <div className="empty fade-in">
                <h3>No blades match your search</h3><p>Try another size or material, or ask us directly.</p>
                <div className="actions"><button type="button" className="btn btn-outline btn-plain" onClick={reset}>Show all blades</button><WhatsAppButton>Ask on WhatsApp</WhatsAppButton></div>
              </div>
            )}
          </div>
        </div>
      </section>
      <WheelFinder />
      <QuoteBanner />
    </>
  );
}
