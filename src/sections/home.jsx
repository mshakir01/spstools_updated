import { IconBrandWhatsapp, IconStarFilled } from '@tabler/icons-react';
import ShieldCheck from '../components/ShieldCheck.jsx';
import { JOBS, MARQUEE, REVIEWS } from '../data/content.js';
import { whatsapp } from '../data/site.js';
import { productPath } from '../data/products.js';
import { Link } from '../router.jsx';
import { Button, CheckList, Eyebrow, IconTile, SectionHead, SwapIcon, Title, WhatsAppButton } from '../components/ui.jsx';
import Img from '../components/Img.jsx';
import BladeFamilies from './BladeFamilies.jsx';

export function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1}>{MARQUEE.map((item) => <li key={item}>{item}</li>)}</ul>)}
      </div>
    </div>
  );
}

export function Blades() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Our blades" title="The right blade for every" accent="cut." text="Four blade families. Sizes from 5″ to 14″." />
        <BladeFamilies />
        <div className="help-row" data-reveal>
          <p><IconBrandWhatsapp size={24} aria-hidden="true" />Not sure which blade? Send us a photo on WhatsApp.</p>
          <Button variant="navy" href={whatsapp('Hello SPS, which blade do I need?')}>Chat on WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}

export function AboutIntro() {
  return (
    <section className="section paper">
      <div className="container split">
        <div className="about-visual">
          <figure className="photo" data-reveal="photo"><Img name="wheel-stack" alt="SPS cutting wheels in several sizes" sizes="(max-width: 800px) 100vw, 648px" /></figure>
          <div className="about-badge" data-reveal><IconTile icon={ShieldCheck} /><span><strong>Safety certified</strong><small>Made to European standards</small></span></div>
        </div>
        <div className="copy" data-reveal="head">
          <Eyebrow>About SPS</Eyebrow>
          <Title accent="cut.">Blades you can rely on, cut after</Title>
          <p>SPS makes cutting wheels and diamond blades in our own factory in Pakistan — and ships them through offices in Dubai, Yiwu and Jakarta.</p>
          <CheckList items={['Certified safe and quality-checked', 'Tested by an independent lab in Germany', 'Sizes from 5″ to 14″ — for metal, stainless and stone']} />
          <Button variant="navy" to="/about/" section="team">Meet the team</Button>
        </div>
      </div>
    </section>
  );
}

export function JobPicker() {
  return (
    <section className="section sand">
      <div className="container">
        <SectionHead eyebrow="Not sure what you need?" title="What are you" accent="cutting?" text="Pick your job — we’ll show the right blade." />
        <div className="grid-4" data-reveal="cards" data-stagger>
          {JOBS.map(({ title, tags, image, product }) => (
            <Link key={title} to={productPath(product)} className="photo-card job" data-swap>
              <Img name={image} />
              <span className="job-copy">
                <strong>{title}</strong>
                <span className="job-tags">{tags.map((tag) => <small key={tag}>{tag}</small>)}</span>
                <span className="job-link">See blades<SwapIcon name="arrow" size={16} /></span>
              </span>
            </Link>
          ))}
        </div>
        <div className="unsure" data-reveal>
          <p>Still unsure? Send a photo of the job — we’ll tell you which blade.</p>
          <WhatsAppButton message="Hello SPS, which blade do I need for this job?">Ask on WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="section sand" id="reviews">
      <div className="container">
        <SectionHead eyebrow="Customer reviews" title="Trusted on the workshop" accent="floor.">
          <Button variant="outline" href={whatsapp('Hello SPS, I would like to leave a review.')}>Write a review</Button>
        </SectionHead>
        <div className="reviews" data-reveal data-stagger>
          {REVIEWS.map(({ stars, text, who, where, product }) => (
            <figure className="card review" key={who}>
              <div className="stars" role="img" aria-label={`${stars} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <IconStarFilled key={n} size={16} data-on={n <= stars} aria-hidden="true" />)}</div>
              <blockquote>{text}</blockquote>
              <figcaption><span><strong>{who}</strong><small>{where}</small></span><small className="review-tag">{product}</small></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
