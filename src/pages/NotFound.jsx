import { Button } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="container"><h1>We can’t find that page.</h1><p>The address may have changed. Our blades are still here.</p><div className="actions"><Button to="/products/">See products</Button><Button variant="outline" icon={null} to="/">Go home</Button></div></div>
    </section>
  );
}
