/*
  Builds a real, shareable HTML page for every project in projects.js that has `page: "/work/<slug>/"`,
  plus sitemap.xml and robots.txt.

  Run it after editing projects.js:   node build-pages.js
  (Netlify runs it for you on every deploy: see netlify.toml)
*/
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://satyamux.com';           // your domain, no trailing slash
const ROOT = __dirname;

global.window = {};
require(path.join(ROOT, 'projects.js'));
require(path.join(ROOT, 'story-render.js'));
const SITE = window.SITE || {};
const ALL = window.PROJECTS || [];
const PAGES = ALL.filter(p => p.page);
const LOGO = fs.readFileSync(path.join(ROOT, 'assets', 'logo.svg'), 'utf8').trim();
const BIO = SITE.bio || '';

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = u => /^https?:/.test(u) ? u : SITE_URL + '/' + String(u).replace(/^\//, '');
const rel = u => '/' + String(u || '').replace(/^\//, '');

function page(p, i) {
  const url = SITE_URL + p.page;
  const title = p.title + ' — Case study by Satyam Pundhir';
  const desc = p.seoDescription || p.summary;
  const share = abs(p.shareImage || p.cover || p.image);
  const story = (p.story || []).filter((b, k) => !(k === 0 && b.type === 'lead'));
  const body = window.storyHTML(story, rel(p.storyBase));
  const others = PAGES.filter(o => o !== p);
  const facts = [['Client', p.client], ['Role', p.role], ['Platform', p.device === 'phone' ? 'Mobile app' : (p.kind || 'Web')], ['Year', p.year]].filter(f => f[1]);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CreativeWork', name: p.title, headline: p.title, description: desc, url, image: share,
        author: { '@id': SITE_URL + '/#person' }, about: p.kind, keywords: (p.skills || []).join(', '), dateCreated: p.year || undefined },
      { '@type': 'Person', '@id': SITE_URL + '/#person', name: 'Satyam Pundhir', jobTitle: 'Senior Product Designer', url: SITE_URL + '/',
        sameAs: (SITE.profiles || []).map(x => x.url) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Work', item: SITE_URL + '/#work' },
        { '@type': 'ListItem', position: 2, name: p.title, item: url }] }
    ]
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Satyam Pundhir — Product Designer">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${share}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${share}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&amp;family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#06070D;color:#EEF0F7;font-family:"DM Sans",ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.5}
.disp{font-family:"Archivo",ui-sans-serif,system-ui,sans-serif}
.mono{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace}
a{color:#C8F25C}
a:focus-visible,button:focus-visible{outline:2px solid #C8F25C;outline-offset:3px;border-radius:8px}
.wrap{max-width:1080px;margin:0 auto;padding:0 24px}
.btn{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 24px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px;transition:transform .25s ease,background-color .25s ease,box-shadow .25s ease}
.btn:hover{transform:translateY(-2px)}
.btn-primary{background:#C8F25C;color:#06070D}
.btn-primary:hover{background:#E4FF9A;box-shadow:0 0 0 6px rgba(200,242,92,.15)}
.btn-ghost{border:1px solid rgba(255,255,255,.3);color:#EEF0F7}
.case-step{transition:border-color .3s ease}
.case-step:hover{border-color:rgba(200,242,92,.45) !important}
.reveal{animation:up .6s cubic-bezier(.2,.7,.2,1) both}
@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.reveal{animation:none}.btn:hover{transform:none}}
@media (max-width:520px){.navbtns .btn{padding:0 14px;font-size:14px}}
.skip{position:absolute;left:-9999px}
.skip:focus{left:12px;top:12px;z-index:50;background:#C8F25C;color:#06070D;padding:8px 14px;border-radius:8px}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:1px;margin:0;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.12)}
.facts div{background:#0B0D18;padding:18px 20px}
.facts dt{font-size:11px;letter-spacing:.12em;color:#A3A8BD}
.facts dd{margin:6px 0 0;font-size:16px;font-weight:600}
.more{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px}
.more a{display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:20px;background:#0D1022;border:1px solid rgba(255,255,255,.12);text-decoration:none;color:#EEF0F7;transition:border-color .3s ease,transform .3s ease}
.more a:hover{border-color:rgba(200,242,92,.5);transform:translateY(-3px)}
.more img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:50% 0;border-radius:12px;background:#F4F6FB}
</style>
</head>
<body>
<a href="#main" class="skip">Skip to content</a>
<header style="position:sticky;top:0;z-index:20;background:rgba(6,7,13,.8);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.08)">
<nav aria-label="Primary" class="wrap" style="max-width:1280px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:12px;padding-bottom:12px">
<a href="/" aria-label="Satyam Pundhir, home" style="display:flex">${LOGO}</a>
<div class="navbtns" style="display:flex;gap:8px">
<a class="btn btn-ghost" href="/#work" style="min-height:44px">All work</a>
<a class="btn btn-primary" href="/?lead=1" style="min-height:44px">Let's talk</a>
</div>
</nav>
</header>
<main id="main">
<article>
<div class="wrap reveal" style="padding-top:56px;display:flex;flex-direction:column;gap:24px">
<nav aria-label="Breadcrumb" class="mono" style="font-size:12px;letter-spacing:.1em;color:#A3A8BD"><a href="/#work" style="color:#A3A8BD">WORK</a> / CASE STUDY ${String(i + 1).padStart(2, '0')}</nav>
<span class="mono" style="font-size:12px;letter-spacing:.14em;color:#7DD3FC">${esc((p.kind || '').toUpperCase())}</span>
<h1 class="disp" style="margin:0;font-size:clamp(34px,5.4vw,64px);line-height:1.04;letter-spacing:-0.03em;font-weight:700">${esc(p.title)}</h1>
<p style="margin:0;font-size:clamp(18px,2vw,21px);line-height:1.6;color:#DADDE8;max-width:860px">${esc(p.intro || p.summary)}</p>
<dl class="facts">${facts.map(f => `<div><dt class="mono">${esc(f[0].toUpperCase())}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
<img src="${esc(rel(p.cover || p.image))}" alt="${esc(p.title)}: key screens" style="display:block;width:100%;height:auto;border-radius:22px;border:1px solid rgba(255,255,255,.12);background:#0D1022">
</div>
<div class="wrap" style="padding-top:48px;display:flex;flex-direction:column;gap:40px">
${body}
</div>
</article>
<section class="wrap" aria-labelledby="cta" style="padding-top:72px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;padding:32px;border-radius:24px;background:#0D1022;border:1px solid rgba(200,242,92,.35)">
<div style="display:flex;flex-direction:column;gap:6px;max-width:620px">
<h2 id="cta" class="disp" style="margin:0;font-size:clamp(24px,3vw,32px);letter-spacing:-0.02em">Have a product like this to ship?</h2>
<p style="margin:0;color:#C9CDDC">Send a short brief and I'll reply within 24 hours.</p>
</div>
<div style="display:flex;flex-wrap:wrap;gap:12px">
<a class="btn btn-primary" href="/?lead=1">Send a project brief</a>
<a class="btn btn-ghost" href="/#contact">Other ways to reach me</a>
</div>
</div>
</section>
<section class="wrap" aria-labelledby="more" style="padding-top:64px">
<h2 id="more" class="disp" style="margin:0 0 20px;font-size:clamp(22px,2.6vw,28px)">More case studies</h2>
<div class="more">${others.map(o => `<a href="${o.page}"><img src="${esc(rel(o.image))}" alt="" loading="lazy"><span class="mono" style="font-size:11px;letter-spacing:.12em;color:#7DD3FC">${esc((o.kind || '').toUpperCase())}</span><strong class="disp" style="font-size:19px;line-height:1.3">${esc(o.title)} →</strong></a>`).join('')}</div>
<p style="margin:20px 0 0"><a href="/#work">See all work on the homepage →</a></p>
</section>
</main>
<footer class="wrap" style="padding-top:64px;padding-bottom:48px">
<div style="border-top:1px solid rgba(255,255,255,.14);padding-top:28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:24px">
<div style="display:flex;flex-direction:column;gap:10px">
<span class="mono" style="font-size:11px;letter-spacing:.12em;color:#A3A8BD">ABOUT</span>
<p style="margin:0;font-size:15px;line-height:1.65;color:#C9CDDC">${esc(BIO)}</p>
</div>
<div style="display:flex;flex-direction:column;gap:8px;font-size:15px">
<span class="mono" style="font-size:11px;letter-spacing:.12em;color:#A3A8BD">ELSEWHERE</span>
${(SITE.profiles || []).map(x => `<a href="${esc(x.url)}" rel="me">${esc(x.label)} ↗</a>`).join('\n')}
${SITE.resume ? `<a href="${esc(SITE.resume)}">Resume (PDF) ↓</a>` : ''}
<a href="/#contact">Contact →</a>
</div>
</div>
<p style="margin:28px 0 0;font-size:13px;color:#A3A8BD">© ${new Date().getFullYear()} Satyam Pundhir · Senior Product Designer</p>
</footer>
</body>
</html>
`;
}

PAGES.forEach((p, i) => {
  const dir = path.join(ROOT, p.page.replace(/^\/|\/$/g, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(p, i));
  console.log('built', p.page);
});

const today = new Date().toISOString().slice(0, 10);
const urls = [SITE_URL + '/'].concat(PAGES.map(p => SITE_URL + p.page));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('built sitemap.xml and robots.txt');
