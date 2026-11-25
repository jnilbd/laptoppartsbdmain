#!/usr/bin/env python3
"""Create the LaptopParts BD build kit (build.js, server, schema, wrangler, cron, README) from the PartsBazar BD kit."""
import os, re, shutil
D = os.path.dirname(os.path.abspath(__file__)); M = os.path.join(D, '..', 'build'); K = os.path.join(D, 'kit')
os.makedirs(K, exist_ok=True)
for sub in ['functions', 'cron']: shutil.rmtree(os.path.join(K, sub), ignore_errors=True)
common = [('PartsBazar BD', 'LaptopParts BD'), ('PartsBazar', 'LaptopParts'), ('partsbazar.html', 'laptopparts.html'), ('partsbazar-db', 'laptopparts-db'), ('partsbazar-cron', 'laptopparts-cron'),
          ('www.partsbazar.com.bd', 'laptoppartsbd.com'), ('name = "partsbazar"', 'name = "laptopparts"'), ('partsbazar.pages.dev', 'laptopparts.pages.dev'), ('`partsbazar`', '`laptopparts`')]
def conv(t, extra=()):
    for a, b in list(extra) + common: t = t.replace(a, b)
    return t

# ---------- build.js ----------
b = open(os.path.join(M, 'build.js'), encoding='utf8').read()
b = conv(b, [
  ('Samsung, iPhone, Xiaomi, Realme, Oppo, Vivo, Infinix, Tecno, Symphony, Walton', 'HP, Dell, Lenovo, Asus, Acer, Apple MacBook, MSI, Microsoft Surface'),
  ('Samsung, iPhone, Xiaomi, Realme, Oppo, Vivo', 'HP, Dell, Lenovo, Asus, Acer, MacBook'),
  ('ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট, ক্যামেরা।', 'ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, ফ্যান।'),
  ('ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট, ক্যামেরা, মাদারবোর্ডসহ', 'ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ, মাদারবোর্ডসহ'),
  ('ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট, ক্যামেরা', 'ডিসপ্লে, কিবোর্ড, ব্যাটারি, হিঞ্জ'),
  ('| ডিসপ্লে, ব্যাটারি, ক্যামেরা', '| ডিসপ্লে, কিবোর্ড, ব্যাটারি'),
  ('পার্টস দাম: ডিসপ্লে, ব্যাটারি, ক্যামেরা', 'পার্টস দাম: ডিসপ্লে, কিবোর্ড, ব্যাটারি'),
  ('ক্যাটাগরি: ডিসপ্লে, ব্যাটারি, ক্যামেরা', 'ক্যাটাগরি: ডিসপ্লে, কিবোর্ড, ব্যাটারি'),
  ("'mobile parts bd, mobile parts price in bangladesh, mobile display price in bd, mobile battery price bd, used mobile parts bd, iphone display price bd, samsung display price bd, ", "'laptop parts bd, laptop parts price in bangladesh, laptop display price in bd, laptop battery price bd, laptop keyboard price bd, laptop hinge price bd, used laptop parts bd, macbook parts bd, hp laptop parts bd, dell laptop parts bd, lenovo laptop parts bd, "),
  ('Mobile phone spare parts marketplace in Bangladesh: new, copy and used parts for all phone models', 'Laptop spare parts marketplace in Bangladesh: new, copy and used parts for all laptop models'),
  ('Mobile Phone Parts > ', 'Laptop Parts > '), ('online shop for mobile phone spare parts', 'online shop for laptop spare parts'),
  ('Mobile ${p.en} Price in BD', 'Laptop ${p.en} Price in BD'),
  ('`mobile ${p.en.toLowerCase()} price in bd', '`laptop ${p.en.toLowerCase()} price in bd'),
  ('মোবাইল', 'ল্যাপটপ'),
  ('Display · Battery · Camera · All Parts', 'Display · Keyboard · Battery · All Parts'),
  ('#f3fbf7', '#f3f7ff'), ('#d4efe2', '#d6e2ff'), ('fill="#0b6e4f"', 'fill="#1d4ed8"'), ('<tspan fill="#0b6e4f">Bazar</tspan>', '<tspan fill="#1d4ed8">Parts</tspan>'), ('fill="#e63946">BD', 'fill="#ea580c">BD'),
  ('>Parts<tspan', '>Laptop<tspan'),
  ("'<svg viewBox=\"0 0 60 100\"', '<svg x=\"760\" y=\"70\" width=\"300\" height=\"500\" viewBox=\"0 0 60 100\"'", "'<svg viewBox=\"0 0 100 70\"', '<svg x=\"730\" y=\"200\" width=\"430\" height=\"301\" viewBox=\"0 0 100 70\"'"),
  ("replace(/pbg/g, 'pbgP')", "replace(/lpg/g, 'lpgP')"),
  ('Bazar</tspan>', 'Parts</tspan>'), ("'PB-' +", "'LP-' +"),
])
# export universal items + a /universal/ SEO page
b = b.replace(",esc,modelArt})", ",esc,modelArt,UNIV_ITEMS})").replace("esc, modelArt } = D;", "esc, modelArt, UNIV_ITEMS } = D;")
b = b.replace("page({ url: '/sell/'", "page({ url: '/universal/', route: 'univ', prio: 0.8, title: 'ল্যাপটপ RAM, SSD, অ্যাডাপ্টার দাম বাংলাদেশে | LaptopParts BD', desc: `ল্যাপটপ RAM (DDR3L/DDR4/DDR5), SSD (SATA/NVMe), HDD, অ্যাডাপ্টার ও ওয়াইফাই কার্ডের দাম। ${D_COD}`, keywords: 'laptop ram price in bd, laptop ssd price in bd, nvme ssd price bd, ddr4 ram price bd, laptop adapter price bd, ল্যাপটপ র‍্যাম দাম, এসএসডি দাম', body: wrap('<a href=\"/\">হোম</a> › ইউনিভার্সাল পার্টস', '<h1>ল্যাপটপ RAM, SSD, অ্যাডাপ্টার</h1>') + `<div class=\"wrap\"><ul>${UNIV_ITEMS.map(u => `<li>${esc(u.name)}: ${tk(u.new)}${u.used ? ' (ইউজড ' + tk(u.used) + ')' : ''}</li>`).join('')}</ul></div>` });\npage({ url: '/sell/'", 1)
b = b.replace("const urls = [];", "const urls = [];\nconst SEO = new Set(['display', 'keyboard', 'battery', 'charger', 'motherboard', 'hinges']); // prerendered product pages (Cloudflare free plan: 20k files)", 1)
b = b.replace("for (const m of MODELS) for (const p of PARTS) {", "for (const m of MODELS) for (const p of PARTS.filter(p => SEO.has(p.k) || OLDP.has(m.slug + '/' + p.k))) {", 1)
b = b.replace("const SEO = new Set(", "const OLDP = new Set(['dell-latitude-7490/webcam', 'lenovo-thinkpad-t480/wifi-card', 'hp-elitebook-840-g5/cooling-fan', 'hp-elitebook-840-g5/top-cover', 'hp-probook-450-g5/touchpad', 'dell-inspiron-15-3511/dc-jack', 'asus-tuf-gaming-fx506/speaker']); // product links that existed on the old site\nconst SEO = new Set(", 1)
b = b.replace("linkList(MODELS.map(m => [iURL(m, p),", "linkList(MODELS.map(m => [iL(m, p),").replace("linkList(PARTS.map(p => [iURL(m, p),", "linkList(PARTS.map(p => [iL(m, p),").replace("PARTS.filter(x => x.k !== p.k).map(x => [iURL(m, x),", "PARTS.filter(x => x.k !== p.k).map(x => [iL(m, x),")
b = b.replace("const bOf = m =>", "const iL = (m, p) => SEO.has(p.k) || OLDP.has(m.slug + '/' + p.k) ? iURL(m, p) : mURL(m);\nconst bOf = m =>", 1)
b = b.replace("const bURL = b => `/brand/${b.slug}/`, mURL = m => `/${m.slug}/`, cURL = p => `/parts/${p.k}/`, iURL = (m, p) => `/${m.slug}/${p.k}/`;", "const bURL = b => `/brands/${b.slug}/`, mURL = m => `/${m.slug}/`, cURL = p => `/category/${p.k}/`, iURL = (m, p) => `/parts/${m.slug}/${p.k}/`; // same URL structure as the old laptoppartsbd.com site")
b = b.replace("url: '/parts/', route: 'cats'", "url: '/category/', route: 'cats'").replace('href="/parts/"', 'href="/category/"').replace("['ক্যাটাগরি', '/parts/']", "['ক্যাটাগরি', '/category/']")
b = b.replace("// ---- brands ----", '''page({ url: '/finder/', route: 'finder', prio: 0.7, title: 'ল্যাপটপ মডেল ফাইন্ডার: ব্র্যান্ড, সিরিজ, মডেল | LaptopParts BD', desc: `ব্র্যান্ড ও সিরিজ দিয়ে আপনার ল্যাপটপ মডেল খুঁজে সঠিক পার্টস অর্ডার করুন। ${D_COD}`, body: wrap('<a href="/">হোম</a> › মডেল ফাইন্ডার', '<h1>ল্যাপটপ মডেল ফাইন্ডার</h1>') });
page({ url: '/request/', route: 'request', prio: 0.6, title: 'ল্যাপটপ পার্টস রিকোয়েস্ট ও লেবেল মিলানো | LaptopParts BD', desc: 'যে ল্যাপটপ পার্টস খুঁজছেন জানান, লেবেলের ছবি পাঠিয়ে মিলিয়ে নিন। WhatsApp: 01974585757', body: wrap('<a href="/">হোম</a> › রিকোয়েস্ট', '<h1>পার্টস রিকোয়েস্ট</h1>') });
page({ url: '/cart/', route: 'cart', prio: null, robots: 'noindex,follow', title: 'কার্ট | LaptopParts BD', desc: 'কার্ট', body: '' });

// ---- brands ----''', 1)
b = b.replace("fs.writeFileSync(path.join(OUT, 'robots.txt')", '''fs.writeFileSync(path.join(OUT, '_redirects'), [
  '# old laptoppartsbd.com (Lovable) URLs → new pages',
  '/brands/toshiba-dynabook /brands/toshiba/ 301', '/brands/toshiba-dynabook/ /brands/toshiba/ 301',
  '/parts/:model/ram /universal/ 301', '/parts/:model/ram/ /universal/ 301', '/parts/:model/ssd /universal/ 301', '/parts/:model/ssd/ /universal/ 301',
  '/category/ram /universal/ 301', '/category/ram/ /universal/ 301', '/category/ssd /universal/ 301', '/category/ssd/ /universal/ 301',
  '/parts/lenovo-thinkpad-t-t480/:part /parts/lenovo-thinkpad-t480/:part/ 301', '/parts/lenovo-thinkpad-t-t480/:part/ /parts/lenovo-thinkpad-t480/:part/ 301',
  '/parts/apple-macbook-air-a2337-m1/:part /parts/apple-macbook-air-m1-2020-a2337/:part/ 301', '/parts/apple-macbook-air-a2337-m1/:part/ /parts/apple-macbook-air-m1-2020-a2337/:part/ 301',
  '/parts/dell-inspiron-3511/:part /parts/dell-inspiron-15-3511/:part/ 301', '/parts/dell-inspiron-3511/:part/ /parts/dell-inspiron-15-3511/:part/ 301',
  ''].join('\\n'));
fs.writeFileSync(path.join(OUT, 'robots.txt')''', 1)
assert "/category/${p.k}/" in b and "'/finder/'" in b and '_redirects' in b
assert b.count('iL(m') == 3 and 'OLDP.has(m.slug' in b
assert "url: '/universal/'" in b and 'UNIV_ITEMS } = D' in b
open(os.path.join(K, 'build.js'), 'w', encoding='utf8').write(b)

