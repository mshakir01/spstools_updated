import { IconBrandWhatsapp, IconBuildingWarehouse } from '@tabler/icons-react';
import ShieldCheck from '../components/ShieldCheck.jsx';
import { Eyebrow, IconTile, PageHero, Title } from '../components/ui.jsx';
import Img from '../components/Img.jsx';
import Team from '../sections/Team.jsx';
import { Factory, QuoteBanner, WhySps } from '../sections/company.jsx';
import World from '../sections/World.jsx';

const STATS = [['4', 'countries'], ['5″–14″', 'wheel sizes'], ['In-house', 'production']];
const POINTS = [
  [IconBuildingWarehouse, 'Made in-house', 'Our own presses, our own quality checks.'],
  [ShieldCheck, 'Certified safe', 'EN 12413 · ISO 9001:2015 · tested by MPA Hannover.'],
  [IconBrandWhatsapp, 'Real people', 'Talk to our team directly on WhatsApp.'],
];

export default function About() {
  return (
    <>
      <PageHero crumb="About us" title="Made in our own factory. Trusted in four" accent="countries."
        text="SPS makes cutting wheels and diamond blades for workshops, builders and shops — from our base in Swat, Pakistan to customers in the UAE, China and Indonesia."
        wide={<dl className="hero-stats">{STATS.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}>
        <figure className="photo about-photo"><span className="drift"><Img name="factory-hall" eager alt="SPS production line with orange presses" /></span><figcaption><IconBuildingWarehouse size={16} aria-hidden="true" />Our production line</figcaption></figure>
      </PageHero>
      <section className="section">
        <div className="container split">
          <figure className="photo story-photo" data-reveal="photo"><span className="drift"><Img name="swat" alt="Cartons being loaded onto a truck in Swat" /></span></figure>
          <div className="copy story" data-reveal="head">
            <Eyebrow>Our story</Eyebrow>
            <Title accent="world.">From Swat to the</Title>
            <p>SPS Global Trading LLP is based in Barikot, Swat. We make cutting wheels and diamond blades in our own factory and ship them across Pakistan and abroad.</p>
            <p>With offices in Dubai, Yiwu and Jakarta, we stay close to customers in the UAE, China and Indonesia.</p>
            <ul className="points">{POINTS.map(([Icon, title, text]) => <li key={title}><IconTile icon={Icon} size={20} /><span><strong>{title}</strong><small>{text}</small></span></li>)}</ul>
          </div>
        </div>
      </section>
      <WhySps />
      <Factory />
      <Team />
      <World />
      <QuoteBanner />
    </>
  );
}
