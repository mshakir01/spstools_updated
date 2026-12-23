import { IconBrandWhatsapp, IconBuildingWarehouse, IconMapPin } from '@tabler/icons-react';
import { ExternalLink, IconTile, PageHero, SwapIcon } from '../components/ui.jsx';
import { PHONE, mapLink, whatsapp } from '../data/site.js';
import ContactForm from '../sections/ContactForm.jsx';
import Distributors from '../sections/Distributors.jsx';
import Faq from '../sections/Faq.jsx';
import World from '../sections/World.jsx';

const CARDS = [
  { icon: IconBrandWhatsapp, label: 'WhatsApp & call', title: PHONE, text: 'Fastest way to reach us', action: 'Chat on WhatsApp', href: whatsapp() },
  { icon: IconMapPin, label: 'Head office', title: 'Barikot, Swat', text: 'SPS Building, New Landakai Bazar', action: 'Get directions', href: mapLink('SPS Building, New Landakai Bazar, Barikot, Swat') },
  { icon: IconBuildingWarehouse, label: 'Distributors', title: 'Become a partner', text: 'Sell SPS blades in your city', action: 'Talk to sales', href: whatsapp('Hello SPS, I want to become a distributor. My city is ') },
];

export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact" title="Talk to" accent="SPS." text="Prices, stock, sizes or becoming a distributor — real people reply on WhatsApp.">
        <ul className="quick-contact">
          {CARDS.map(({ icon, label, title, text, action, href }, i) => (
            <li key={label}><ExternalLink href={href} data-main={i === 0} data-swap><IconTile icon={icon} /><small className="caps">{label}</small><strong>{title}</strong><span>{text}</span><b>{action}<SwapIcon name="arrow" size={16} /></b></ExternalLink></li>
          ))}
        </ul>
      </PageHero>
      <ContactForm title="Tell us what you" accent="need." />
      <World />
      <Distributors />
      <Faq />
    </>
  );
}