# ---------- server ----------
os.makedirs(os.path.join(K, 'functions', 'api'))
s = open(os.path.join(M, 'functions', 'api', '[[route]].js'), encoding='utf8').read()
s = conv(s, [('#0b6e4f', '#1d4ed8'), ("'pb_s'", "'lp_s'"), ('pb_s=', 'lp_s='),
  ("all(env, 'SELECT id,price,stock FROM overrides')", "all(env, 'SELECT id,price,stock,pn FROM overrides')"),
  ("ov.forEach(o => overrides[o.id] = { price: o.price, stock: o.stock });", "ov.forEach(o => overrides[o.id] = { price: o.price, stock: o.stock, pn: o.pn || '' });"),
  ("'INSERT INTO overrides(id,price,stock) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET price=excluded.price, stock=excluded.stock').bind(clean(it.id, 120), Math.max(0, Math.round(+it.price || 0)), it.stock == null || it.stock === '' ? null : Math.max(0, Math.round(+it.stock)))",
   "'INSERT INTO overrides(id,price,stock,pn) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET price=excluded.price, stock=excluded.stock, pn=excluded.pn').bind(clean(it.id, 120), Math.max(0, Math.round(+it.price || 0)), it.stock == null || it.stock === '' ? null : Math.max(0, Math.round(+it.stock)), clean(it.pn, 200))"),
  ("product_name: 'Mobile Parts'", "product_name: 'Laptop Parts'"), ("const code = 'PB'", "const code = 'LP'"), ("const SITE_KIND = 'mobile';", "const SITE_KIND = 'laptop';"), ("'Mobile parts. '", "'Laptop parts. '")])
