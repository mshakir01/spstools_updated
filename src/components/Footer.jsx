import { Link } from '../router.jsx';
import { PHONE, tel } from '../data/site.js';
import { FAMILIES, productPath } from '../data/products.js';
import { Logo } from './Header.jsx';
import { WhatsAppButton } from './ui.jsx';

const COMPANY = [
  ['About SPS', '/about/'], ['Our team', '/about/', 'team'], ['Our factory', '/about/', 'factory'],
  ['Worldwide', '/about/', 'worldwide'], ['Distributors', '/contact/', 'distributors'], ['Reviews', '/', 'reviews'],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>Cutting wheels and diamond blades from our own factory — trusted in four countries.</p>
            <WhatsAppButton>WhatsApp us</WhatsAppButton>
          </div>
          <nav aria-label="Products">
            <h2>Products</h2>
            {FAMILIES.map((f) => <Link key={f.id} to={productPath(f.lead)}>{f.name}</Link>)}
            <Link to="/products/" section="wheel-finder">Wheel finder</Link>
            <Link to={productPath('metal-cutting-wheel-7-inch')} section="size-guide">Size guide</Link>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            {COMPANY.map(([label, to, section]) => <Link key={label} to={to} section={section}>{label}</Link>)}
          </nav>
          <address>
            <h2>Head office</h2>
            <p>SPS Global Trading LLP</p><p>SPS Building, Office No. 1</p><p>New Landakai Bazar, Tehsil Barikot, Swat</p>
            <a href={tel(PHONE)}>WhatsApp & call {PHONE}</a>
          </address>
        </div>
        <div className="footer-end"><p>© 2026 SPS Global Trading LLP. All rights reserved.</p><p>EN 12413 · ISO 9001:2015 · MPA Hannover</p></div>
      </div>
    </footer>
  );
}
