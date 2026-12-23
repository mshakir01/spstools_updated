import { useRef, useState } from 'react';
import { IconAlertCircle, IconBrandWhatsapp, IconCircleCheck, IconMapPin, IconWorld } from '@tabler/icons-react';
import ShieldCheck from '../components/ShieldCheck.jsx';
import { PHONE, mapLink, whatsapp } from '../data/site.js';
import { FAMILIES } from '../data/products.js';
import { buildMessage, cleanForm, LIMITS, validate } from '../data/quoteForm.js';
import { Link } from '../router.jsx';
import { ExternalLink, Eyebrow, IconTile, SwapIcon, Title } from '../components/ui.jsx';

const TILES = [
  { icon: IconBrandWhatsapp, label: 'WhatsApp & call', value: PHONE, href: whatsapp() },
  { icon: IconMapPin, label: 'Head office', value: 'New Landakai Bazar, Barikot, Swat', href: mapLink('SPS Building, New Landakai Bazar, Barikot, Swat') },
  { icon: IconWorld, label: 'International offices', value: 'Dubai · Yiwu · Jakarta', to: '/about/', section: 'worldwide' },
];

function Field({ name, label, error, children, wide }) {
  return (
    <div className={`field ${wide ? 'field-wide' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      <p className="field-error" id={`${name}-error`} data-show={Boolean(error)}>{error}</p>
    </div>
  );
}

export default function ContactForm({ title = 'Talk to', accent = 'SPS.' }) {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const form = useRef(null);

  const props = (name) => ({
    id: name, name, maxLength: LIMITS[name],
    'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  const onSubmit = (event) => {
    event.preventDefault();
    const data = cleanForm(new FormData(event.currentTarget));
    const found = validate(data);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      setMessage('');
      form.current.elements[first].focus();
    } else if (!data.website) { // hidden field: only bots fill it in
      setMessage(buildMessage(data));
    }
  };

  const onChange = (event) => {
    setMessage('');
    const { name } = event.target;
    if (errors[name]) setErrors(({ [name]: _fixed, ...rest }) => rest);
  };

  return (
    <section className="section paper" id="quote">
      <div className="container split contact">
        <div className="copy contact-info" data-reveal="head">
          <div><Eyebrow>Contact</Eyebrow><Title accent={accent}>{title}</Title><p>Ask about prices, stock or becoming a distributor. The fastest way to reach us is WhatsApp.</p></div>
          <ul className="contact-links">
            {TILES.map(({ icon, label, value, href, to, section }) => {
              const content = <><IconTile icon={icon} /><span><small>{label}</small><strong>{value}</strong></span><SwapIcon name="out" /></>;
              return <li key={label}>{to ? <Link to={to} section={section} data-swap>{content}</Link> : <ExternalLink href={href} data-swap>{content}</ExternalLink>}</li>;
            })}
          </ul>
        </div>
        <form ref={form} className="card form" noValidate onSubmit={onSubmit} onChange={onChange} data-reveal>
          <h3>Request a quote</h3>
          <p>Tell us what you need and we’ll reply on WhatsApp or by phone.</p>
          <div className="form-grid">
            <Field name="name" label="Full name" error={errors.name}><input {...props('name')} autoComplete="name" placeholder="e.g. Muhammad Ali" /></Field>
            <Field name="phone" label="Phone / WhatsApp" error={errors.phone}><input {...props('phone')} type="tel" autoComplete="tel" placeholder="03XX XXXXXXX" /></Field>
            <Field name="city" label="City" error={errors.city}><input {...props('city')} autoComplete="address-level2" placeholder="e.g. Peshawar" /></Field>
            <Field name="product" label="Product" error={errors.product}>
              <select {...props('product')} maxLength={undefined} defaultValue=""><option value="">Choose a product</option>{FAMILIES.map((f) => <option key={f.id}>{f.name}</option>)}</select>
            </Field>
            <Field wide name="message" label="Message" error={errors.message}><textarea {...props('message')} placeholder="Sizes, quantities and delivery city" /></Field>
            <div className="trap" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
          </div>
          <button type="submit" className="btn btn-primary" data-swap><span>Send request</span><SwapIcon name="arrow" /></button>
          <div aria-live="polite">
            {Object.keys(errors).length > 0 && <p className="alert alert-error"><IconAlertCircle size={20} aria-hidden="true" />Please check the marked fields.</p>}
            {message && <div className="alert alert-success"><IconCircleCheck size={20} aria-hidden="true" /><p>One more tap. <ExternalLink href={whatsapp(message)}>Open WhatsApp to send your request</ExternalLink></p></div>}
          </div>
          <small className="form-note"><ShieldCheck size={16} aria-hidden="true" />Your details are only used to reply to this request.</small>
        </form>
      </div>
    </section>
  );
}