assert 'pn=excluded.pn' in s and 'lp_s=' in s
open(os.path.join(K, 'functions', 'api', '[[route]].js'), 'w', encoding='utf8').write(s)

# ---------- schema, wrangler, cron ----------
sc = open(os.path.join(M, 'schema.sql'), encoding='utf8').read().replace('CREATE TABLE IF NOT EXISTS overrides(id TEXT PRIMARY KEY, price INTEGER, stock INTEGER);', "CREATE TABLE IF NOT EXISTS overrides(id TEXT PRIMARY KEY, price INTEGER, stock INTEGER, pn TEXT DEFAULT '');")
assert "pn TEXT DEFAULT ''" in sc
open(os.path.join(K, 'schema.sql'), 'w', encoding='utf8').write(conv(sc))
open(os.path.join(K, 'wrangler.toml'), 'w', encoding='utf8').write(conv(open(os.path.join(M, 'wrangler.toml'), encoding='utf8').read()))
os.makedirs(os.path.join(K, 'cron'))
for f in ['worker.js', 'wrangler.toml']: open(os.path.join(K, 'cron', f), 'w', encoding='utf8').write(conv(open(os.path.join(M, 'cron', f), encoding='utf8').read()))

# ---------- README ----------
MIG = '''## ★ পুরনো Lovable সাইট থেকে নতুন সাইটে যাওয়া (laptoppartsbd.com)

নতুন সাইটের লিংকগুলো পুরনো সাইটের মতোই রাখা হয়েছে, তাই আগে শেয়ার করা লিংক, WhatsApp এ পাঠানো লিংক বা Google এর লিংক সব কাজ করবে:
`/category/battery` · `/brands/hp` · `/parts/dell-latitude-7490/battery` · `/finder` · `/request` · `/cart`
পুরনো সাইটের মডেল-নাম একটু আলাদা হলে (যেমন `lenovo-thinkpad-t-t480`) নতুন সাইট নিজে থেকে সঠিক মডেলে নিয়ে যায়। `/category/ram` আর `/category/ssd` যায় `/universal/` পেজে।

**ধাপ ১: পুরনো সাইটের ব্যাকআপ (বন্ধ করার আগে):**
- Lovable প্রজেক্টে GitHub এ কোড সিঙ্ক থাকলে রেখে দিন। প্রোডাক্ট ও দামের তালিকা (Supabase/টেবিল থাকলে) CSV/Excel হিসেবে এক্সপোর্ট করুন।
- সেই দামগুলো নতুন সাইটে আনতে: অ্যাডমিন → “💰 দাম ও স্টক” → “📥 CSV থেকে দাম ইমপোর্ট” এ পেস্ট করুন (`model,part,condition,price,stock,part_number`)।

**ধাপ ২: নতুন সাইট আগে টেস্ট লিংকে চালু করুন:** নিচের “লাইভ করার ধাপ” মেনে deploy করলে `https://laptopparts.pages.dev` লিংক পাবেন। সেখানে অর্ডার, WhatsApp, অ্যাডমিন সব যাচাই করুন। পুরনো সাইট তখনও চলতে থাকবে।

**ধাপ ৩: ডোমেইন সরানো (Lovable → Cloudflare):**
1. Cloudflare এ laptoppartsbd.com যোগ করুন (Add a domain, ফ্রি প্ল্যান)। Cloudflare যে ২টি nameserver দেবে, যেখান থেকে ডোমেইন কিনেছেন (Namecheap/GoDaddy/বাংলাদেশি রেজিস্ট্রার) সেখানে সেগুলো বসান।
2. Cloudflare → Workers & Pages → laptopparts → Custom domains → `laptoppartsbd.com` ও `www.laptoppartsbd.com` যোগ করুন।
3. Rules → Redirect Rules → `www.laptoppartsbd.com` থেকে `https://laptoppartsbd.com` এ 301 রিডাইরেক্ট দিন (পুরনো সাইটের canonical www ছাড়া ছিল)।
4. Lovable প্রজেক্টের Settings → Domains থেকে laptoppartsbd.com সরিয়ে দিন। পুরনো প্রজেক্ট ১–২ সপ্তাহ ব্যাকআপ হিসেবে রেখে দিন।
5. DNS বদলাতে কয়েক মিনিট থেকে কয়েক ঘণ্টা লাগতে পারে। এ সময় কিছু ভিজিটর পুরনো সাইট দেখবে, তারা WhatsApp এ অর্ডার করলেও একই নম্বরে (01974585757) আসবে, তাই অর্ডার হারাবে না।

**ধাপ ৪: চালু হওয়ার পর:** Google Search Console এ laptoppartsbd.com যোগ করে `https://laptoppartsbd.com/sitemap.xml` সাবমিট করুন। কয়েকটা পুরনো লিংক খুলে দেখুন (উপরের উদাহরণ)। এখন থেকে অর্ডার WhatsApp এর পাশাপাশি অ্যাডমিন প্যানেলেও জমা থাকবে, SMS/ইমেইল অ্যালার্টসহ।
'''
r = open(os.path.join(M, 'README.md'), encoding='utf8').read()
r = conv(r, [('laptopparts.com', 'laptoppartsbd.com'), ('বাংলাদেশের জন্য মোবাইল পার্টস মার্কেটপ্লেস: নতুন, কপি ও ইউজড পার্টস, ৩২টি ব্র্যান্ড, ৮৩২টি মডেল, ১৮টি পার্টস ক্যাটাগরি।', 'বাংলাদেশের জন্য ল্যাপটপ পার্টস মার্কেটপ্লেস: নতুন, কপি ও ইউজড পার্টস, ২৬টি ব্র্যান্ড, ১,৮২৮টি মডেল, ১৮টি পার্টস ক্যাটাগরি + RAM/SSD/অ্যাডাপ্টারের মতো ইউনিভার্সাল পার্টস।'),
  ('১৫,৮৬৩টি', '__PAGES__'), ('“iPhone 13 Display Price in BD | ডিসপ্লে দাম …”', '“HP 15s Display Price in BD | ডিসপ্লে দাম …”'),
  ('মোবাইল', 'ল্যাপটপ'),
  ('· দাম ও স্টক (একটা করে বা ব্র্যান্ড ধরে % বাড়ানো/কমানো)', '· দাম, স্টক ও **পার্ট নম্বর** (একটা করে বা ব্র্যান্ড ধরে % বাড়ানো/কমানো; RAM/SSD/অ্যাডাপ্টারের দামও)')])
