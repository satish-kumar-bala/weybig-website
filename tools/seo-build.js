#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(here, '../dist');
const {
  SITE,
  ROUTES,
  INDEXABLE
} = await import(new URL('../src/seo/routes.js', import.meta.url).href);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const urlFor = p => p === '/' ? `${SITE.origin}/` : `${SITE.origin}${p}`;
function headFor(r) {
  const title = r.title || SITE.title;
  const desc = r.description || SITE.description;
  const url = urlFor(r.path);
  return [`<title>${esc(title)}</title>`, `<meta name="description" content="${esc(desc)}" />`, `<link rel="canonical" href="${esc(url)}" />`, `<meta property="og:type" content="website" />`, `<meta property="og:site_name" content="${esc(SITE.name)}" />`, `<meta property="og:title" content="${esc(title)}" />`, `<meta property="og:description" content="${esc(desc)}" />`, `<meta property="og:url" content="${esc(url)}" />`, ...imageTags(r, title), `<meta name="twitter:title" content="${esc(title)}" />`, `<meta name="twitter:description" content="${esc(desc)}" />`, `<script type="application/ld+json">${jsonLd(r, title, desc, url)}</script>`].join('\n\t\t');
}
function imageTags(r, title) {
  const card = r.share || 'home';
  const file = path.join(DIST, 'images', 'share', `${card}.jpg`);
  if (!fs.existsSync(file)) {
    console.error(`[seo] share card missing: ${file} — run python tools/make-share-cards.py`);
    process.exit(1);
  }
  const img = `${SITE.origin}/images/share/${card}.jpg`;
  return [`<meta property="og:image" content="${img}" />`, `<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`, `<meta property="og:image:alt" content="${esc(title)}" />`, `<meta name="twitter:card" content="summary_large_image" />`, `<meta name="twitter:image" content="${img}" />`];
}
const ORG = {
  '@type': 'Organization',
  '@id': `${SITE.origin}/#org`,
  name: SITE.name,
  url: `${SITE.origin}/`,
  email: 'contact@weybig.com'
};
function jsonLd(r, title, desc, url) {
  const graph = [];
  if (r.path === '/') {
    graph.push(ORG, {
      '@type': 'WebSite',
      '@id': `${SITE.origin}/#site`,
      name: SITE.name,
      url: `${SITE.origin}/`,
      publisher: {
        '@id': ORG['@id']
      }
    });
  }
  graph.push({
    '@type': 'WebPage',
    name: title,
    description: desc,
    url,
    isPartOf: {
      '@id': `${SITE.origin}/#site`
    }
  });
  if (r.app) {
    const app = {
      '@type': 'SoftwareApplication',
      name: r.app.name,
      description: r.blurb || desc,
      applicationCategory: r.app.category,
      url,
      image: `${SITE.origin}/images/share/${r.share || 'home'}.jpg`,
      publisher: ORG
    };
    if (r.app.os) app.operatingSystem = r.app.os;
    if (r.app.features) app.featureList = r.app.features;
    if (r.app.free) app.offers = {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR'
    };
    graph.push(app);
  }
  if (r.faq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: r.faq.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: a
        }
      }))
    });
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph
  }).replace(/</g, '\\u003c');
}
const LEGAL = ['/terms', '/privacy', '/refund-cancellation'];
function llmsTxt() {
  const line = r => `- [${r.h1 || r.title}](${urlFor(r.path)}): ${r.blurb || r.description}`;
  return [`# ${SITE.name}`, '', `> ${SITE.description}`, '', 'Contact: contact@weybig.com', '', '## Products', ...INDEXABLE.filter(r => r.app).map(line), '', '## Pages', ...INDEXABLE.filter(r => !r.app && !LEGAL.includes(r.path)).map(line), '', '## Optional', ...INDEXABLE.filter(r => LEGAL.includes(r.path)).map(line), ''].join('\n');
}
function bodyFor(r) {
  const links = INDEXABLE.filter(x => x.path !== r.path).map(x => `<li><a href="${x.path}">${esc(x.h1 || x.title)}</a></li>`).join('');
  const products = r.path === '/' ? `<h2>Products</h2>${INDEXABLE.filter(x => x.app).map(x => `<h3><a href="${x.path}">${esc(x.h1 || x.title)}</a></h3><p>${esc(x.blurb || x.description)}</p>${x.path === '/ekko' && x.app.features ? `<ul>${x.app.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}`).join('')}` : '';
  return ['<div id="seo-static">', `<h1>${esc(r.h1 || r.title || SITE.name)}</h1>`, `<p>${esc(r.blurb || r.description || SITE.description)}</p>`, r.app && r.app.features ? `<h2>Features</h2><ul>${r.app.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : '', r.faq ? `<h2>Questions</h2>${r.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}` : '', products, `<nav aria-label="Site"><ul>${links}</ul></nav>`, '</div>'].join('');
}
function pageFor(shell, r) {
  let html = shell;
  html = html.replace(/\s*<title>[^<]*<\/title>/i, '');
  html = html.replace(/<\/head>/i, `\t\t${headFor(r)}\n\t</head>`);
  html = html.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${bodyFor(r)}</div>`);
  return html;
}
function writePage(r, html) {
  const out = r.path === '/' ? path.join(DIST, 'index.html') : path.join(DIST, r.path.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(out), {
    recursive: true
  });
  fs.writeFileSync(out, html, 'utf8');
  return path.relative(DIST, out).replace(/\\/g, '/');
}
function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = INDEXABLE.map(r => `\t<url>\n\t\t<loc>${urlFor(r.path)}</loc>\n\t\t<lastmod>${today}</lastmod>\n` + `\t\t<changefreq>weekly</changefreq>\n\t\t<priority>${r.priority || '0.5'}</priority>\n\t</url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
function robots() {
  return ['User-agent: *', 'Allow: /', '', '# Owner-only and transactional pages. Their noindex tag is set client-side,', '# which a non-rendering crawler never sees — this is the real instruction.', 'Disallow: /admin', 'Disallow: /pay', 'Disallow: /recharge', '', `Sitemap: ${SITE.origin}/sitemap.xml`, ''].join('\n');
}
const shellPath = path.join(DIST, 'index.html');
if (!fs.existsSync(shellPath)) {
  console.error(`[seo] no build found at ${shellPath} — run vite build first.`);
  process.exit(1);
}
const shell = fs.readFileSync(shellPath, 'utf8');
const written = ROUTES.map(r => writePage(r, pageFor(shell, r)));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap(), 'utf8');
fs.writeFileSync(path.join(DIST, 'robots.txt'), robots(), 'utf8');
fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsTxt(), 'utf8');
console.log(`[seo] ${written.length} pages written (${INDEXABLE.length} in sitemap):\n  ${written.join('\n  ')}`);
