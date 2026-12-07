import fs from 'node:fs/promises';
import { avenues } from '../src/data/avenues.js';
import { projects } from '../src/data/projects.js';
import { news } from '../src/data/news.js';
const base = process.env.VITE_SITE_URL;
if (!base) {
  console.log('Sitemap not generated: set VITE_SITE_URL to the confirmed public origin.');
  process.exit(0);
}
const url = new URL(base);
if (!['https:', 'http:'].includes(url.protocol))
  throw new Error('VITE_SITE_URL must be an HTTP(S) URL');
const routes = [
  '/',
  '/about',
  '/avenues',
  '/projects',
  '/board',
  '/news',
  '/gallery',
  '/contact',
  '/join',
  ...avenues.map((a) => `/avenues/${a.slug}`),
  ...projects.map((p) => `/projects/${p.slug}`),
  ...news.map((n) => `/news/${n.slug}`),
];
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
await fs.writeFile(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => `\n<url><loc>${escape(new URL(r, url).href)}</loc></url>`).join('')}\n</urlset>\n`,
);
await fs.writeFile(
  'public/robots.txt',
  `User-agent: *\nDisallow:\nSitemap: ${new URL('/sitemap.xml', url).href}\n`,
);
console.log(`Prepared ${routes.length} sitemap URLs.`);
