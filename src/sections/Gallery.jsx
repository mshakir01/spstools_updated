import { useRef, useState } from 'react';
import { IconArrowLeft, IconArrowRight, IconX } from '@tabler/icons-react';
import { GALLERY, GALLERY_FILTERS } from '../data/content.js';
import { Eyebrow, SwapIcon, Title } from '../components/ui.jsx';
import Crossfade from '../components/Crossfade.jsx';
import Img from '../components/Img.jsx';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [title, setTitle] = useState(GALLERY[0].title);
  const dialog = useRef(null);

  const items = GALLERY.filter((item) => filter === 'All' || item.tags.includes(filter));
  const index = Math.max(items.findIndex((item) => item.title === title), 0);
  const current = items[index];
  const step = (by) => setTitle(items[(index + by + items.length) % items.length].title);

  const chooseFilter = (name) => {
    setFilter(name);
    setTitle(GALLERY.find((item) => name === 'All' || item.tags.includes(name)).title);
  };

  return (
    <section className="section dark">
      <div className="container">
        <header className="section-head gallery-head" data-reveal="head">
          <div><Eyebrow>Gallery</Eyebrow><Title accent="close.">Our blades, up</Title></div>
          <div className="chips" role="group" aria-label="Filter photos">
            {GALLERY_FILTERS.map((name) => <button key={name} type="button" className="chip" aria-pressed={filter === name} onClick={() => chooseFilter(name)}>{name}{name === 'All' && ` ${GALLERY.length}`}</button>)}
          </div>
        </header>
        <div className="gallery-main" data-reveal="photo" data-cutout={Boolean(current.cutout)}>
          <Crossfade name={current.image} alt={current.title} sizes="(max-width: 1300px) 100vw, 1248px" />
          <div className="gallery-copy" key={current.title}><p className="caps">{current.label}</p><h3>{current.title}</h3><p>{current.text}</p></div>
          <button type="button" className="gallery-zoom" data-swap onClick={() => dialog.current.showModal()}>View full size<SwapIcon name="out" size={16} /></button>
          <progress className="sr-only" value={index + 1} max={items.length} aria-label="Photo position" />
          <i className="gallery-bar" key={`${filter}-bar`} ref={(el) => el?.style.setProperty('transform', `scaleX(${(index + 1) / items.length})`)} />
        </div>
        <ul className="thumbs" key={filter}>
          {items.map((item) => (
            <li key={item.title}><button type="button" aria-pressed={item === current} onClick={() => setTitle(item.title)}><span data-cutout={Boolean(item.cutout)}><Img name={item.image} thumb /></span>{item.title}</button></li>
          ))}
        </ul>
        <div className="gallery-nav">
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><IconArrowLeft size={20} /></button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}><IconArrowRight size={20} /></button>
        </div>
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={current.title} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <Img name={current.image} alt={current.title} />
        <button type="button" aria-label="Close photo" onClick={() => dialog.current.close()}><IconX /></button>
      </dialog>
    </section>
  );
}
