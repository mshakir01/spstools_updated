/* Saves every page as ready-made HTML, plus the sitemap, robots and security files. */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { getMeta, getSchema, render, ROUTES, SITE_URL } from '../.ssr/entry-server.js';
import { securityHeaders } from './security.mjs';

const OUT = 'dist';
const save = async (file, text) => { const path = join(OUT, file); await mkdir(dirname(path), { recursive: true }); await writeFile(path, text); };
const esc = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function headTags(path) {
  const meta = getMeta(path);
  const url = SITE_URL + path;
  const tag = (key, name, content) => `<meta ${key}="${name}" content="${esc(content)}" />`;
  const json = JSON.stringify(getSchema(meta)).replace(/</g, '\\u003c');
  return [
    `<title>${esc(meta.title)}</title>`,
    tag('name', 'description', meta.description),
    ...(meta.noindex ? [tag('name', 'robots', 'noindex')] : [
      `<link rel="canonical" href="${url}" />`,
      tag('property', 'og:type', 'website'), tag('property', 'og:site_name', 'SPS'), tag('property', 'og:title', meta.title),
      tag('property', 'og:description', meta.description), tag('property', 'og:url', url), tag('property', 'og:image', `${SITE_URL}/og.jpg`),
      tag('property', 'og:image:width', '1200'), tag('property', 'og:image:height', '625'), tag('name', 'twitter:card', 'summary_large_image'),
      `<script type="application/ld+json">${json}</script>`,
    ]),
    ...(path === '/' ? ['<link rel="preload" as="image" type="image/webp" href="/img/factory-line.webp" imagesrcset="/img/factory-line-sm.webp 720w, /img/factory-line.webp 1400w" imagesizes="100vw" fetchpriority="high" />'] : []),
  ].join('\n    ');
}

const template = await readFile(join(OUT, 'index.html'), 'utf8');
const page = (path) => template
  .replace('<!--head-->', () => headTags(path))
  .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-path="${path}">${render(path)}</div>`);

for (const path of ROUTES) await save(`${path}index.html`, page(path));
await save('404.html', page('/404/').replace(' data-path="/404/"', ''));

await save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
await save('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

const headers = Object.entries(securityHeaders);
await save('_headers', `/*\n${headers.map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
await save('vercel.json', JSON.stringify({ trailingSlash: true, headers: [{ source: '/(.*)', headers: headers.map(([key, value]) => ({ key, value })) }] }, null, 2));
await rm('.ssr', { recursive: true });
console.log(`Saved ${ROUTES.length} pages.`);
