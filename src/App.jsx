import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { useReveal } from './hooks/useReveal.js';
import { Router, useRouter } from './router.jsx';
import { SITE_URL } from './data/site.js';
import { getMeta, productSlug } from './data/seo.js';
import { findProduct } from './data/products.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const PAGES = { '/': Home, '/about/': About, '/products/': Products, '/contact/': Contact };

function Page() {
  const { path } = useRouter();
  useReveal(path);

  useEffect(() => {
    const meta = getMeta(path);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path);
  }, [path]);

  const product = findProduct(productSlug(path));
  if (product) return <ProductDetail key={product.slug} product={product} />;
  const Current = PAGES[path] ?? NotFound;
  return <Current />;
}

export default function App({ initial }) {
  return (
    <Router initial={initial}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}><Page /></main>
      <Footer />
    </Router>
  );
}
