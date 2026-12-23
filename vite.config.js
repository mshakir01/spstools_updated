import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getMeta } from './src/data/seo.js';

/** The live pages get their full <head> from scripts/prerender.mjs. */
const previewHead = {
  name: 'preview-head',
  transformIndexHtml: (html) => html.replace('<!--head-->', `<title>SPS website</title>\n    <meta name="claude:search" content="Website for SPS cutting wheels and diamond blades, with home, about, products, product detail and contact pages. Visitors browse blades, use a wheel finder by size and material, and prepare a WhatsApp quote. Navy and orange industrial look with sparks photos and smooth motion." />\n    <meta name="description" content="${getMeta('/').description}" />`),
};

// "preview" mode builds a copy that works from any folder, using #links.
export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), mode !== 'production' && previewHead],
  base: mode === 'preview' ? './' : '/',
  build: {
    outDir: mode === 'preview' ? 'dist-preview' : 'dist',
    copyPublicDir: !isSsrBuild,
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
  },
}));
