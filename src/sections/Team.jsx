import { useRef } from 'react';
import { IconBuildingWarehouse, IconMapPin, IconPackage, IconWorld } from '@tabler/icons-react';
import { TEAM } from '../data/content.js';
import { PHONE, tel } from '../data/site.js';
import { useAutoSlide } from '../hooks/useAutoSlide.js';
import { Eyebrow, IconTile, SectionHead, WhatsAppButton } from '../components/ui.jsx';
import Img from '../components/Img.jsx';

const FACTS = [
  [IconBuildingWarehouse, 'Company', 'SPS Global Trading LLP'], [IconMapPin, 'Based in', 'Barikot, Swat · Pakistan'],
  [IconPackage, 'We make', 'Cutting wheels · Diamond blades'], [IconWorld, 'We serve', 'Pakistan · UAE · China · Indonesia'],
];
const FIRST = 2; // the design opens on the middle person
const COPIES = [0, 1, 2, 3]; // repeated so the row never ends and keeps its up and down rhythm

export default function Team() {
  const frame = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  useAutoSlide(frame, track, bar, TEAM.length, FIRST);

  return (
    <section className="section" id="team">
      <div className="container">
        <SectionHead eyebrow="Our people" title="The team behind" accent="SPS." text="The people who make your blades, pack your order and answer your WhatsApp." />
        <article className="founder" data-reveal>
          <div className="founder-photo"><Img name="amir" alt="Amir Zeb Khan" /><p className="caps">Founder & owner</p></div>
          <div className="founder-copy">
            <Eyebrow>Meet our founder</Eyebrow>
            <div><h3>Amir Zeb Khan</h3><p>Owner, SPS Global Trading LLP</p></div>
            <dl>{FACTS.map(([Icon, term, value]) => <div key={term}><IconTile icon={Icon} size={18} /><span><dt>{term}</dt><dd>{value}</dd></span></div>)}</dl>
            <div className="founder-contact"><p><small>WhatsApp & call</small><a href={tel(PHONE)}>{PHONE}</a></p><WhatsAppButton variant="navy" /></div>
          </div>
        </article>
        <div className="team">
          <div className="team-head"><h3>Meet the team</h3><p>Drag to see everyone →</p></div>
          <div className="team-frame" ref={frame} tabIndex={0} role="group" aria-label="Team members. Use the arrow keys to move.">
            <ul className="team-track" ref={track}>
              {COPIES.flatMap((copy) => TEAM.map(({ name, role, image }) => (
                <li key={`${copy}-${name}`} className="member" aria-hidden={copy > 0 || undefined}><div><Img name={image} alt={copy ? '' : name} /></div><strong>{name}</strong><small>{role}</small></li>
              )))}
            </ul>
          </div>
          <div className="team-bar" aria-hidden="true"><i ref={bar} /></div>
        </div>
      </div>
    </section>
  );
}
