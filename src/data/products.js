const SIZES = {
  '5″': { mm: 125, thickness: '1.0', bore: '22.23', rpm: 12200, bestFor: 'Small grinders, fine cuts' },
  '7″': { mm: 180, thickness: '1.6', bore: '22.23', rpm: 8500, bestFor: 'Everyday cutting' },
  '9″': { mm: 230, thickness: '1.9', bore: '22.23', rpm: 6600, bestFor: 'Larger grinders, thicker steel' },
  '14″': { mm: 355, thickness: '3.0', bore: '25.4', rpm: 4400, bestFor: 'Chop saws — bars & pipes' },
};

export const SIZE_GUIDE = Object.entries(SIZES).map(([size, spec]) => ({ size, ...spec }));

const wheel = (slug, family, size, name, image, cuts) => ({
  slug, family, size, name, image, cuts,
  ...SIZES[size],
  dimensions: `${SIZES[size].mm} × ${SIZES[size].thickness} × ${SIZES[size].bore} mm`,
});

export const PRODUCTS = [
  wheel('metal-cutting-wheel-5-inch', 'metal', '5″', 'Metal cutting wheel 5″', 'wheel', 'Steel, iron, metal bars'),
  wheel('metal-cutting-wheel-7-inch', 'metal', '7″', 'Metal cutting wheel 7″', 'wheel', 'Steel, iron, metal bars'),
  wheel('metal-cutting-wheel-9-inch', 'metal', '9″', 'Metal cutting wheel 9″', 'wheel', 'Steel, iron, metal bars'),
  wheel('chop-saw-wheel-14-inch', 'chop', '14″', 'Chop-saw wheel 14″', 'chop', 'Thick bars and pipes'),
  wheel('inox-cutting-wheel-5-inch', 'inox', '5″', 'INOX cutting wheel 5″', 'inox', 'Stainless sheet and pipe'),
  wheel('inox-cutting-wheel-7-inch', 'inox', '7″', 'INOX cutting wheel 7″', 'inox', 'Stainless sheet and pipe'),
  { slug: 'segmented-diamond-blade', family: 'diamond', name: 'Segmented diamond blade', image: 'segmented', cuts: 'Concrete & stone' },
  { slug: 'turbo-diamond-blade', family: 'diamond', name: 'Turbo diamond blade', image: 'turbo', cuts: 'Marble & tile' },
];

export const FAMILIES = [
  {
    id: 'metal', tag: 'Metal', name: 'Metal cutting wheels', purpose: 'For metal', note: '5″ · 7″ · 9″',
    photo: 'family-metal', image: 'wheel-range', lead: 'metal-cutting-wheel-7-inch',
    intro: 'A thin, fast-cutting wheel for steel, iron and metal bars — made in our own factory and marked with its safe top speed.',
    uses: [
      { title: 'Steel bars & rods', text: 'Clean, square cuts', image: 'use-bars' },
      { title: 'Pipes & tubes', text: 'Fast, low-burr cutting', image: 'use-pipes' },
      { title: 'Sheet & profiles', text: 'Thin kerf, less heat', image: 'use-sheet' },
    ],
  },
  {
    id: 'inox', tag: 'INOX', filter: 'Stainless (INOX)', name: 'INOX cutting wheels', purpose: 'For stainless steel', note: '1 mm thin · 5″ · 7″',
    photo: 'family-inox', image: 'inox', lead: 'inox-cutting-wheel-5-inch',
    intro: 'A thin cutting wheel for stainless steel sheet and pipe — made in our own factory and marked with its safe top speed.',
    uses: [
      { title: 'Stainless pipe', text: 'INOX pipe and tube', image: 'family-inox' },
      { title: 'Railings', text: 'Stainless posts and rails', image: 'railing' },
    ],
  },
  {
    id: 'diamond', tag: 'Diamond', name: 'Diamond blades', purpose: 'For stone & tile', note: 'Segmented · Turbo',
    photo: 'family-diamond', image: 'turbo', lead: 'turbo-diamond-blade',
    intro: 'A diamond blade for stone work, made in our own factory. Message us for the sizes you need.',
    uses: [
      { title: 'Concrete & stone', text: 'Segmented blade', image: 'concrete' },
      { title: 'Marble & tile', text: 'Turbo blade', image: 'marble' },
    ],
  },
  {
    id: 'chop', tag: '14″ chop-saw', name: '14″ chop-saw wheels', purpose: 'For big cuts', note: '355 × 3.0 × 25.4 mm',
    photo: 'family-chop', image: 'chop', lead: 'chop-saw-wheel-14-inch',
    intro: 'A 14″ wheel for chop saws, built for thick bars and pipes. Made in our own factory and marked with its safe top speed.',
    uses: [{ title: 'Thick bars & pipes', text: 'Long life in heavy steel', image: 'steel-bar' }],
  },
];

export const productPath = (slug) => `/products/${slug}/`;
export const findProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);
export const findFamily = (id) => FAMILIES.find((f) => f.id === id);
export const formatRpm = (rpm) => rpm.toLocaleString('en-US');
