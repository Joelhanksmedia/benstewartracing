/* Builds a static page for every press release in data.js, plus sitemap.xml.
   Run after editing NEWS in data.js:   node build.js
   Output: news/<id>.html (served at /news/<id>) and sitemap.xml */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = 'https://benstewartracing.com';
const ROOT = __dirname;
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8') + ';this.NEWS=NEWS;', ctx);
const NEWS = ctx.NEWS;

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const abs = p => /^https?:/.test(p) ? p : `${SITE}/${p.replace(/^\//, '')}`;
const paras = body => body.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
const summary = body => {
  const t = paras(body)[0] || '';
  if (t.length <= 158) return t;
  return t.slice(0, 155).replace(/\s+\S*$/, '') + '…';
};
/* Only full dates ("Oct 11, 2026") become an ISO date; month-only dates are left out */
const isoDate = d => {
  if (!/\d{1,2},\s*\d{4}/.test(d || '')) return null;
  const t = new Date(d + ' 12:00 UTC');
  return isNaN(t) ? null : t.toISOString().slice(0, 10);
};

const outDir = path.join(ROOT, 'news');
/* Remove old story pages but keep news/index.html (the news list page) */
for (const f of fs.readdirSync(outDir)) if (f !== 'index.html' && f.endsWith('.html')) fs.unlinkSync(path.join(outDir, f));

const releases = NEWS.filter(n => !n.url);
for (const n of releases) {
  const url = `${SITE}/news/${n.id}`;
  const title = `${n.title} | Ben Stewart Racing`;
  const desc = summary(n.body);
  const date = isoDate(n.date);
  const images = [n.image, ...(n.photos || [])].map(abs);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: n.title,
    description: desc,
    image: images,
    ...(date ? { datePublished: date } : {}),
    author: { '@type': 'Organization', name: 'Ben Stewart Racing', url: SITE },
    publisher: { '@type': 'Organization', name: 'Ben Stewart Racing', logo: { '@type': 'ImageObject', url: abs('images/logo.png') } },
    about: { '@type': 'Person', name: 'Ben Stewart', url: SITE },
    mainEntityOfPage: url
  };
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<base href="/">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" href="images/icon-192.png">
<link rel="apple-touch-icon" href="images/apple-touch-icon.png">
<meta name="theme-color" content="#0a0a0a">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Ben Stewart Racing">
<meta property="og:title" content="${esc(n.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(abs(n.image))}">
<meta name="twitter:card" content="summary_large_image">
${date ? `<meta property="article:published_time" content="${date}">\n` : ''}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body data-page="article" data-id="${esc(n.id)}">
<div class="art-hero"><img src="${esc(n.image)}" alt="${esc(n.title)}"></div>
<article class="art">
  <a class="back" href="/news/">&larr; All news</a>
  <h1>${esc(n.title)}</h1>
  ${n.date ? `<time${date ? ` datetime="${date}"` : ''}>${esc(n.date)}</time>` : '<div style="height:40px"></div>'}
  ${paras(n.body).map(p => `<p>${esc(p)}</p>`).join('\n  ')}
  ${n.photos && n.photos.length ? `<div class="art-photos">${n.photos.map(p => `<img src="${esc(p)}" alt="" loading="lazy">`).join('')}</div>` : ''}
</article>
<section class="grey" style="margin-top:60px">
  <div class="wrap">
    <div class="row-head"><h2 class="title left">More News</h2><a class="link" href="/news/">All news</a></div>
    <div class="news" id="more"></div>
  </div>
</section>

<script src="data.js"></script>
<script src="site.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(outDir, `${n.id}.html`), html);
}

/* Sitemap */
const today = new Date().toISOString().slice(0, 10);
const pages = ['', 'news/', 'results', 'about', 'gallery', 'contact', 'schedule'];
const urls = [
  ...pages.map(p => ({ loc: `${SITE}/${p}`, lastmod: today })),
  ...releases.map(n => ({ loc: `${SITE}/news/${n.id}`, lastmod: isoDate(n.date) }))
];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);

console.log(`Built ${releases.length} news pages and sitemap.xml (${urls.length} URLs)`);
