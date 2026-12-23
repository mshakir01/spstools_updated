import { IconArrowRight, IconArrowUpRight, IconBrandWhatsapp, IconCheck } from '@tabler/icons-react';
import { Link } from '../router.jsx';
import { whatsapp } from '../data/site.js';

const ICONS = { arrow: IconArrowRight, out: IconArrowUpRight, whatsapp: IconBrandWhatsapp };

export function ExternalLink({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

/** Icon that glides out while its twin glides in, when the parent [data-swap] is hovered. */
export function SwapIcon({ name, size = 18 }) {
  const Icon = ICONS[name];
  return <span className={`swap swap-${name}`} aria-hidden="true"><Icon size={size} />{name !== 'whatsapp' && <Icon size={size} />}</span>;
}

/** Button that is always a link: `to` for our pages, `href` for other sites. */
export function Button({ variant = 'primary', icon = 'arrow', to, section, href, className = '', children, ...rest }) {
  const props = { className: `btn btn-${variant} ${icon ? '' : 'btn-plain'} ${className}`, 'data-swap': true, ...rest };
  const content = <><span>{children}</span>{icon && <SwapIcon name={icon} />}</>;
  return to ? <Link to={to} section={section} {...props}>{content}</Link> : <ExternalLink href={href} {...props}>{content}</ExternalLink>;
}

export function WhatsAppButton({ message, phone, children = 'WhatsApp', ...rest }) {
  return <Button href={whatsapp(message, phone)} icon="whatsapp" {...rest}>{children}</Button>;
}

export function TextLink({ to, section, href, icon = 'arrow', size = 16, children, ...rest }) {
  const content = <>{children}<SwapIcon name={icon} size={size} /></>;
  const props = { className: 'text-link', 'data-swap': true, ...rest };
  return to ? <Link to={to} section={section} {...props}>{content}</Link> : <ExternalLink href={href} {...props}>{content}</ExternalLink>;
}

export const Eyebrow = ({ children }) => <p className="eyebrow">{children}</p>;

/** Heading that rises from behind a soft edge. The last words take the brand orange. */
export function Title({ as: Tag = 'h2', children, accent, end = '' }) {
  return <Tag className="title"><span>{children}{accent && <> <span className="accent">{accent}</span></>}{end}</span></Tag>;
}

export function SectionHead({ eyebrow, title, accent, text, children }) {
  return (
    <header className="section-head" data-reveal="head">
      <div><Eyebrow>{eyebrow}</Eyebrow><Title accent={accent}>{title}</Title></div>
      {text && <p>{text}</p>}
      {children}
    </header>
  );
}

export const IconTile = ({ icon: Icon, size = 22 }) => <span className="icon-tile"><Icon size={size} aria-hidden="true" /></span>;

export function CheckList({ items, className = '' }) {
  return (
    <ul className={`checklist ${className}`} data-reveal data-stagger>
      {items.map((item) => <li key={item}><span className="tick"><IconCheck size={14} stroke={2.5} aria-hidden="true" /></span>{item}</li>)}
    </ul>
  );
}

export function Breadcrumbs({ trail }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        {trail.map(({ label, to }) => <li key={label}>{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}
      </ol>
    </nav>
  );
}

export function PageHero({ crumb, title, accent, text, wide, children }) {
  return (
    <section className={`page-hero ${wide ? 'page-hero-wide' : ''}`}>
      <div className="container">
        <Breadcrumbs trail={[{ label: crumb }]} />
        <div className="page-hero-copy"><Title as="h1" accent={accent}>{title}</Title><p>{text}</p>{wide}</div>
        {children}
      </div>
    </section>
  );
}
