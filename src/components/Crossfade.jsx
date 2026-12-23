import { useState } from 'react';
import Img from './Img.jsx';

/** Fades a new photo in over the old one, and only once it has loaded. */
export default function Crossfade({ name, alt, className = '', ...imgProps }) {
  const [shown, setShown] = useState({ name, alt });
  const incoming = name !== shown.name;

  return (
    <div className={`crossfade ${className}`}>
      <Img key={shown.name} name={shown.name} alt={incoming ? '' : shown.alt} {...imgProps} />
      {incoming && (
        <Img
          key={name} name={name} alt={alt} {...imgProps} eager
          onLoad={(e) => { e.currentTarget.dataset.ready = 'true'; }}
          onAnimationEnd={() => setShown({ name, alt })}
          data-incoming="true"
        />
      )}
    </div>
  );
}