r = r.replace('## ৭. জরুরি তথ্য', '''## ৭. ল্যাপটপ সাইটের বিশেষ ফিচার

- **পার্ট নম্বর:** অ্যাডমিন → “💰 দাম ও স্টক” এ প্রতিটি পার্টসের পাশে কম্প্যাটিবল পার্ট নম্বর দিন (যেমন ব্যাটারি `HT03XL`, একাধিক হলে কমা দিয়ে)। কাস্টমার পার্ট নম্বর দিয়ে সার্চ করলেও প্রোডাক্ট পাবে, আর প্রোডাক্ট পেজে নম্বরটা দেখাবে।
- **ইউনিভার্সাল পার্টস (`/universal/`):** RAM, SSD, HDD, অ্যাডাপ্টার, ওয়াইফাই কার্ড স্পেক ধরে বিক্রি। দাম বদলাতে অ্যাডমিন → দাম ও স্টক → ব্র্যান্ডের তালিকার শেষে “ইউনিভার্সাল পার্টস”।
- **মডেল:** ২৬টি ব্র্যান্ডের ১,৮২৮টি মডেল (প্রতিটি সিরিজের জেনারেশন ধরে, যেমন EliteBook 840 G1–G11, ThinkPad T420–T14 Gen 5, Latitude E5440–5450, MacBook ২০১০–M4 A-নম্বরসহ)। পৃথিবীর প্রতিটি রিজিওনাল ভ্যারিয়েন্টের সম্পূর্ণ তালিকা কোথাও নেই। তাই তালিকায় না থাকলে অ্যাডমিন → “📱 মডেল যোগ” থেকে যোগ করুন, অথবা কাস্টমার রিকোয়েস্ট/WhatsApp করবে।\n- **Google এর জন্য আগে থেকে তৈরি পেজ:** Cloudflare ফ্রি প্ল্যানে প্রতি সাইটে সর্বোচ্চ ২০,০০০ ফাইল। তাই প্রতিটি মডেলের পেজ আর সবচেয়ে বেশি খোঁজা ৬টি পার্টসের (ডিসপ্লে, কিবোর্ড, ব্যাটারি, অ্যাডাপ্টার, মাদারবোর্ড, হিঞ্জ) পেজ আগে থেকে তৈরি। বাকি পার্টসের পেজও সাইটে ঠিকমতো খোলে ও অর্ডার হয়। সব পেজ আগে থেকে চাইলে Cloudflare পেইড প্ল্যান (১ লাখ ফাইল) নিয়ে `source/build.js` এর `SEO` তালিকায় সব পার্টস দিন।
- **মোবাইল সাইটের সাথে সম্পর্ক:** দুই সাইট আলাদা ডাটাবেস ও আলাদা Cloudflare প্রজেক্টে চলে (অর্ডার, কাস্টমার, অ্যাডমিন আলাদা)। কোড একই উৎস থেকে তৈরি: `source/make_laptop.py` চালালে মোবাইল সাইটের যেকোনো আপডেট ল্যাপটপ সাইটেও চলে আসে।

## ৮. জরুরি তথ্য''')
r = r.replace('## ২. লাইভ করার ধাপ', MIG + '\n## ২. লাইভ করার ধাপ', 1)
open(os.path.join(K, 'README.md'), 'w', encoding='utf8').write(r)
print('kit ready:', os.listdir(K))
