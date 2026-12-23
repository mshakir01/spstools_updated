import { useEffect, useRef, useState } from 'react';
import { IconAward, IconFlask, IconPlayerPlayFilled, IconWorld } from '@tabler/icons-react';
import ShieldCheck from '../components/ShieldCheck.jsx';
import { HERO_SLIDES } from '../data/content.js';
import { usePointerDrift } from '../hooks/usePointerDrift.js';
import { Button } from '../components/ui.jsx';
import Img, { imageUrl } from '../components/Img.jsx';

const TRUST = [
  [ShieldCheck, 'Safety certified', 'European safety standard'],
  [IconAward, 'Quality checked', 'Every batch, every time'],
  [IconFlask, 'Tested in Germany', 'By an independent lab'],
  [IconWorld, 'Offices in 4 countries', 'Help close to you'],
];
const COUNT = HERO_SLIDES.length;
const twoDigits = (n) => String(n).padStart(2, '0');

export default function Hero() {
  // Photos are stacked. A new one is cut in on top, then the ones under it are removed.
  const [layers, setLayers] = useState([{ key: 0, index: 0 }]);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState(false);
  const area = useRef(null);
  const photos = useRef(null);
  usePointerDrift(area, photos);

  const active = layers.at(-1).index;
  const goTo = (index) => setLayers((stack) => {
    const top = stack.at(-1);
    return top.index === index ? stack : [...stack, { key: top.key + 1, index }];
  });
  const settle = (key) => setLayers((stack) => stack.filter((layer) => layer.key >= key));

  useEffect(() => {
    const start = () => setLive(true);
    if (document.readyState === 'complete') { start(); return undefined; }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  // Fetch the next photo early, but only after the page has finished loading.
  useEffect(() => {
    if (!live) return;
    const next = HERO_SLIDES[(active + 1) % COUNT].image;
    const photo = new Image();
    photo.src = imageUrl(window.innerWidth * window.devicePixelRatio > 720 ? next : `${next}-sm`);
    photo.decode().catch(() => {}); // ready to paint before it is needed
  }, [active, live]);

  return (
    <section className="hero" ref={area} data-live={live} data-paused={paused}>
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-photos" ref={photos}>
          {layers.map(({ key, index }) => (
            <div key={key} className="hero-layer" data-cut={key > 0}>
              <div className="hero-cut" onAnimationEnd={(e) => e.target === e.currentTarget && settle(key)}>
                <Img name={HERO_SLIDES[index].image} eager onLoad={(e) => { e.currentTarget.closest('.hero-layer').dataset.ready = 'true'; }} />
              </div>
              {key > 0 && <i className="hero-blade-line" />}
            </div>
          ))}
        </div>
        <div className="hero-shade" />
      </div>
      <div className="container hero-body">
        <div className="hero-content">
          <p className="hero-chip">Made in our own factory</p>
          <h1><span className="line"><span>Strength in every cut.</span></span> <span className="line accent"><span>Precision in every blade.</span></span></h1>
          <p className="hero-text">Cutting wheels and diamond blades from our own factory — sharp, safe and built to last. Delivered across Pakistan and worldwide.</p>
          <div className="actions">
            <Button to="/products/" className="btn-large">Explore products</Button>
            <Button variant="glass" icon={null} to="/products/" section="wheel-finder" className="btn-large">Help me choose</Button>
          </div>
        </div>
        <div className="hero-foot">
          <div className="hero-control">
            {HERO_SLIDES.map(({ image, label }, i) => (
              <button key={image} type="button" aria-label={`Show photo: ${label}`} aria-pressed={i === active} onClick={() => goTo(i)}>
                <span>{i === active && <i onAnimationEnd={() => goTo((active + 1) % COUNT)} />}</span>
              </button>
            ))}
            <button type="button" className="hero-count" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} title={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)}>
              {paused ? <IconPlayerPlayFilled size={12} /> : <><b key={active}>{twoDigits(active + 1)}</b> / {twoDigits(COUNT)}</>}
            </button>
          </div>
          <ul className="hero-trust">
            {TRUST.map(([Icon, title, text]) => (
              <li key={title}><span className="icon-tile"><Icon size={22} aria-hidden="true" /></span><span><strong>{title}</strong><small>{text}</small></span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
