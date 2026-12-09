// LaptopParts BD — static site builder
// Usage:  node build.js [SITE_URL]
// Produces ./dist : one SEO page per brand, model, part category and model×part,
// plus sitemap.xml, robots.txt, favicon set, manifest, .htaccess and 404 page.
const fs = require('fs'), path = require('path'), vm = require('vm'), { execSync } = require('child_process');

const SITE = (process.argv[2] || 'https://laptoppartsbd.com').replace(/\/$/, '');
const SRC = path.join(__dirname, 'laptopparts.html');
const BRAND = path.join(__dirname, 'brand');
const OUT = path.basename(__dirname) === 'source' ? path.join(__dirname, '..', 'dist') : path.join(__dirname, 'dist');
const hasTool = t => { try { execSync(`command -v ${t}`, { stdio: 'pipe' }); return true } catch { return false } };
const IMG = hasTool('rsvg-convert') && hasTool('convert'); // without these tools, existing images in dist/assets are kept

const html = fs.readFileSync(SRC, 'utf8');
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const appJs = scripts[scripts.length - 1][1];
let bodyShell = html.slice(html.indexOf('<body>') + 6, html.lastIndexOf('<script>'));
// non-SEO UI (bottom nav, slide menu, cart drawer, modal, floating buttons) is injected by app.js to keep pages small
const cut = bodyShell.indexOf('<nav class="bnav"');
const extraUI = bodyShell.slice(cut).trim();
bodyShell = bodyShell.slice(0, cut);
// inline logo SVGs → shared file
bodyShell = bodyShell.replace(/<svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">[\s\S]*?<\/svg>/g, '<img src="/assets/logo-mark.svg" width="40" height="40" alt="LaptopParts BD">');

// ---- load data + helpers from the app (everything before the views) ----
const pre = appJs.split('/* ===================== VIEWS')[0];
const noop = () => { };
const ctx = { window: { addEventListener: noop }, document: { referrer: '', title: '' }, location: { search: '', hostname: 'x', pathname: '/', hash: '' }, navigator: { userAgent: 'build' }, sessionStorage: { getItem: () => null, setItem: noop }, URLSearchParams, URL, console, setTimeout, fetch: () => Promise.reject(new Error('build')) };
ctx.addEventListener = noop;
vm.createContext(ctx);
const D = vm.runInContext(pre + ';({BRANDS,MODELS,PARTS,COND,offers,TIER,tk,bn,h,symFor,BY,PBY,REG,regionOf,esc,modelArt,UNIV_ITEMS})', ctx);
const { BRANDS, MODELS, PARTS, offers, TIER, tk, h, symFor, REG, regionOf, esc, modelArt, UNIV_ITEMS } = D;

// ---- output dirs ----
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f !== 'assets') fs.rmSync(path.join(OUT, f), { recursive: true, force: true }); // keep generated images
fs.mkdirSync(path.join(OUT, 'assets', 'brands'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets', 'models'), { recursive: true });
// cache-busting version: changes whenever app code or styles change
const ASSET_V = require('crypto').createHash('md5').update(css + appJs).digest('hex').slice(0, 10);
fs.writeFileSync(path.join(OUT, 'assets', 'style.css'), css.trim());
// charger / RAM facts per model (from the old site), loaded by product pages on demand
if (fs.existsSync(path.join(__dirname, 'specs.json'))) fs.copyFileSync(path.join(__dirname, 'specs.json'), path.join(OUT, 'assets', 'specs.json'));
// real model photos (from the old site) → /assets/models/<slug>.webp
const MPH = path.join(__dirname, 'model-photos');
if (fs.existsSync(MPH)) for (const f of fs.readdirSync(MPH)) fs.copyFileSync(path.join(MPH, f), path.join(OUT, 'assets', 'models', f));
fs.writeFileSync(path.join(OUT, 'assets', 'app.js'), `if(!document.getElementById('bnav'))document.body.insertAdjacentHTML('beforeend',${JSON.stringify(extraUI)});\n` + appJs.trim());

// ---- brand assets ----
fs.copyFileSync(path.join(BRAND, 'logo-mark.svg'), path.join(OUT, 'favicon.svg'));
fs.copyFileSync(path.join(BRAND, 'logo-mark.svg'), path.join(OUT, 'assets', 'logo-mark.svg'));
fs.copyFileSync(path.join(BRAND, 'logo-full.svg'), path.join(OUT, 'assets', 'logo.svg'));
fs.copyFileSync(path.join(BRAND, 'logo-full-white.svg'), path.join(OUT, 'assets', 'logo-white.svg'));
const sh = c => { if (IMG) execSync(c, { stdio: 'pipe' }); };
for (const s of [16, 32, 48, 192, 512]) sh(`rsvg-convert -w ${s} -h ${s} "${BRAND}/logo-mark.svg" -o "${OUT}/assets/icon-${s}.png"`);
sh(`rsvg-convert -w 180 -h 180 "${BRAND}/logo-mark.svg" -o "${OUT}/assets/apple-touch-icon.png"`);
sh(`convert "${OUT}/assets/icon-16.png" "${OUT}/assets/icon-32.png" "${OUT}/assets/icon-48.png" "${OUT}/assets/favicon.ico"`);
for (const f of ['favicon.ico', 'apple-touch-icon.png']) if (fs.existsSync(path.join(OUT, 'assets', f))) fs.copyFileSync(path.join(OUT, 'assets', f), path.join(OUT, f));
sh(`rsvg-convert -w 1320 "${BRAND}/logo-full.svg" -o "${OUT}/assets/logo.png"`);
sh(`rsvg-convert -w 1200 -h 630 "${BRAND}/og-image.svg" -o "${OUT}/assets/og-image.png"`);
// per-model share/product images (illustration + name), rendered in parallel
const OGD = path.join(__dirname, '..', 'og-out'), TMP = path.join(__dirname, '.og-tmp');
fs.mkdirSync(OGD, { recursive: true }); fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP);
const markInner = fs.readFileSync(path.join(BRAND, 'logo-mark.svg'), 'utf8').split('\n').slice(1).join('\n').replace('</svg>', '').replace(/lpg/g, 'lpgP');
const xmlEsc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (const m of MODELS) {
  if (fs.existsSync(path.join(OGD, m.slug + '.jpg'))) continue; // already generated
  const art = modelArt(m).replace('<svg viewBox="0 0 100 70"', '<svg x="730" y="200" width="430" height="301" viewBox="0 0 100 70"');
  const fs1 = m.full.length > 24 ? 50 : 62;
  fs.writeFileSync(path.join(TMP, m.slug + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><defs><linearGradient id="bgP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f7ff"/><stop offset="1" stop-color="#d6e2ff"/></linearGradient></defs><rect width="1200" height="630" fill="url(#bgP)"/><circle cx="910" cy="320" r="260" fill="#1d4ed8" opacity=".08"/>${art}<g transform="translate(70 60) scale(1.3)">${markInner}</g><text x="170" y="118" font-family="Inter, Arial" font-weight="800" font-size="40" fill="#14213d">Laptop<tspan fill="#1d4ed8">Parts</tspan> <tspan fill="#ea580c">BD</tspan></text><text x="70" y="290" font-family="Inter, Arial" font-weight="800" font-size="${fs1}" fill="#14213d">${xmlEsc(m.full)}</text><text x="70" y="360" font-family="Inter, Arial" font-weight="700" font-size="38" fill="#1d4ed8">Display · Keyboard · Battery · All Parts</text><text x="70" y="415" font-family="Inter, Arial" font-weight="600" font-size="30" fill="#5b6475">Original · Copy · Used — Cash on Delivery</text><rect x="70" y="470" width="430" height="64" rx="32" fill="#25d366"/><text x="285" y="512" text-anchor="middle" font-family="Inter, Arial" font-weight="800" font-size="29" fill="#fff">WhatsApp 01974585757</text></svg>`);
}
if (fs.readdirSync(TMP).length) sh(`cd "${TMP}" && ls *.svg | xargs -P 8 -I{} sh -c 'rsvg-convert -w 1200 "{}" | convert png:- -resize 1000x -quality 70 "${OGD}/$(basename {} .svg).jpg"'`);
fs.rmSync(TMP, { recursive: true, force: true });
// share images live in R2 (keeps the Pages deployment under its 20,000-file limit); upload with tools/upload_og.py
// Google AdSense publisher (also editable in Admin → সাইট সেটিংস; this puts the tag in every page's <head> for Google's site check)
const ADS_PUB = process.env.ADS_PUB || 'ca-pub-7129731267982735';
const OG_BASE = process.env.OG_BASE || 'https://media.storemart.com.bd/laptoppartsbd/og';
const ogOf = m => `${OG_BASE}/${m.slug}.jpg`;
fs.writeFileSync(path.join(OUT, 'site.webmanifest'), JSON.stringify({
  name: 'LaptopParts BD — ল্যাপটপ পার্টস', short_name: 'LaptopParts', start_url: '/', display: 'standalone',
  background_color: '#ffffff', theme_color: '#0b6e4f', lang: 'bn',
  icons: [{ src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' }]
}, null, 1));

// ---- page template ----
const minP = (m, p) => Math.min(...offers(m, p).map(o => o.price));
const sku = (m, p) => 'LP-' + (h(m.slug + p.k) % 90000 + 10000);
const ORG = { "@context": "https://schema.org", "@type": "Store", "@id": SITE + "/#store", "name": "LaptopParts BD", "url": SITE + "/", "logo": SITE + "/assets/logo.png", "image": SITE + "/assets/og-image.png", "description": "Laptop spare parts marketplace in Bangladesh: new, copy and used parts for all laptop models", "telephone": "+8801974585757", "email": "info@laptoppartsbd.com", "areaServed": "BD", "currenciesAccepted": "BDT", "paymentAccepted": "Cash, bKash, Nagad, Rocket", "priceRange": "৳৳", "address": { "@type": "PostalAddress", "addressLocality": "Dhaka", "addressCountry": "BD" }, "contactPoint": { "@type": "ContactPoint", "telephone": "+8801974585757", "contactType": "customer service", "availableLanguage": ["Bengali", "English"] } };
const crumbs = list => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": list.map(([n, u], i) => ({ "@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u })) });
const urls = [];
// every product link the old laptoppartsbd.com (Lovable) site had in Google: keep each one as a real page
const OLD_URLS = fs.existsSync(path.join(__dirname, 'old_site_urls.txt')) ? fs.readFileSync(path.join(__dirname, 'old_site_urls.txt'), 'utf8').split(/\s+/).filter(Boolean) : [];
const OLDP = new Set(OLD_URLS.map(u => u.replace(/^\/|\/$/g, '').split('/')).filter(p => p[0] === 'parts' && p.length === 3 && p[2] !== 'ram' && p[2] !== 'ssd').map(p => p[1] + '/' + p[2]));
const SEO = new Set(['display', 'keyboard', 'battery', 'charger', 'motherboard', 'hinges']); // prerendered product pages (Cloudflare free plan: 20k files)
const VALID = new Date(Date.now() + 180 * 864e5).toISOString().slice(0, 10);
const SHIP = { "@type": "OfferShippingDetails", "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "BD" }, "shippingRate": { "@type": "MonetaryAmount", "value": 130, "currency": "BDT" }, "deliveryTime": { "@type": "ShippingDeliveryTime", "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" }, "transitTime": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 4, "unitCode": "DAY" } } };
const RETURNS = { "@type": "MerchantReturnPolicy", "applicableCountry": "BD", "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow", "merchantReturnDays": 7, "returnMethod": "https://schema.org/ReturnByMail", "returnFees": "https://schema.org/FreeReturn" };

function page({ url, route, title, desc, keywords = '', body, ld = [], prio = 0.5, ogType = 'website', robots = 'index,follow,max-image-preview:large', og = SITE + '/assets/og-image.png' }) {
  const canon = SITE + url;
  const shell = bodyShell.replace('<main id="app"></main>', `<main id="app">${body}</main>`);
  const doc = `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">\n` : ''}<meta name="robots" content="${robots}">
<link rel="canonical" href="${canon}">
<link rel="alternate" hreflang="bn-BD" href="${canon}">
<meta name="theme-color" content="#0b6e4f">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="LaptopParts BD">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="bn_BD">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=${ASSET_V}">
${ADS_PUB && !/noindex/.test(robots) && !/^(cart|login|register|account|admin)/.test(route) ? `<meta name="google-adsense-account" content="${ADS_PUB}"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_PUB}" crossorigin="anonymous"></script>\n` : ''}<script type="application/ld+json" id="ld-org">${JSON.stringify(ORG)}</script>
<script type="application/ld+json" id="ld-page">${ld.length ? JSON.stringify(ld.length === 1 ? ld[0] : ld) : ''}</script>
</head>
<body>${shell}<script>window.PB_STATIC=true;window.PB_ROUTE=${JSON.stringify(route)};</script>
<script src="/assets/app.js?v=${ASSET_V}" defer></script>
</body>
</html>`;
  if (url.endsWith('.html')) fs.writeFileSync(path.join(OUT, url), doc);
  else { const dir = path.join(OUT, url); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), doc); }
  if (prio != null) urls.push([url, prio]);
}

const wrap = (crumb, inner) => `<div class="phead"><div class="wrap"><div class="crumb">${crumb}</div>${inner}</div></div>`;
const linkList = items => `<ul class="seo-list">${items.map(([u, t]) => `<li><a href="${u}">${esc(t)}</a></li>`).join('')}</ul>`;
const D_COD = 'সারাদেশে ক্যাশ অন ডেলিভারি। কল/WhatsApp: 01974585757';
const bURL = b => `/brands/${b.slug}/`, mURL = m => `/${m.slug}/`, cURL = p => `/category/${p.k}/`, iURL = (m, p) => `/parts/${m.slug}/${p.k}/`; // same URL structure as the old laptoppartsbd.com site
// models that were on the old site get all 6 main product pages; newer models get 5 (hinges via the model page) to stay under 20,000 files
const OLDM = new Set([...OLDP].map(k => k.split('/')[0]).concat(OLD_URLS.map(u => u.replace(/^\/|\/$/g, '').split('/')).filter(p => p[0] === 'laptop' || p[0] === 'parts').map(p => p[1])));
const hasPage = (m, p) => OLDP.has(m.slug + '/' + p.k) || (SEO.has(p.k) && (p.k !== 'hinges' || OLDM.has(m.slug)));
const iL = (m, p) => hasPage(m, p) ? iURL(m, p) : mURL(m);
const bOf = m => BRANDS.find(b => b.name === m.brand);

// ---- home ----
page({
  url: '/', route: '', prio: 1.0,
  title: 'LaptopParts BD — ল্যাপটপ পার্টস, নতুন ও ইউজড | ডিসপ্লে, কিবোর্ড, ব্যাটারি',
  desc: `বাংলাদেশে ${MODELS.length}+ ল্যাপটপ মডেলের অরিজিনাল, কপি ও ইউজড পার্টস: HP, Dell, Lenovo, Asus, Acer, Apple MacBook, MSI, Microsoft Surface। ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, ফ্যান। ${D_COD}`,
  keywords: 'laptop parts bd, laptop parts price in bangladesh, laptop display price in bd, laptop battery price bd, laptop keyboard price bd, laptop hinge price bd, used laptop parts bd, macbook parts bd, hp laptop parts bd, dell laptop parts bd, lenovo laptop parts bd, ল্যাপটপ পার্টস, ল্যাপটপের ডিসপ্লে দাম, ল্যাপটপ ব্যাটারি দাম, ইউজড ল্যাপটপ পার্টস',
  ld: [{ "@context": "https://schema.org", "@type": "WebSite", "name": "LaptopParts BD", "url": SITE + "/", "inLanguage": "bn-BD", "potentialAction": { "@type": "SearchAction", "target": SITE + "/?q={search_term_string}#search", "query-input": "required name=search_term_string" } }],
  body: `<div class="wrap" style="padding:30px 16px"><h1>যেকোনো ল্যাপটপের যেকোনো পার্টস: নতুন ও ইউজড</h1><p>বাংলাদেশে সব ল্যাপটপের অরিজিনাল, কপি ও ইউজড পার্টস। ${D_COD}</p><h2>ব্র্যান্ড</h2>${linkList(BRANDS.map(b => [bURL(b), b.name + ' ল্যাপটপ পার্টস']))}<h2>পার্টস ক্যাটাগরি</h2>${linkList(PARTS.map(p => [cURL(p), 'ল্যাপটপ ' + p.bn + ' (' + p.en + ')']))}</div>`
});
page({ url: '/brands/', route: 'brands', prio: 0.8, title: 'সব ল্যাপটপ ব্র্যান্ডের পার্টস | LaptopParts BD', desc: `${BRANDS.length}টি ব্র্যান্ডের ল্যাপটপ পার্টস: ${BRANDS.slice(0, 12).map(b => b.name).join(', ')}। ${D_COD}`, body: wrap('<a href="/">হোম</a> › সব ব্র্যান্ড', '<h1>সব ব্র্যান্ড</h1>') + `<div class="wrap">${linkList(BRANDS.map(b => [bURL(b), b.name]))}</div>` });
page({ url: '/category/', route: 'cats', prio: 0.8, title: 'ল্যাপটপ পার্টস ক্যাটাগরি: ডিসপ্লে, কিবোর্ড, ব্যাটারি | LaptopParts BD', desc: `ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, মাদারবোর্ডসহ ${PARTS.length}টি ক্যাটাগরির ল্যাপটপ পার্টস। ${D_COD}`, body: wrap('<a href="/">হোম</a> › ক্যাটাগরি', '<h1>পার্টস ক্যাটাগরি</h1>') + `<div class="wrap">${linkList(PARTS.map(p => [cURL(p), p.bn]))}</div>` });
page({ url: '/models/', route: 'az', prio: 0.8, title: 'সব ল্যাপটপ মডেল A–Z, পার্টস দাম | LaptopParts BD', desc: `${BRANDS.length}টি ব্র্যান্ডের ${MODELS.length}টি ল্যাপটপ মডেলের পার্টস তালিকা A থেকে Z। ${D_COD}`, body: wrap('<a href="/">হোম</a> › সব মডেল A–Z', '<h1>সব ল্যাপটপ মডেল A–Z</h1>') + `<div class="wrap">${linkList(MODELS.slice().sort((a, b) => a.full.localeCompare(b.full, 'en', { numeric: true })).map(m => [mURL(m), m.full]))}</div>` });
page({ url: '/universal/', route: 'univ', prio: 0.8, title: 'ল্যাপটপ RAM, SSD, অ্যাডাপ্টার দাম বাংলাদেশে | LaptopParts BD', desc: `ল্যাপটপ RAM (DDR3L/DDR4/DDR5), SSD (SATA/NVMe), HDD, অ্যাডাপ্টার ও ওয়াইফাই কার্ডের দাম। ${D_COD}`, keywords: 'laptop ram price in bd, laptop ssd price in bd, nvme ssd price bd, ddr4 ram price bd, laptop adapter price bd, ল্যাপটপ র‍্যাম দাম, এসএসডি দাম', body: wrap('<a href="/">হোম</a> › ইউনিভার্সাল পার্টস', '<h1>ল্যাপটপ RAM, SSD, অ্যাডাপ্টার</h1>') + `<div class="wrap"><ul>${UNIV_ITEMS.map(u => `<li>${esc(u.name)}: ${tk(u.new)}${u.used ? ' (ইউজড ' + tk(u.used) + ')' : ''}</li>`).join('')}</ul></div>` });
page({ url: '/sell/', route: 'sell', prio: 0.6, title: 'ইউজড ল্যাপটপ পার্টস বিক্রি করুন, ফ্রি বিজ্ঞাপন | LaptopParts BD', desc: 'পুরনো বা নষ্ট ফোনের ভালো পার্টস বিক্রি করুন। ফ্রি বিজ্ঞাপন, ক্রেতা সরাসরি ফোন করবে। WhatsApp: 01974585757', body: wrap('<a href="/">হোম</a> › বিক্রি', '<h1>আপনার ইউজড পার্টস বিক্রি করুন</h1>') });

for (const [u, rt, t] of [['/login/', 'login', 'লগইন'], ['/register/', 'register', 'রেজিস্ট্রেশন'], ['/account/', 'account', 'আমার অ্যাকাউন্ট'], ['/admin/', 'admin', 'অ্যাডমিন প্যানেল']])
  page({ url: u, route: rt, prio: null, robots: 'noindex,nofollow', title: t + ' | LaptopParts BD', desc: 'LaptopParts BD ' + t, body: '<div class="empty" style="padding:60px">লোড হচ্ছে…</div>' });

page({ url: '/finder/', route: 'finder', prio: 0.7, title: 'ল্যাপটপ মডেল ফাইন্ডার: ব্র্যান্ড, সিরিজ, মডেল | LaptopParts BD', desc: `ব্র্যান্ড ও সিরিজ দিয়ে আপনার ল্যাপটপ মডেল খুঁজে সঠিক পার্টস অর্ডার করুন। ${D_COD}`, body: wrap('<a href="/">হোম</a> › মডেল ফাইন্ডার', '<h1>ল্যাপটপ মডেল ফাইন্ডার</h1>') });
page({ url: '/contact/', route: 'contact', prio: 0.5, title: 'যোগাযোগ ও সাহায্য | LaptopParts BD', desc: 'অর্ডার, ডেলিভারি, ওয়ারেন্টি ও দাম নিয়ে সাধারণ প্রশ্নের উত্তর। কল/WhatsApp: 01974585757', body: wrap('<a href="/">হোম</a> › যোগাযোগ', '<h1>যোগাযোগ ও সাহায্য</h1>') });
page({ url: '/request/', route: 'request', prio: 0.6, title: 'ল্যাপটপ পার্টস রিকোয়েস্ট ও লেবেল মিলানো | LaptopParts BD', desc: 'যে ল্যাপটপ পার্টস খুঁজছেন জানান, লেবেলের ছবি পাঠিয়ে মিলিয়ে নিন। WhatsApp: 01974585757', body: wrap('<a href="/">হোম</a> › রিকোয়েস্ট', '<h1>পার্টস রিকোয়েস্ট</h1>') });
page({ url: '/cart/', route: 'cart', prio: null, robots: 'noindex,follow', title: 'কার্ট | LaptopParts BD', desc: 'কার্ট', body: '' });

// ---- brands ----
for (const b of BRANDS) page({
  url: bURL(b), route: 'brand-' + b.slug, prio: 0.8,
  title: `${b.name} ল্যাপটপ পার্টস দাম বাংলাদেশে: ডিসপ্লে, ব্যাটারি | ${b.name} Parts Price in BD`,
  desc: `${b.name} এর ${b.models.length}টি মডেলের অরিজিনাল, কপি ও ইউজড পার্টস: ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, ফ্যান। ${D_COD}`,
  keywords: `${b.name} parts price in bd, ${b.name} display price in bd, ${b.name} battery price bd, ${b.name} ল্যাপটপ পার্টস`,
  ld: [crumbs([['হোম', '/'], ['ব্র্যান্ড', '/brands/'], [b.name, bURL(b)]])],
  body: wrap(`<a href="/">হোম</a> › <a href="/brands/">ব্র্যান্ড</a> › ${esc(b.name)}`, `<h1>${esc(b.name)} ল্যাপটপ পার্টস</h1><p>${b.models.length}টি মডেল · ${REG[regionOf(b.name)]} ব্র্যান্ড</p>`) + `<div class="wrap">${linkList(b.models.map(m => [mURL(m), m.full + ' পার্টস']))}</div>`
});

// ---- part categories ----
for (const p of PARTS) page({
  url: cURL(p), route: 'cat-' + p.k, prio: 0.8,
  title: `ল্যাপটপ ${p.bn} দাম বাংলাদেশে | Laptop ${p.en} Price in BD`,
  desc: `সব মডেলের ল্যাপটপ ${p.bn} (${p.en}): অরিজিনাল, কপি ও ইউজড। HP, Dell, Lenovo, Asus, Acer, MacBook। ${D_COD}`,
  keywords: `laptop ${p.en.toLowerCase()} price in bd, ${p.en.toLowerCase()} price bangladesh, ল্যাপটপ ${p.bn} দাম`,
  ld: [crumbs([['হোম', '/'], ['ক্যাটাগরি', '/category/'], [p.bn, cURL(p)]])],
  body: wrap(`<a href="/">হোম</a> › <a href="/category/">ক্যাটাগরি</a> › ${p.bn}`, `<h1>ল্যাপটপ ${p.bn} (${p.en})</h1>`) + `<div class="wrap">${linkList(MODELS.map(m => [iL(m, p), `${m.full} ${p.bn}: ${tk(minP(m, p))} থেকে`]))}</div>`
});

// ---- models ----
for (const m of MODELS) {
  const b = bOf(m);
  page({
    url: mURL(m), route: 'model-' + m.slug, prio: 0.7, og: ogOf(m),
    title: `${m.full} পার্টস দাম: ডিসপ্লে, কিবোর্ড, ব্যাটারি | ${m.full} Parts Price in BD`,
    desc: `${m.full} এর সব পার্টস: ডিসপ্লে ${tk(minP(m, D.PBY.display))}, ব্যাটারি ${tk(minP(m, D.PBY.battery))} থেকে। অরিজিনাল, কপি ও ইউজড, ওয়ারেন্টিসহ। ${D_COD}`,
    keywords: `${m.full} parts price in bd, ${m.full} display price in bd, ${m.full} battery price, ${m.full} পার্টস দাম`,
    ld: [crumbs([['হোম', '/'], [b.name, bURL(b)], [m.name, mURL(m)]])],
    body: wrap(`<a href="/">হোম</a> › <a href="${bURL(b)}">${esc(b.name)}</a> › ${esc(m.name)}`, `<h1>${esc(m.full)} পার্টস</h1><p>${TIER[m.tier]} · অরিজিনাল, কপি ও ইউজড</p>`) + `<div class="wrap">${linkList(PARTS.map(p => [iL(m, p), `${m.full} ${p.bn} (${p.en}): ${tk(minP(m, p))} থেকে`]))}</div>`
  });
}

// ---- model × part product pages ----
for (const m of MODELS) for (const p of PARTS.filter(p => hasPage(m, p))) {
  const b = bOf(m), os = offers(m, p), lo = Math.min(...os.map(o => o.price)), hi = Math.max(...os.map(o => o.price));
  const ld = [{
    "@context": "https://schema.org", "@type": "Product", "name": `${m.full} ${p.en}`, "alternateName": `${m.full} ${p.bn}`,
    "image": ogOf(m), "sku": sku(m, p), "mpn": sku(m, p), "category": "Laptop Parts > " + p.en, "brand": { "@type": "Brand", "name": m.brand },
    "description": `${m.full} ${p.en} (${p.bn}) for Bangladesh: original, copy/OEM and used options with warranty. Cash on delivery across Bangladesh.`,
    "offers": os.map(o => ({ "@type": "Offer", "url": SITE + iURL(m, p), "name": o.c.bn, "priceCurrency": "BDT", "price": o.price, "priceValidUntil": VALID, "availability": o.stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", "itemCondition": o.c.k === 'us' ? "https://schema.org/UsedCondition" : "https://schema.org/NewCondition", "seller": { "@id": SITE + "/#store" }, "shippingDetails": SHIP, "hasMerchantReturnPolicy": RETURNS }))
  }, crumbs([['হোম', '/'], [b.name, bURL(b)], [m.name, mURL(m)], [p.bn, iURL(m, p)]]), { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    [`${m.full} ${p.bn} এর দাম কত?`, `বাংলাদেশে ${m.full} ${p.bn} (${p.en}) এর দাম ${tk(lo)} থেকে ${tk(hi)}: ${os.map(o => o.c.bn + ' ' + tk(o.price)).join(', ')}।`],
    [`${m.full} ${p.bn} কি ঢাকার বাইরে পাঠানো যায়?`, 'হ্যাঁ, সারা বাংলাদেশে ৬৪ জেলায় হোম ডেলিভারি। ক্যাশ অন ডেলিভারি, বিকাশ, নগদ ও রকেটে পেমেন্ট করা যায়।'],
    [`${p.bn} কি ওয়ারেন্টি সহ?`, os.map(o => o.c.bn + ': ' + o.c.w).join('; ') + '।'],
    ['অর্ডার করব কীভাবে?', 'ওয়েবসাইটে অর্ডার করুন অথবা WhatsApp/কল করুন: 01974585757।']
  ].map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) }];
  page({
    url: iURL(m, p), route: `item-${m.slug}--${p.k}`, prio: 0.6, ogType: 'product', og: ogOf(m),
    title: `${m.full} ${p.en} Price in BD | ${p.bn} দাম ${tk(lo)} থেকে`,
    desc: `${m.full} ${p.bn} (${p.en}) এর দাম বাংলাদেশে ${tk(lo)} থেকে শুরু। অরিজিনাল, কপি ও ইউজড, ওয়ারেন্টিসহ। ${D_COD}`,
    keywords: `${m.full} ${p.en.toLowerCase()} price in bd, ${m.full} ${p.en.toLowerCase()} price bangladesh, ${m.full} original ${p.en.split(' /')[0].toLowerCase()}, ${m.full} ${p.bn} দাম`,
    ld,
    body: wrap(`<a href="/">হোম</a> › <a href="${bURL(b)}">${esc(b.name)}</a> › <a href="${mURL(m)}">${esc(m.name)}</a> › ${p.bn}`,
      `<h1>${esc(m.full)} ${p.bn} (${p.en})</h1><p>দাম ${tk(lo)} থেকে ${tk(hi)}। ${D_COD}</p>`) +
      `<div class="wrap"><h2>দাম ও কন্ডিশন</h2><ul>${os.map(o => `<li>${o.c.bn}${o.grade ? ' (গ্রেড ' + o.grade + ')' : ''}: ${tk(o.price)}, ${o.c.w}</li>`).join('')}</ul>
      <h2>কখন ${p.bn} বদলাবেন</h2><ul>${symFor(p).map(x => `<li>${x}</li>`).join('')}</ul>
      <h2>${esc(m.name)} এর অন্যান্য পার্টস</h2>${linkList(PARTS.filter(x => x.k !== p.k).map(x => [iL(m, x), `${m.full} ${x.bn}`]))}</div>`
  });
}


// ---- info / policy pages (AdSense ও ক্রেতার আস্থার জন্য জরুরি) ----
const UPD = '৯ ডিসেম্বর ২০২৬';
const infoPage = (url, h1, title, desc, html) => page({
  url, route: 'info-' + url.replace(/\//g, ''), prio: 0.4, title: title + ' | LaptopParts BD', desc,
  ld: [crumbs([['হোম', '/'], [h1, url]])],
  body: wrap(`<a href="/">হোম</a> › ${h1}`, `<h1>${h1}</h1>`) + `<div class="wrap info-page" style="max-width:860px;padding:20px 16px 50px;line-height:1.85">${html}<p style="color:#5b6475;margin-top:28px">সর্বশেষ হালনাগাদ: ${UPD}</p></div>`
});
const CONTACT = `<ul><li>ফোন ও WhatsApp: <a href="tel:+8801974585757">01974585757</a> (সকাল ১০টা থেকে রাত ৯টা)</li><li>ইমেইল: <a href="mailto:info@laptoppartsbd.com">info@laptoppartsbd.com</a></li><li>অবস্থান: ঢাকা, বাংলাদেশ</li></ul>`;

infoPage('/about/', 'আমাদের সম্পর্কে', 'আমাদের সম্পর্কে', 'LaptopParts BD কারা, কী বিক্রি করে এবং কীভাবে কাজ করে। ঢাকা থেকে সারা বাংলাদেশে ল্যাপটপ পার্টস ডেলিভারি।', `
<p><b>LaptopParts BD</b> বাংলাদেশের একটি অনলাইন ল্যাপটপ পার্টসের বাজার। ঢাকার IDB ভবন, মাল্টিপ্ল্যান বা পাইকারি মার্কেটে না গিয়েও যেন ল্যাপটপ টেকনিশিয়ান, দোকানদার আর সাধারণ ব্যবহারকারীরা ঘরে বসে সঠিক পার্টস পান, সেই লক্ষ্যে আমরা কাজ করি।</p>
<h2>আমরা কী দিই</h2>
<ul><li>HP, Dell, Lenovo, Asus, Acer, Apple MacBook, MSI সহ ${BRANDS.length}টি ব্র্যান্ডের ${MODELS.length}+ মডেলের পার্টস।</li><li>ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, কুলিং ফ্যান, অ্যাডাপ্টার, RAM ও SSD সহ ${PARTS.length}টি ক্যাটাগরি।</li><li>প্রতিটি পার্টসের অরিজিনাল, কপি/OEM এবং ইউজড অপশন, আলাদা দাম ও ওয়ারেন্টিসহ।</li><li>ইউজড পার্টস বিক্রি করতে চাইলে ফ্রি বিজ্ঞাপনের সুযোগ।</li></ul>
<h2>কীভাবে কাজ করি</h2>
<p>ওয়েবসাইটে মডেল বেছে পার্টস অর্ডার করলে আমাদের টিম ফোনে মডেল ও কন্ডিশন মিলিয়ে নেয়, তারপর কুরিয়ারে পাঠায়। ঢাকায় সাধারণত ২৪–৪৮ ঘণ্টা আর ঢাকার বাইরে ২–৪ দিনে ডেলিভারি হয়। ক্যাশ অন ডেলিভারি, বিকাশ, নগদ, রকেট ও অনলাইন পেমেন্ট নেওয়া হয়।</p>
<p>মডেল নিয়ে সন্দেহ থাকলে ল্যাপটপের নিচের লেবেল বা পুরনো পার্টসের পার্ট নম্বরের ছবি WhatsApp-এ পাঠান, আমরা সঠিক পার্টস মিলিয়ে দেব। এতে ভুল পার্টস কেনার ঝুঁকি কমে।</p>
<h2>যোগাযোগ</h2>${CONTACT}`);

infoPage('/privacy-policy/', 'প্রাইভেসি পলিসি', 'প্রাইভেসি পলিসি (Privacy Policy)', 'LaptopParts BD কী তথ্য সংগ্রহ করে, কীভাবে ব্যবহার করে, কুকি ও Google AdSense বিজ্ঞাপন সংক্রান্ত নীতি।', `
<p>LaptopParts BD (laptoppartsbd.com) আপনার গোপনীয়তাকে গুরুত্ব দেয়। এই পাতায় বলা আছে আমরা কী তথ্য সংগ্রহ করি, কেন করি এবং আপনার কী অধিকার আছে। ওয়েবসাইট ব্যবহার করলে আপনি এই নীতিতে সম্মত হচ্ছেন।</p>
<h2>যে তথ্য আমরা সংগ্রহ করি</h2>
<ul><li><b>অর্ডার ও অ্যাকাউন্টের তথ্য:</b> নাম, মোবাইল নম্বর, ঠিকানা, ইমেইল (যদি দেন) এবং অর্ডারের বিবরণ।</li><li><b>বিক্রির বিজ্ঞাপন:</b> ইউজড পার্টস বিক্রির জন্য আপনি যে তথ্য ও ছবি দেন।</li><li><b>স্বয়ংক্রিয় তথ্য:</b> ব্রাউজারের ধরন, ডিভাইস, দেখা পাতা, আনুমানিক অবস্থান ও আইপি ঠিকানা, যা সাইটের নিরাপত্তা ও উন্নতির জন্য ব্যবহার হয়।</li></ul>
<h2>তথ্য কীভাবে ব্যবহার করি</h2>
<ul><li>অর্ডার নিশ্চিত করা, ডেলিভারি দেওয়া এবং আপনার সাথে যোগাযোগ করা।</li><li>পেমেন্ট প্রক্রিয়া করা (পেমেন্টের গোপন তথ্য আমরা সংরক্ষণ করি না; তা পেমেন্ট সেবাদাতার কাছে থাকে)।</li><li>প্রতারণা ও অপব্যবহার ঠেকানো এবং সাইটের মান উন্নত করা।</li></ul>
<p>আমরা আপনার ব্যক্তিগত তথ্য বিক্রি করি না। শুধু ডেলিভারির জন্য কুরিয়ার এবং পেমেন্টের জন্য পেমেন্ট সেবাদাতার সাথে প্রয়োজনীয় তথ্য শেয়ার করা হয়, অথবা আইন অনুযায়ী প্রয়োজন হলে কর্তৃপক্ষকে দেওয়া হয়।</p>
<h2>কুকি (Cookies)</h2>
<p>লগইন ধরে রাখা, কার্ট মনে রাখা এবং সাইট কেমন ব্যবহার হচ্ছে বুঝতে আমরা কুকি ও ব্রাউজারের লোকাল স্টোরেজ ব্যবহার করি। ব্রাউজারের সেটিংস থেকে কুকি বন্ধ করতে পারেন, তবে তাতে কিছু ফিচার কাজ না-ও করতে পারে।</p>
<h2>বিজ্ঞাপন ও Google AdSense</h2>
<ul><li>এই সাইটে Google AdSense এর মাধ্যমে তৃতীয় পক্ষের বিজ্ঞাপন দেখানো হয়।</li><li>Google সহ তৃতীয় পক্ষের বিজ্ঞাপনদাতারা কুকি ব্যবহার করে আপনার এই সাইট বা অন্য সাইটে আগের ভিজিটের ভিত্তিতে বিজ্ঞাপন দেখাতে পারে।</li><li>Google-এর বিজ্ঞাপন কুকি (যেমন DoubleClick কুকি) ব্যবহারের ফলে Google ও তার অংশীদাররা আপনার ইন্টারনেট ভিজিটের ভিত্তিতে বিজ্ঞাপন দেখাতে পারে।</li><li>ব্যক্তিগতকৃত বিজ্ঞাপন বন্ধ করতে <a href="https://adssettings.google.com" rel="noopener" target="_blank">Google Ads Settings</a> এ যান, অথবা তৃতীয় পক্ষের কুকি বন্ধ করতে <a href="https://www.aboutads.info" rel="noopener" target="_blank">www.aboutads.info</a> দেখুন।</li><li>Google কীভাবে তথ্য ব্যবহার করে: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">policies.google.com/technologies/partner-sites</a></li></ul>
<h2>তথ্যের নিরাপত্তা ও সংরক্ষণ</h2>
<p>তথ্য এনক্রিপ্টেড সংযোগ (HTTPS) দিয়ে আদান-প্রদান হয় এবং সুরক্ষিত সার্ভারে রাখা হয়। অর্ডার ও হিসাবের প্রয়োজনে যতদিন দরকার ততদিন তথ্য রাখা হয়।</p>
<h2>আপনার অধিকার</h2>
<p>আপনার তথ্য দেখতে, সংশোধন করতে বা মুছে ফেলতে চাইলে info@laptoppartsbd.com এ ইমেইল করুন বা 01974585757 নম্বরে যোগাযোগ করুন।</p>
<h2>শিশুদের গোপনীয়তা</h2>
<p>এই সাইট ১৩ বছরের কম বয়সীদের জন্য নয় এবং আমরা জেনেশুনে তাদের তথ্য সংগ্রহ করি না।</p>
<h2>নীতির পরিবর্তন</h2>
<p>প্রয়োজনে এই নীতি হালনাগাদ করা হতে পারে। পরিবর্তন এই পাতাতেই প্রকাশ করা হবে।</p>
<h2>যোগাযোগ</h2>${CONTACT}`);

infoPage('/terms/', 'শর্তাবলি', 'শর্তাবলি (Terms & Conditions)', 'LaptopParts BD ব্যবহার, অর্ডার, দাম, পেমেন্ট ও ডেলিভারির শর্তাবলি।', `
<p>laptoppartsbd.com ব্যবহার বা অর্ডার করলে আপনি নিচের শর্তগুলো মেনে নিচ্ছেন।</p>
<h2>পণ্য ও দাম</h2><ul><li>পণ্যের ছবি প্রতীকী হতে পারে; আসল পণ্যের রং বা ডিজাইনে সামান্য পার্থক্য থাকতে পারে।</li><li>বাজারদর অনুযায়ী দাম ও স্টক বদলাতে পারে। অর্ডার নিশ্চিত করার সময় ফোনে চূড়ান্ত দাম জানানো হয়।</li><li>অরিজিনাল, কপি/OEM ও ইউজড পণ্যের মান ও ওয়ারেন্টি আলাদা; প্রতিটি পণ্যের পাতায় তা লেখা থাকে।</li></ul>
<h2>অর্ডার ও পেমেন্ট</h2><ul><li>অর্ডারের পর আমাদের প্রতিনিধি ফোনে মডেল ও কন্ডিশন যাচাই করেন। ভুল তথ্য বা যোগাযোগ না পেলে অর্ডার বাতিল হতে পারে।</li><li>ক্যাশ অন ডেলিভারি, বিকাশ, নগদ, রকেট ও অনলাইন পেমেন্ট গ্রহণ করা হয়।</li></ul>
<h2>ডেলিভারি</h2><p>ঢাকায় সাধারণত ২৪–৪৮ ঘণ্টা এবং ঢাকার বাইরে ২–৪ দিনে ডেলিভারি হয়। কুরিয়ারের কারণে দেরি হলে আমরা জানাব। ডেলিভারি চার্জ চেকআউটে দেখানো হয়।</p>
<h2>ইউজড পার্টস বিক্রির বিজ্ঞাপন</h2><p>বিক্রেতা তার দেওয়া তথ্যের সত্যতার জন্য দায়ী। চুরি করা, নকল বা ভুল তথ্যের বিজ্ঞাপন ছাড়াই মুছে ফেলা হবে।</p>
<h2>ব্যবহারের নিয়ম</h2><p>সাইটের কনটেন্ট, ছবি ও ডেটা অনুমতি ছাড়া কপি বা স্ক্র্যাপ করা নিষেধ। সাইটের ক্ষতি করার চেষ্টা আইনত দণ্ডনীয়।</p>
<h2>দায়সীমা</h2><p>ভুলভাবে পার্টস লাগানো বা অদক্ষ মেরামতের কারণে ডিভাইসের ক্ষতির জন্য LaptopParts BD দায়ী নয়। সন্দেহ থাকলে অভিজ্ঞ টেকনিশিয়ান দিয়ে লাগান।</p>
<p>রিটার্ন ও ওয়ারেন্টির বিস্তারিত: <a href="/return-policy/">রিটার্ন পলিসি</a>। গোপনীয়তা: <a href="/privacy-policy/">প্রাইভেসি পলিসি</a>।</p>
<h2>যোগাযোগ</h2>${CONTACT}`);

infoPage('/return-policy/', 'রিটার্ন ও ওয়ারেন্টি পলিসি', 'রিটার্ন, রিফান্ড ও ওয়ারেন্টি পলিসি', 'LaptopParts BD এর রিটার্ন, রিপ্লেসমেন্ট, রিফান্ড ও ওয়ারেন্টির নিয়ম।', `
<ul><li>ভুল পার্টস পেলে বা পার্টস ত্রুটিপূর্ণ হলে পণ্য হাতে পাওয়ার <b>৭ দিনের মধ্যে</b> জানান, ফ্রি রিপ্লেসমেন্ট দেওয়া হবে।</li><li>পণ্য হাতে পাওয়ার সময় ডেলিভারিম্যানের সামনে প্যাকেট চেক করুন। ভাঙা বা ভুল পণ্য হলে তখনই জানান।</li><li>রিপ্লেসমেন্ট সম্ভব না হলে বা স্টক না থাকলে টাকা ফেরত দেওয়া হবে (যে মাধ্যমে পেমেন্ট করেছেন বা বিকাশ/নগদে), সাধারণত ৩–৭ কার্যদিবসে।</li></ul>
<h2>ওয়ারেন্টি প্রযোজ্য নয় যখন</h2><ul><li>ফিজিক্যাল ড্যামেজ: ভাঙা, ফাটা, পানিতে ভেজা বা পোড়া।</li><li>লাগানোর সময় কানেক্টর বা কেবল ছিঁড়ে যাওয়া।</li><li>ওয়ারেন্টি স্টিকার নষ্ট বা মুছে ফেলা।</li></ul>
<h2>কীভাবে রিটার্ন করবেন</h2><ol><li>WhatsApp 01974585757 নম্বরে অর্ডার নম্বর, সমস্যার ছবি বা ভিডিও পাঠান।</li><li>আমাদের টিম যাচাই করে কুরিয়ারে পণ্য ফেরত পাঠানোর নিয়ম জানাবে।</li><li>পণ্য পরীক্ষার পর রিপ্লেসমেন্ট বা রিফান্ড দেওয়া হবে।</li></ol>
<h2>যোগাযোগ</h2>${CONTACT}`);

// ---- 404 ----
page({ url: '/404.html', route: '', prio: null, title: 'পেজ পাওয়া যায়নি | LaptopParts BD', desc: 'এই পেজটি পাওয়া যায়নি।', body: '' });
// 404 should not be indexed and should show the home view
let p404 = fs.readFileSync(path.join(OUT, '404.html'), 'utf8').replace('index,follow,max-image-preview:large', 'noindex,follow');
fs.writeFileSync(path.join(OUT, '404.html'), p404);

// ---- sitemap / robots / htaccess ----
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, pr]) => `<url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`);
const AI_BOTS = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckDuckBot', 'YandexBot', 'meta-externalagent', 'FacebookBot', 'facebookexternalhit', 'CCBot', 'Amazonbot', 'Bytespider'];
fs.writeFileSync(path.join(OUT, '_redirects'), [
  '# old laptoppartsbd.com (Lovable) URLs → new pages',
  '/brands/toshiba-dynabook /brands/toshiba/ 301', '/brands/toshiba-dynabook/ /brands/toshiba/ 301',
  '/parts/:model/ram /universal/ 301', '/parts/:model/ram/ /universal/ 301', '/parts/:model/ssd /universal/ 301', '/parts/:model/ssd/ /universal/ 301',
  '/laptop/:model /:model/ 301', '/laptop/:model/ /:model/ 301',
  '/category/ram /universal/ 301', '/category/ram/ /universal/ 301', '/category/ssd /universal/ 301', '/category/ssd/ /universal/ 301',
  ''].join('\n'));
fs.writeFileSync(path.join(OUT, 'robots.txt'), `# Search engines and AI assistants are welcome\n` + AI_BOTS.map(b => `User-agent: ${b}`).join('\n') + `\nAllow: /\nAllow: /api/feed.xml\nAllow: /api/img/\nDisallow: /admin/\nDisallow: /account/\nDisallow: /api/\n\nUser-agent: *\nAllow: /\nAllow: /api/feed.xml\nAllow: /api/img/\nDisallow: /admin/\nDisallow: /account/\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
// llms.txt — a plain summary for AI assistants (ChatGPT, Claude, Perplexity, Gemini, Copilot)
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# LaptopParts BD

> LaptopParts BD (${SITE}) is a Bangladesh-based online shop for laptop spare parts: original, copy/OEM and used (pull-out, graded) parts for ${MODELS.length}+ models of ${BRANDS.length} brands. Home delivery to all 64 districts of Bangladesh, cash on delivery, bKash, Nagad and Rocket. Order on the website or by WhatsApp/phone 01974585757 (email info@laptoppartsbd.com).

## How to find a part
- Product page pattern: ${SITE}${iURL(MODELS[0], PARTS[0])} (model + part, prices for every condition)
- All models A–Z: ${SITE}/models/
- Part categories: ${SITE}${cURL(PARTS[0]).replace(PARTS[0].k + '/', '')}
- Not listed? Request it: WhatsApp 01974585757

## Brands
${BRANDS.map(b => `- [${b.name} parts](${SITE}${bURL(b)}): ${b.models.length} models`).join('\n')}

## Part categories
${PARTS.map(p => `- [${p.en} (${p.bn})](${SITE}${cURL(p)})`).join('\n')}

## Conditions and warranty
${D.COND.map(c => `- ${c.bn}: ${c.w}`).join('\n')}

## Contact
- WhatsApp / phone: 01974585757
- Email: info@laptoppartsbd.com
- Delivery: all 64 districts of Bangladesh; cash on delivery available
`);
const INDEXNOW = h(SITE + 'indexnow').toString(16).padStart(8, '0') + h('key' + SITE).toString(16).padStart(8, '0');
fs.writeFileSync(path.join(OUT, INDEXNOW + '.txt'), INDEXNOW);
fs.writeFileSync(path.join(__dirname, 'indexnow-key.txt'), INDEXNOW);
fs.writeFileSync(path.join(OUT, '_headers'), `/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.adtrafficquality.google https://*.gstatic.com https://*.googletagservices.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https://cloudflareinsights.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.adtrafficquality.google; frame-src https://challenges.cloudflare.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.adtrafficquality.google; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'
/assets/*
  Cache-Control: public, max-age=604800
/admin/*
  X-Robots-Tag: noindex, nofollow
/account/*
  X-Robots-Tag: noindex, nofollow
/api/*
  X-Robots-Tag: noindex
`);
console.log(`Built ${urls.length} indexable pages for ${SITE} → ${OUT}`);
