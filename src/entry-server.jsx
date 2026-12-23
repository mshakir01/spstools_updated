import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { getMeta, getSchema, ROUTES } from './data/seo.js';
export { SITE_URL } from './data/site.js';
export const render = (path) => renderToString(<App initial={{ path, section: '' }} />);
