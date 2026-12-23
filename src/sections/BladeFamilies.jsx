import { FAMILIES, productPath } from '../data/products.js';
import { Link } from '../router.jsx';
import { SwapIcon } from '../components/ui.jsx';
import Img from '../components/Img.jsx';

export default function BladeFamilies() {
  return (
    <div className="families" data-reveal="cards" data-stagger>
      {FAMILIES.map(({ id, name, purpose, note, photo, image, lead }) => (
        <Link key={id} to={productPath(lead)} className={`family family-${id}`} data-swap>
          <span className="family-photo"><Img name={photo} sizes="(max-width: 800px) 100vw, 612px" /></span>
          <span className="family-blade"><Img name={image} sizes="330px" /><i className="family-shine" /></span>
          <span className="family-copy"><small className="caps">{purpose}</small><strong>{name}</strong><span>{note}</span></span>
          <span className="family-go"><SwapIcon name="out" size={20} /></span>
        </Link>
      ))}
    </div>
  );
}
