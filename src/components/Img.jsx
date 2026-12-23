const BASE = import.meta.env.BASE_URL;

/** Size of each photo, so the browser saves the space before it loads. */
const SIZE = {
  sparks: [1440, 810], 'hero-wheel': [1440, 808], 'wheels-floating': [1440, 810], 'cutting-steel': [1264, 848],
  'factory-line': [1400, 594], 'factory-hall': [1400, 594],
  'family-metal': [900, 706], 'family-inox': [900, 706], 'family-diamond': [900, 706], 'family-chop': [900, 706],
  range: [900, 600], 'clean-cut': [900, 600], railing: [900, 600], concrete: [900, 600], marble: [900, 600], 'steel-bar': [900, 600],
  port: [1000, 915], 'wheel-stack': [1000, 915], swat: [800, 950], safety: [900, 890],
  'job-steel': [600, 900], 'job-stainless': [600, 900], 'job-stone': [600, 900], 'job-thick': [600, 900],
  'step-press': [600, 735], 'step-test': [600, 735], 'step-pack': [600, 735], 'step-ship': [600, 735],
  thin: [600, 370], speed: [600, 370], standard: [600, 370], pressed: [600, 370],
  'use-bars': [300, 240], 'use-pipes': [300, 240], 'use-sheet': [300, 240],
  'wheel-range': [900, 600], wheel: [640, 640], inox: [640, 640], chop: [640, 640], turbo: [640, 640], segmented: [640, 640],
  'on-grinder': [300, 240], 'in-box': [300, 240], stack: [600, 600],
  logo: [132, 132], amir: [500, 500], akber: [500, 500], ibad: [500, 500], mustafa: [500, 500], umer: [500, 500], shah: [500, 500],
};

export const imageUrl = (name) => `${BASE}img/${name}.webp`;

export default function Img({ name, alt = '', eager = false, thumb = false, sizes = '100vw', ...rest }) {
  const [width, height] = SIZE[name];
  const cutout = width === 640;
  const small = cutout ? 160 : 720;
  const hasSmall = cutout || (width >= 900 && name !== 'wheel-range');
  return (
    <img
      src={imageUrl(thumb && hasSmall ? `${name}-sm` : name)}
      srcSet={hasSmall && !thumb ? `${imageUrl(`${name}-sm`)} ${small}w, ${imageUrl(name)} ${width}w` : undefined}
      sizes={hasSmall && !thumb ? sizes : undefined}
      width={width} height={height} alt={alt} draggable={false}
      loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} fetchPriority={eager ? 'high' : undefined}
      {...rest}
    />
  );
}
