import { IconBrandWhatsapp, IconMapPin, IconPhone } from '@tabler/icons-react';
import { DISTRIBUTORS, OFFICES } from '../data/content.js';
import { PHONE, mapLink, tel, whatsapp } from '../data/site.js';
import { Button, ExternalLink, Eyebrow, IconTile, SectionHead, TextLink, WhatsAppButton } from '../components/ui.jsx';
import CountUp from '../components/CountUp.jsx';

const STATS = [[5, 'Sales points in Pakistan'], [2, 'Provinces covered'], [3, 'International offices']];

export default function Distributors() {
  const [head] = OFFICES;
  return (
    <section className="section paper" id="distributors">
      <div className="container">
        <SectionHead eyebrow="Distribution network" title="Find SPS in" accent="Pakistan." text="Buy from an authorised SPS distributor in Khyber Pakhtunkhwa and Punjab, or order direct from our head office in Swat." />
        <article className="head-office" data-reveal>
          <div className="head-office-row"><Eyebrow>01 · Head office · Swat</Eyebrow><p className="caps order-direct">Order direct</p></div>
          <div className="head-office-row">
            <div><h3>{head.company}</h3><p className="head-office-owner">Amir Zeb Khan, Owner</p></div>
            <address><span className="icon-tile"><IconMapPin size={20} aria-hidden="true" /></span>{head.address}</address>
          </div>
          <div className="head-office-row head-office-end">
            <div>
              <small>WhatsApp & call</small><a className="head-office-phone" href={tel(PHONE)}>{PHONE}</a>
              <div className="actions"><WhatsAppButton /><Button variant="glass" icon="out" href={mapLink(`${head.company}, ${head.address}`)}>View on map</Button></div>
            </div>
            <dl>{STATS.map(([value, label]) => <div key={label}><dt>{label}</dt><dd><CountUp value={value} /></dd></div>)}</dl>
          </div>
        </article>
        <ul className="grid-4 dealers" data-reveal data-stagger>
          {DISTRIBUTORS.map(({ city, name, detail, address, whatsapp: number, mobile }, i) => (
            <li key={city} className="dealer">
              <p className="dealer-head caps"><span>0{i + 2}</span>{city}</p>
              <div className="dealer-body"><h3>{name}</h3><p>{detail}</p><address><IconMapPin size={16} aria-hidden="true" />{address}</address></div>
              <div className="dealer-phones">
                <ExternalLink href={whatsapp('Hello, I would like to buy SPS blades.', number)}><IconTile icon={IconBrandWhatsapp} size={18} /><span><small>{mobile ? 'WhatsApp' : 'WhatsApp & call'}</small><strong>{number}</strong></span></ExternalLink>
                {mobile && <a href={tel(mobile)}><IconTile icon={IconPhone} size={18} /><span><small>Mobile</small><strong>{mobile}</strong></span></a>}
              </div>
              <TextLink icon="out" size={18} href={mapLink(`${name}, ${address}, ${city}`)} aria-label={`View ${name} on map`}>View on map</TextLink>
            </li>
          ))}
        </ul>
        <div className="sell" data-reveal>
          <div><p className="caps">Become a distributor</p><h3>Want to sell SPS in your city? Let’s talk.</h3></div>
          <WhatsAppButton variant="navy" message="Hello SPS, I want to become a distributor. My city is ">Talk to sales</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
