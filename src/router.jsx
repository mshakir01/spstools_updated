import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/*
 * A small router. The live site uses normal addresses (/about/).
 * The preview build uses #about, because it can run from any folder.
 */
const HASH_MODE = import.meta.env.MODE === 'preview';
const RouterContext = createContext(null);

export function hrefFor(path, section) {
  if (!HASH_MODE) return path + (section ? `#${section}` : '');
  const page = path.split('/').filter(Boolean).join('--') || 'home';
  return `#${page}${section ? `---${section}` : ''}`;
}

export function readLocation() {
  const hash = window.location.hash.slice(1);
  if (!HASH_MODE) {
    const { pathname } = window.location;
    return { path: pathname.endsWith('/') ? pathname : `${pathname}/`, section: hash };
  }
  const [page, section = ''] = hash.split('---');
  return { path: !page || page === 'home' ? '/' : `/${page.split('--').join('/')}/`, section };
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollToSection(section, smooth) {
  const target = section && document.getElementById(section);
  if (target) target.scrollIntoView({ behavior: smooth && !reducedMotion() ? 'smooth' : 'instant' });
  else window.scrollTo({ top: 0, behavior: smooth && !reducedMotion() ? 'smooth' : 'instant' });
}

export function Router({ initial, children }) {
  const [route, setRoute] = useState(initial);
  const current = useRef(initial);
  const positions = useRef(new Map());

  const show = useCallback((next, savedY) => {
    const samePage = next.path === current.current.path;
    if (samePage) {
      if (savedY === undefined) scrollToSection(next.section, true);
      else window.scrollTo(0, savedY);
      return;
    }
    positions.current.set(current.current.path, window.scrollY);
    current.current = next;
    const update = () => {
      flushSync(() => setRoute(next));
      if (savedY === undefined) scrollToSection(next.section, false);
      else window.scrollTo({ top: savedY, behavior: 'instant' });
      document.getElementById('main')?.focus({ preventScroll: true });
    };
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(update);
    else update();
  }, []);

  useEffect(() => {
    if (!HASH_MODE) window.history.scrollRestoration = 'manual';
    if (initial.section) scrollToSection(initial.section, false);
    const onMove = () => {
      const next = readLocation();
      show(next, HASH_MODE ? undefined : positions.current.get(next.path) ?? 0);
    };
    const event = HASH_MODE ? 'hashchange' : 'popstate';
    window.addEventListener(event, onMove);
    return () => window.removeEventListener(event, onMove);
  }, [initial, show]);

  const navigate = useCallback((path, section = '') => {
    const href = hrefFor(path, section);
    if (HASH_MODE && window.location.hash !== href) {
      window.location.hash = href; // "hashchange" shows the page
      return;
    }
    if (!HASH_MODE) window.history.pushState(null, '', href);
    show({ path, section });
  }, [show]);

  return <RouterContext value={{ path: route.path, navigate }}>{children}</RouterContext>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, section, onClick, children, ...rest }) {
  const { navigate } = useRouter();
  const handleClick = (event) => {
    onClick?.(event);
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    if (newTab || event.defaultPrevented) return;
    event.preventDefault();
    navigate(to, section);
  };
  return <a href={hrefFor(to, section)} onClick={handleClick} {...rest}>{children}</a>;
}
