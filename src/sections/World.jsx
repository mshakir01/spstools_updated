import { useState } from 'react';
import { OFFICES } from '../data/content.js';
import { MAP_SHAPES } from '../data/mapShapes.js';
import { mapLink } from '../data/site.js';
import { SectionHead, TextLink } from '../components/ui.jsx';
import { imageUrl } from '../components/Img.jsx';

/** Pin position, halo size and dot size, in map units. */
const PINS = { pk: [412, 140, 20, 8], ae: [262, 236, 14, 6], cn: [775, 190, 14, 6], id: [690, 498, 14, 6] };
/** Lines from the head office to each other office. */
const ROUTES = { ae: 'M412 140C362 73.3 312 105.3 262 236', cn: 'M412 140C533 73.3 654 90 775 190', id: 'M412 140C504.7 73.3 597.3 192.7 690 498' };
const HOME = 'pk';

const MapImage = ({ name, ...rest }) => <image href={imageUrl(name)} y="-50" width="1248" height="702" {...rest} />;

export default function World() {
  // Pointing at a country, its label or its card highlights all three. Pakistan is the resting state.
  const [active, setActive] = useState(HOME);
  const link = (id) => ({ 'data-active': id === active, onPointerEnter: () => setActive(id) });
  const reset = (event) => event.pointerType === 'mouse' && setActive(HOME);

  return (
    <section className="section sand" id="worldwide">
      <div className="container">
        <SectionHead eyebrow="SPS around the world" title="Four countries. One trusted" accent="name." text="From our home in Swat, Pakistan to offices in Dubai, Yiwu and Jakarta — wherever you are, SPS is close by." />
        <div onPointerLeave={reset}>
          <div className="world" data-reveal>
            <svg viewBox="0 0 1248 600" role="img" aria-label="Map showing SPS offices in Pakistan, the UAE, China and Indonesia">
              <MapImage name="map" />
              {OFFICES.map(({ id }) => <MapImage key={id} name={`map-${id}`} className="country" />)}
              {OFFICES.map(({ id }) => <MapImage key={id} name={`map-${id}-on`} className="country-on" data-active={id === active} />)}
              <mask id="route-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1248" height="600">{Object.entries(ROUTES).map(([id, d]) => <path key={id} d={d} pathLength="1" />)}</mask>
              <g className="routes" mask="url(#route-mask)">{Object.entries(ROUTES).map(([id, d]) => <path key={id} d={d} data-active={id === active} />)}</g>
              {OFFICES.map(({ id }) => {
                const [x, y, halo, dot] = PINS[id];
                return <g key={id} className="pin" data-active={id === active}><circle cx={x} cy={y} r={halo} /><circle cx={x} cy={y} r={dot - 1.5} /></g>;
              })}
              {OFFICES.map(({ id }) => <g key={id} className="country-area" {...link(id)}><path d={MAP_SHAPES[id]} /><circle cx={PINS[id][0]} cy={PINS[id][1]} r="26" /></g>)}
            </svg>
            {OFFICES.map(({ id, country, pin, role }) => <p key={id} className={`map-label map-label-${id}`} aria-hidden="true" {...link(id)}><b className="caps">{country}</b><strong>{pin}</strong><small>{role}</small></p>)}
          </div>
          <ul className="grid-4 offices" data-reveal data-stagger>
            {OFFICES.map(({ id, country, city, company, address }) => (
              <li key={id} className="office" onFocus={() => setActive(id)} {...link(id)}>
                <p className="caps">{country}</p><h3>{city}</h3><strong>{company}</strong><address>{address}</address>
                <TextLink icon="out" href={mapLink(`${company}, ${address}, ${country}`)} aria-label={`View ${city} on map`}>View on map</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
