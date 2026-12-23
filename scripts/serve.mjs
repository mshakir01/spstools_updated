/* Serves dist/ with the live security headers: npm run serve */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { securityHeaders } from './security.mjs';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  const file = join('dist', path.endsWith('/') ? `${path}index.html` : path);
  const send = (status, body, type) => res.writeHead(status, { ...securityHeaders, 'Content-Type': type }).end(body);
  try { send(200, await readFile(file), TYPES[extname(file)] ?? 'application/octet-stream'); }
  catch { send(404, await readFile('dist/404.html'), TYPES['.html']); }
}).listen(4173, '127.0.0.1', () => console.log('http://localhost:4173'));
