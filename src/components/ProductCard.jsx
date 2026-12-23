import { findFamily, formatRpm, productPath } from '../data/products.js';
import { Link } from '../router.jsx';
import { SwapIcon } from './ui.jsx';
import Img from './Img.jsx';

export default function ProductCard({ product }) {
  return (
    <Link to={productPath(product.slug)} className="product-card" data-swap>
      <span className="product-photo"><small className="caps tag">{findFamily(product.family).tag}</small><Img name={product.image} sizes="190px" /></span>
      <span className="product-copy">
        <strong>{product.name}</strong>
        <span>{product.dimensions ?? `For ${product.cuts.toLowerCase().replace(' and ', ' & ')}`}</span>
        <span className="product-end"><small>{product.rpm ? `Max ${formatRpm(product.rpm)} RPM` : 'Ask for sizes'}</small><b>Details<SwapIcon name="out" size={16} /></b></span>
      </span>
    </Link>
  );
}
