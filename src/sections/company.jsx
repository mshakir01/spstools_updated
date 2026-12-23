import { IconAward, IconBrandWhatsapp, IconCheck, IconFlask } from '@tabler/icons-react';
import ShieldCheck from '../components/ShieldCheck.jsx';
import { FACTORY_STEPS } from '../data/content.js';
import { Button, Eyebrow, IconTile, SectionHead, WhatsAppButton } from '../components/ui.jsx';
import CountUp from '../components/CountUp.jsx';
import Img from '../components/Img.jsx';

const REASONS = [
  [ShieldCheck, 'Safe in your hands', 'Our cutting wheels meet European safety standards.'],
  [IconAward, 'Same quality, every time', 'Every batch is checked, so your next order matches your last.'],
  [IconFlask, 'Tested in Germany', 'An independent lab tests our products — not just our own word.'],
  [IconBrandWhatsapp, 'Real people, quick answers', 'Message us on WhatsApp and talk to our team directly.'],
];
const CERTIFICATES = [['EN 12413', 'Safety standard'], ['ISO 9001:2015', 'Quality system'], ['MPA Hannover', 'Independent lab']];

export function WhySps() {
  return (
    <section className="section sand">
      <div className="container">
        <SectionHead eyebrow="Why SPS" title="Why people choose" accent="SPS." text="Simple reasons workshops, builders and shop owners keep coming back." />
        <div className="why">
          <figure className="photo why-photo" data-reveal="photo">
            <Img name="port" alt="Cartons being loaded into a shipping container" sizes="(max-width: 800px) 100vw, 612px" />
            <figcaption><strong><CountUp value={4} /></strong>countries with SPS offices — Pakistan, UAE, China and Indonesia.</figcaption>
          </figure>
          <ul className="reasons" data-reveal data-stagger>
            {REASONS.map(([Icon, title, text]) => <li key={title}><IconTile icon={Icon} size={26} /><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </div>
        <div className="certificates" data-reveal data-stagger>
          <h3 className="caps">Our certificates</h3>
          {CERTIFICATES.map(([name, text]) => <p key={name}><IconCheck size={16} aria-hidden="true" /><strong>{name}</strong><small>{text}</small></p>)}
        </div>
      </div>
    </section>
  );
}

export function Factory() {
  return (
    <section className="section" id="factory">
      <div className="container">
        <SectionHead eyebrow="Our factory" title="Made in our own" accent="factory." text="We press, test and pack every blade ourselves — so quality is in our hands from start to finish." />
        <figure className="photo factory-photo" data-reveal="photo">
          <span className="drift"><Img name="factory-line" alt="Row of presses and stacked cutting wheels on the factory floor" sizes="(max-width: 1300px) 100vw, 1248px" /></span>
          <dl className="factory-stats">
            <div><dt>production</dt><dd>In-house</dd></div>
            <div><dt>sq ft of storage</dt><dd><CountUp value={100000} /></dd></div>
            <div><dt>typical dispatch</dt><dd><CountUp value={48} /> hr</dd></div>
          </dl>
        </figure>
        <ol className="grid-4" data-reveal="cards" data-stagger>
          {FACTORY_STEPS.map(({ title, text, image }) => <li key={title} className="photo-card step"><Img name={image} /><span className="step-copy"><strong>{title}</strong><span>{text}</span></span></li>)}
        </ol>
      </div>
    </section>
  );
}

export function QuoteBanner() {
  return (
    <section className="section">
      <div className="container">
        <div className="quote-banner" data-reveal="photo">
          <Img name="sparks" />
          <div>
            <Eyebrow>Bulk & trade orders</Eyebrow>
            <h2>Need a quote for bulk orders?</h2>
            <p>Send your sizes and quantities — we’ll come back with prices and dispatch times.</p>
            <div className="actions">
              <Button to="/contact/" section="quote">Get a quote</Button>
              <WhatsAppButton variant="glass" message="Hello SPS, I need a bulk price.">WhatsApp 0345 6222299</WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
