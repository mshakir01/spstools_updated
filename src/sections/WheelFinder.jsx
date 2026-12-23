import { useEffect, useRef, useState } from 'react';
import { IconBrandWhatsapp } from '@tabler/icons-react';
import { PRODUCTS, SIZE_GUIDE, productPath } from '../data/products.js';
import { whatsapp } from '../data/site.js';
import { Button, ExternalLink, SectionHead, TextLink } from '../components/ui.jsx';
import CountUp from '../components/CountUp.jsx';
import Crossfade from '../components/Crossfade.jsx';
import Img from '../components/Img.jsx';

const MATERIALS = [
  { id: 'steel', name: 'Steel', note: 'Iron, mild steel, bars', image: 'family-metal' },
  { id: 'inox', name: 'Stainless steel', note: 'INOX sheet & pipe', image: 'family-inox' },
];
const SKELETON_MS = 300;

const findWheel = (size, material) =>
  PRODUCTS.find((p) => p.size === size && (material === 'inox' ? p.family === 'inox' : p.family !== 'inox'));

export default function WheelFinder() {
  const [size, setSize] = useState('7″');
  const [material, setMaterial] = useState('steel');
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (nextSize, nextMaterial) => {
    // INOX wheels come in 5″ and 7″ only, so larger sizes go back to steel.
    setSize(nextSize);
    setMaterial(findWheel(nextSize, nextMaterial) ? nextMaterial : 'steel');
    setLoading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLoading(false), SKELETON_MS);
  };

  const wheel = findWheel(size, material);
  const materialName = material === 'inox' ? 'Stainless steel' : 'Steel';

  return (
    <section className="section" id="wheel-finder">
      <div className="container">
        <SectionHead eyebrow="Wheel finder" title="Find the right" accent="cut." text="Two quick choices — we’ll show your wheel and its safe speed." />
        <div className="finder" data-reveal>
          <div className="finder-choices">
            <fieldset>
              <legend className="caps">1 · Size</legend>
              <div className="size-options">
                {SIZE_GUIDE.map((option) => (
                  <label key={option.size}>
                    <input type="radio" name="size" checked={size === option.size} onChange={() => choose(option.size, material)} />
                    <Img name={option.size === '14″' ? 'chop' : 'wheel'} thumb /><span>{option.size}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="caps">2 · Material</legend>
              {MATERIALS.map(({ id, name, note, image }) => {
                const available = Boolean(findWheel(size, id));
                return (
                  <label key={id} className="material-option">
                    <input type="radio" name="material" checked={material === id} disabled={!available} onChange={() => choose(size, id)} />
                    <Img name={image} thumb /><span><strong>{name}</strong><small>{available ? note : 'In 5″ and 7″ only'}</small></span><i />
                  </label>
                );
              })}
            </fieldset>
            <ExternalLink className="finder-help" href={whatsapp('Hello SPS, which wheel do I need?')}><IconBrandWhatsapp size={16} aria-hidden="true" /><span>Not sure? <b>Ask us on WhatsApp</b></span></ExternalLink>
          </div>
          <div className="finder-wheel">
            <Crossfade name={wheel.image} alt={`SPS ${wheel.name}`} sizes="385px" />
            <p>{size} · {wheel.mm} mm · {materialName}</p>
          </div>
          <div className="finder-result" data-loading={loading} aria-live="polite" aria-busy={loading}>
            <p className="caps">Your wheel</p>
            <p className="rpm"><CountUp value={wheel.rpm} duration={600} /> <span>RPM max</span></p>
            <p className="finder-note">Safe top speed marked on every wheel.</p>
            <dl className="finder-specs">
              <div><dt>Dimensions</dt><dd>{wheel.dimensions}</dd></div>
              <div><dt>Max speed</dt><dd>80 m/s</dd></div>
              <div><dt>Standard</dt><dd>EN 12413</dd></div>
            </dl>
            <Button href={whatsapp(`Hello SPS, I need a price for the ${wheel.name} for ${materialName.toLowerCase()}.`)}>Ask about {size} wheels</Button>
            <TextLink to={productPath(wheel.slug)} size={14}>Full specifications</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
