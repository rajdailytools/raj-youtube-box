import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SITE_CONFIG } from '../src/config/site';
import { CATEGORIES, TOOLS } from '../src/data/tools';
import { GUIDES } from '../src/data/guides';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const baseUrl = SITE_CONFIG.url.replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);

const latestToolDate =
  TOOLS.map((t) => t.addedDate)
    .sort()
    .pop() || today;

const entries: SitemapEntry[] = [];
const seen = new Set<string>();

function addEntry(path: string, lastmod: string, changefreq: SitemapEntry['changefreq'], priority: string) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const loc = `${baseUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;
  if (seen.has(loc)) return;
  seen.add(loc);
  entries.push({ loc, lastmod, changefreq, priority });
}

// Public static pages
addEntry('/', latestToolDate, 'weekly', '1.0');
addEntry('/tools', latestToolDate, 'weekly', '0.9');
addEntry('/categories', latestToolDate, 'weekly', '0.8');
addEntry('/guides', today, 'weekly', '0.9');
addEntry('/network', today, 'monthly', '0.8');

// Category pages
for (const cat of CATEGORIES) {
  if (TOOLS.some((t) => t.category === cat.id)) {
    addEntry(`/categories/${cat.id}`, latestToolDate, 'weekly', '0.8');
  }
}

// Published tool pages only
for (const tool of TOOLS) {
  if (tool.status === 'published') {
    addEntry(tool.path, tool.addedDate || today, 'monthly', '0.9');
  }
}

// Educational creator guides
for (const guide of GUIDES) {
  addEntry(`/guides/${guide.slug}`, guide.updatedDate || today, 'monthly', '0.8');
}

// Core trust, founder personal brand & legal pages
addEntry('/about', today, 'monthly', '0.7');
addEntry('/about-founder', today, 'monthly', '0.8');
addEntry('/contact', today, 'monthly', '0.6');
addEntry('/privacy-policy', today, 'monthly', '0.4');
addEntry('/terms-and-conditions', today, 'monthly', '0.4');
addEntry('/disclaimer', today, 'monthly', '0.4');

const escapeXml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const publicDir = resolve(process.cwd(), 'public');
mkdirSync(publicDir, { recursive: true });
const outPath = resolve(publicDir, 'sitemap.xml');
writeFileSync(outPath, xml, 'utf-8');

console.log(
  `Generated sitemap.xml with ${entries.length} URLs (${TOOLS.length} published tools, ${CATEGORIES.length} categories, ${GUIDES.length} guides, founder & network pages).`
);
