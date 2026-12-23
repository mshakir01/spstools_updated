import { useEffect, useRef, useState } from 'react';
import { IconBrandWhatsapp, IconMenu2, IconX } from '@tabler/icons-react';
import { Link, useRouter } from '../router.jsx';
import { NAV, PHONE, whatsapp } from '../data/site.js';
import { ExternalLink, SwapIcon } from './ui.jsx';
import Img from './Img.jsx';

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="SPS, Super Power Steel, home">
      <Img name="logo" eager />
      <span><strong>SUPER POWER STEEL</strong><small>PRECISION · PERFORMANCE · DURABILITY</small></span>
    </Link>
  );
}

export default function Header() {
  const { path } = useRouter();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinel = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting));
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div ref={sentinel} className="header-sentinel" aria-hidden="true" />
      <header className="header" data-compact={compact} data-open={open}>
        <div className="header-row">
          <Logo />
          <nav id="site-nav" className="nav" aria-label="Main">
            {NAV.map(({ label, to, section }) => {
              const active = !section && (to === '/' ? path === '/' : path.startsWith(to));
              return (
                <Link key={label} to={to} section={section} onClick={() => setOpen(false)}
                  aria-current={active ? (path === to ? 'page' : 'true') : undefined}>{label}</Link>
              );
            })}
          </nav>
          <div className="header-actions">
            <ExternalLink href={whatsapp()} className="header-phone">
              <span className="icon-tile"><IconBrandWhatsapp size={18} aria-hidden="true" /></span>
              <span><small>WhatsApp & call</small><strong>{PHONE}</strong></span>
            </ExternalLink>
            <Link to="/contact/" section="quote" className="quote-link" data-swap><span>Get a quote</span><span><SwapIcon name="arrow" /></span></Link>
            <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav"
              aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
              {open ? <IconX /> : <IconMenu2 />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
