// LaptopParts BD — Cloudflare Pages Functions API (D1 database binding: DB)
// Env vars (Cloudflare dashboard → Pages → Settings → Variables):
//   ADMIN_EMAILS     comma list; users who register with these emails become admin (e.g. info@laptoppartsbd.com)
//   ADMIN_PHONE      gets new-order SMS alerts (e.g. 01974585757)
//   ADMIN_EMAIL      gets new-order email alerts (e.g. info@laptoppartsbd.com)
//   TURNSTILE_SITE_KEY / TURNSTILE_SECRET   Cloudflare Turnstile bot protection (optional, recommended)
//   RESEND_API_KEY + MAIL_FROM              email via resend.com (optional)
//   SMS_URL          your SMS gateway URL with {number} and {message} placeholders (optional)

const SITE_KIND = 'laptop';
const PART_NAMES = { display: 'Display', battery: 'Battery', backcover: 'Back Cover', chargingport: 'Charging Port Board', rearcam: 'Rear Camera', frontcam: 'Front Camera', motherboard: 'Motherboard', glass: 'Touch Glass', speaker: 'Loud Speaker', earpiece: 'Earpiece', mic: 'Microphone', flex: 'Main Flex Cable', frame: 'Middle Frame', buttons: 'Power & Volume Flex', fingerprint: 'Fingerprint Sensor', simtray: 'SIM Tray', vibrator: 'Vibration Motor', charger: 'Charger', keyboard: 'Keyboard', hinges: 'Hinge Set', 'top-cover': 'Top Cover (A Panel)', 'bottom-base': 'Bottom Case (D Panel)', palmrest: 'Palmrest (C Panel)', touchpad: 'Touchpad', 'cooling-fan': 'Cooling Fan', 'dc-jack': 'DC Jack', ioboard: 'USB/IO Board', 'wifi-card': 'WiFi Card', webcam: 'Webcam', lcdcable: 'Display Cable', bezel: 'Screen Bezel' };
const J = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });
const E = (msg, status = 400) => J({ error: msg }, status);
const now = () => new Date().toISOString();
const STATUS = { pending: 'নতুন', confirmed: 'কনফার্মড', shipped: 'পাঠানো হয়েছে', delivered: 'ডেলিভারড', cancelled: 'বাতিল' };
const PHONE_RE = /^01[3-9]\d{8}$/;
const clean = (v, n = 200) => String(v ?? '').trim().slice(0, n);
const enc = new TextEncoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const sha256 = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function hashPw(pw, saltB64) {
  const salt = saltB64 ? Uint8Array.from(atob(saltB64), c => c.charCodeAt(0)) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256);
  return `pbkdf2$100000$${b64(salt)}$${b64(bits)}`;
}
async function checkPw(pw, stored) {
  const [, , salt, h] = (stored || '').split('$');
  if (!salt) return false;
  const again = (await hashPw(pw, salt)).split('$')[3];
  if (again.length !== h.length) return false;
  let d = 0; for (let i = 0; i < h.length; i++) d |= again.charCodeAt(i) ^ h.charCodeAt(i);
  return d === 0;
}
const pub = u => u && { id: u.id, name: u.name, phone: u.phone, email: u.email, role: u.role };
const cookieOf = (req, n) => (req.headers.get('Cookie') || '').split(/;\s*/).map(c => c.split('=')).find(([k]) => k === n)?.[1];
const sessCookie = (tok, age) => `lp_s=${tok}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;

async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET) return true;
  if (!token) return false;
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip || '' }) });
  const j = await r.json().catch(() => ({}));
  return !!j.success;
}

// ---------- notifications (SMS + email) ----------
const NOTE = {
  welcome: u => ({ sms: `LaptopParts BD তে স্বাগতম ${u.name}! আপনার অ্যাকাউন্ট তৈরি হয়েছে। সাহায্যে WhatsApp: 01974585757`, subject: 'LaptopParts BD তে স্বাগতম', html: `<p>প্রিয় ${u.name},</p><p>LaptopParts BD তে আপনার অ্যাকাউন্ট তৈরি হয়েছে। এখন থেকে অর্ডার ট্র্যাক করতে ও দ্রুত চেকআউট করতে পারবেন।</p>` }),
  order: o => ({ sms: `ধন্যবাদ ${o.name}! অর্ডার ${o.code} পেয়েছি, মোট ${o.total} টাকা। শিগগিরই কল করে কনফার্ম করব। 01974585757`, subject: 'অর্ডার পেয়েছি: ' + o.code, html: `<p>প্রিয় ${o.name},</p><p>আপনার অর্ডার <b>${o.code}</b> আমরা পেয়েছি। মোট: <b>${o.total} টাকা</b> (${o.pay})।</p><ul>${(o.items || []).map(i => `<li>${i.model}: ${i.title} (${i.cond}) × ${i.q}</li>`).join('')}</ul><p>ঠিকানা: ${o.address}</p><p>শিগগিরই আমরা কল করে কনফার্ম করব।</p>`, admin: `নতুন অর্ডার ${o.code}: ${o.name} ${o.phone}, ${o.total} টাকা` }),
  paid: o => ({ sms: `পেমেন্ট সফল! অর্ডার ${o.code} এর ${o.total} টাকা পেয়েছি। ধন্যবাদ - LaptopParts BD`, subject: 'পেমেন্ট সফল: ' + o.code, html: `<p>আপনার অর্ডার <b>${o.code}</b> এর পেমেন্ট (${o.total} টাকা) সফলভাবে গ্রহণ করা হয়েছে।</p>`, admin: `অনলাইন পেমেন্ট এসেছে: ${o.code}, ${o.total} টাকা` }),
  status: o => ({ sms: `অর্ডার ${o.code}: ${STATUS[o.status] || o.status}${o.tracking ? ' (ট্র্যাকিং ' + o.tracking + ')' : ''}। প্রশ্ন থাকলে কল/WhatsApp: 01974585757 - LaptopParts BD`, subject: `অর্ডার আপডেট: ${o.code} (${STATUS[o.status] || o.status})`, html: `<p>প্রিয় ${o.name},</p><p>আপনার অর্ডার <b>${o.code}</b> এর বর্তমান অবস্থা: <b>${STATUS[o.status] || o.status}</b>।</p>` }),
  listing: l => ({ sms: 'আপনার বিজ্ঞাপন অনুমোদিত হয়েছে এবং LaptopParts BD তে প্রকাশিত। ক্রেতা সরাসরি আপনাকে কল করবে।', subject: 'বিজ্ঞাপন প্রকাশিত হয়েছে', html: '<p>আপনার ইউজড পার্টসের বিজ্ঞাপন অনুমোদিত হয়েছে এবং সাইটে প্রকাশিত হয়েছে।</p>' }),
  request: r => ({ sms: 'আপনার খোঁজা পার্টস পাওয়া গেছে! অর্ডার করতে কল/WhatsApp করুন: 01974585757 - LaptopParts BD', subject: 'আপনার পার্টস পাওয়া গেছে', html: '<p>আপনি যে পার্টস খুঁজছিলেন তা আমাদের স্টকে এসেছে। অর্ডার করতে কল বা WhatsApp করুন: 01974585757</p>' }),
  custom: o => ({ sms: o.message, subject: o.subject || 'LaptopParts BD', html: `<p>${String(o.message).replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p>` })
};
const mailWrap = (title, body) => `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #e3e7ea;border-radius:12px;overflow:hidden"><div style="background:#1d4ed8;color:#fff;padding:16px 20px;font-size:20px;font-weight:bold">LaptopParts BD</div><div style="padding:20px;color:#14213d;font-size:15px;line-height:1.6"><h2 style="margin-top:0;font-size:18px">${title}</h2>${body}<p style="margin-top:24px;color:#5b6475;font-size:13px">কল/WhatsApp: 01974585757 · ইমেইল: info@laptoppartsbd.com</p></div></div>`;
async function sendSms(env, to, msg, conf) {
  const SMS_URL = conf?.sms_url || env.SMS_URL;
  if (!SMS_URL) return 'SMS সার্ভিস সেটআপ নেই';
  const num = '88' + String(to).replace(/\D/g, '').replace(/^88/, '');
  const url = SMS_URL.replace('{number}', encodeURIComponent(num)).replace('{message}', encodeURIComponent(msg));
  const r = await fetch(url).catch(e => ({ ok: false, statusText: e.message }));
  return r.ok ? 'পাঠানো হয়েছে' : 'ব্যর্থ: ' + (r.status || '') + ' ' + (r.statusText || '');
}
async function sendMail(env, to, subject, html, conf) {
  const key = conf?.resend_key || env.RESEND_API_KEY, from = conf?.mail_from || env.MAIL_FROM;
  if (!key || !from) return 'ইমেইল সার্ভিস সেটআপ নেই';
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to: [to], subject, html: mailWrap(subject, html) }) }).catch(e => ({ ok: false, statusText: e.message }));
  return r.ok ? 'পাঠানো হয়েছে' : 'ব্যর্থ: ' + (r.status || '') + ' ' + (r.statusText || '');
}
// Telegram alert to the shop owner (bot token + chat id from Admin → Integrations, or env TG_TOKEN / TG_CHAT)
async function sendTelegram(conf, text) {
  const tok = conf.tg_token, chat = conf.tg_chat;
  if (!tok || !chat) return 'টেলিগ্রাম সেটআপ নেই';
  const r = await fetch(`https://api.telegram.org/bot${tok}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: text.slice(0, 4000), disable_web_page_preview: true }) }).catch(e => ({ ok: false, statusText: e.message }));
  return r.ok ? 'পাঠানো হয়েছে' : 'ব্যর্থ: ' + (r.status || '') + ' ' + (r.statusText || '');
}
const TG = {
  order: o => `🛒 নতুন অর্ডার — LaptopParts BD\n🧾 ${o.code}\n👤 ${o.name}\n📞 ${o.phone}\n📍 ${o.address || ''}\n` + (o.items || []).map(i => `• ${i.title || i.id}${i.cond ? ' (' + i.cond + ')' : ''} × ${i.q} = ৳${i.price * i.q}`).join('\n') + `\n💳 ${o.pay}\n💰 মোট ৳${o.total}` + (o.site ? `\n🔗 ${o.site}/admin/` : ''),
  paid: o => `✅ অনলাইন পেমেন্ট পাওয়া গেছে — ${o.code} · ৳${o.total}`,
};
async function notify(env, kind, o) {
  const t = NOTE[kind] && NOTE[kind](o); if (!t) return;
  const log = (channel, to, body, status) => env.DB.prepare('INSERT INTO notifs(channel,recipient,kind,body,status,created) VALUES(?,?,?,?,?,?)').bind(channel, to, kind, body, status, now()).run();
  const conf = await getConf(env), jobs = [];
  if (o.phone && PHONE_RE.test(o.phone)) jobs.push(sendSms(env, o.phone, t.sms, conf).then(s => log('sms', o.phone, t.sms, s)));
  if (o.email && /@/.test(o.email)) jobs.push(sendMail(env, o.email, t.subject, t.html, conf).then(s => log('email', o.email, t.subject, s)));
  if (TG[kind] && conf.tg_token && conf.tg_chat && conf.alert_tg !== false) jobs.push(sendTelegram(conf, TG[kind](o)).then(s => log('telegram', 'অ্যাডমিন', kind, s)));
  if (t.admin) {
    if (conf.alert_sms && conf.admin_phone) jobs.push(sendSms(env, conf.admin_phone, t.admin, conf).then(s => log('sms', conf.admin_phone + ' (অ্যাডমিন)', t.admin, s)));
    if (conf.alert_email && conf.admin_email) jobs.push(sendMail(env, conf.admin_email, t.admin, t.html, conf).then(s => log('email', conf.admin_email + ' (অ্যাডমিন)', t.admin, s)));
  }
  await Promise.allSettled(jobs);
}

// ---------- integration config (admin panel → D1 'config' table, falls back to env) ----------
const SECRET_KEYS = ['tg_token', 'steadfast_key', 'steadfast_secret', 'ssl_store_pass', 'fb_token', 'sms_url', 'resend_key', 'cron_key'];
async function getConf(env) {
  const rows = (await env.DB.prepare('SELECT k,v FROM config').all()).results || [];
  const c = {}; rows.forEach(r => { try { c[r.k] = JSON.parse(r.v) } catch { c[r.k] = r.v } });
  const fb = (k, e) => { if (c[k] == null || c[k] === '') c[k] = env[e] || c[k] || ''; };
  fb('sms_url', 'SMS_URL'); fb('resend_key', 'RESEND_API_KEY'); fb('mail_from', 'MAIL_FROM'); fb('admin_phone', 'ADMIN_PHONE'); fb('admin_email', 'ADMIN_EMAIL'); fb('tg_token', 'TG_TOKEN'); fb('tg_chat', 'TG_CHAT');
  if (c.alert_tg == null) c.alert_tg = true; if (c.alert_sms == null) c.alert_sms = true; if (c.alert_email == null) c.alert_email = true;
  c.graph_version = c.graph_version || 'v23.0'; c.fb_hour = c.fb_hour == null || c.fb_hour === '' ? 10 : +c.fb_hour;
  return c;
}

// ---------- helpers ----------
const all = async (env, sql, ...b) => (await env.DB.prepare(sql).bind(...b).all()).results || [];
const one = (env, sql, ...b) => env.DB.prepare(sql).bind(...b).first();
const run = (env, sql, ...b) => env.DB.prepare(sql).bind(...b).run();
async function settings(env) { const rows = await all(env, 'SELECT k,v FROM settings'); const s = {}; rows.forEach(r => { try { s[r.k] = JSON.parse(r.v) } catch { s[r.k] = r.v } }); return s; }
async function tooMany(env, ip, kind, max, minutes) {
  const since = new Date(Date.now() - minutes * 60000).toISOString();
  const r = await one(env, 'SELECT COUNT(*) c FROM attempts WHERE ip=? AND kind=? AND created>?', ip, kind, since);
  return (r?.c || 0) >= max;
}
const attempt = (env, ip, kind) => run(env, 'INSERT INTO attempts(ip,kind,created) VALUES(?,?,?)', ip, kind, now());
async function startSession(env, userId) {
  const tok = hex(crypto.getRandomValues(new Uint8Array(32)));
  await run(env, 'INSERT INTO sessions(token_hash,user_id,expires) VALUES(?,?,?)', await sha256(tok), userId, new Date(Date.now() + 30 * 864e5).toISOString());
  return tok;
}
async function steadfast(cf, method, path, body) {
  const r = await fetch('https://portal.packzy.com/api/v1' + path, { method, headers: { 'Api-Key': cf.steadfast_key, 'Secret-Key': cf.steadfast_secret, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  return r.json().catch(() => ({ message: 'HTTP ' + r.status }));
}
async function fbPost(env, cf, row) {
  const ep = `https://graph.facebook.com/${cf.graph_version}/${cf.fb_page_id}/photos`;
  const send = field => fetch(ep, { method: 'POST', body: new URLSearchParams({ url: row.image, [field]: row.caption, access_token: cf.fb_token }) }).then(x => x.json()).catch(e => ({ error: { message: e.message } }));
  let res = await send('message');
  if (res.error && /param|message/i.test(res.error.message || '')) res = await send('caption');
  if (res.id || res.post_id) { await run(env, "UPDATE fbposts SET status='posted', fb_id=?, posted=?, error='' WHERE id=?", String(res.post_id || res.id), now(), row.id); return 'posted'; }
  const msg = (res.error && res.error.message) || 'অজানা সমস্যা';
  await run(env, "UPDATE fbposts SET status='failed', error=? WHERE id=?", msg.slice(0, 300), row.id);
  return msg;
}
const parseOrder = o => ({ ...o, items: (() => { try { return JSON.parse(o.items) } catch { return [] } })() });

const PAYHUB_API = 'https://payhub.jnilbd.workers.dev';

export async function onRequest(context) {
  const { request: req, env, params, waitUntil } = context;
  const url = new URL(req.url), method = req.method, seg = [].concat(params.route || []), r = seg.join('/');
  const ip = req.headers.get('CF-Connecting-IP') || '0.0.0.0';
  try {
    if (!env.DB) return E('ডাটাবেস (D1) যুক্ত করা হয়নি। README দেখুন।', 500);
    // CSRF guard: mutating requests must be JSON from this origin
    const external = r.startsWith('pay/return') || r === 'pay/ipn' || r === 'cron' || r.startsWith('payhub/');
    if (!external && method !== 'GET' && method !== 'HEAD') {
      const origin = req.headers.get('Origin');
      if (origin && new URL(origin).host !== url.host) return E('অনুমতি নেই', 403);
      if (method !== 'DELETE' && !(req.headers.get('Content-Type') || '').includes('application/json')) return E('Bad request', 415);
    }
    const body = external ? {} : method !== 'GET' && method !== 'DELETE' ? await req.json().catch(() => ({})) : {};

    // current user
    let me = null;
    const tok = cookieOf(req, 'lp_s');
    if (tok) {
      me = await one(env, 'SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?', await sha256(tok), now());
      if (me && me.blocked) me = null;
    }

    // ---------- public ----------
    if (r === 'catalog') {
      const [ov, models, listings, imgs, st] = await Promise.all([all(env, 'SELECT id,price,stock,pn FROM overrides'), all(env, 'SELECT id,brand,name,tier,created FROM models ORDER BY id'), all(env, "SELECT id,model,part,grade,price,area,name,phone,note,created FROM listings WHERE status='approved' ORDER BY id DESC LIMIT 300"), all(env, 'SELECT k,v FROM images'), settings(env)]);
      const overrides = {}; ov.forEach(o => overrides[o.id] = { price: o.price, stock: o.stock, pn: o.pn || '' });
      const images = {}; imgs.forEach(i => images[i.k] = i.v);
      const cf = await getConf(env);
      return J({ overrides, models, listings, images, settings: st, tsKey: env.TURNSTILE_SITE_KEY || '', online: !!(cf.ssl_enabled && cf.ssl_store_id && cf.ssl_store_pass) });
    }
    if (r === 'me') return J({ user: pub(me) });
    // Google Merchant Center / Shopping product feed: only parts with a real price set by the admin
    if (r === 'feed.xml') {
      const rows = await all(env, 'SELECT id,price,stock FROM overrides WHERE price>0 LIMIT 20000');
      const site = url.origin, x = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const items = rows.map(o => {
        const [ms, pk, ck] = o.id.split('|'); if (!ms || !pk || ms.startsWith('univ-')) return '';
        const brand = ms.split('-')[0], model = ms.split('-').map(w => /\d/.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)).join(' ');
        const part = PART_NAMES[pk] || pk, cond = ck === 'us' ? 'used' : 'new', path = SITE_KIND === 'laptop' ? `/parts/${ms}/${pk}/` : `/${ms}/${pk}/`;
        return `<item><g:id>${x(o.id)}</g:id><g:title>${x(model + ' ' + part + (ck === 'us' ? ' (Used Original)' : ck === 'nc' ? ' (Copy/OEM)' : ' (Original)'))}</g:title><g:description>${x(model + ' ' + part + ' for Bangladesh. Cash on delivery in 64 districts. WhatsApp 01974585757')}</g:description><g:link>${site}${path}</g:link><g:image_link>${site}/assets/og/${ms}.jpg</g:image_link><g:availability>${o.stock === 0 ? 'out_of_stock' : 'in_stock'}</g:availability><g:price>${o.price} BDT</g:price><g:condition>${cond}</g:condition><g:brand>${x(brand[0].toUpperCase() + brand.slice(1))}</g:brand><g:identifier_exists>no</g:identifier_exists><g:google_product_category>${SITE_KIND === 'laptop' ? 'Electronics &gt; Electronics Accessories &gt; Computer Components &gt; Laptop Parts' : 'Electronics &gt; Communications &gt; Telephony &gt; Mobile Phone Accessories &gt; Mobile Phone Replacement Parts'}</g:google_product_category><g:shipping><g:country>BD</g:country><g:price>130 BDT</g:price></g:shipping></item>`;
      }).join('');
      return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>${x(env.SITE_NAME || 'LaptopParts BD')}</title><link>${site}</link><description>Parts catalogue</description>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
    }
    if (seg[0] === 'img' && seg[1]) {
      const row = await one(env, 'SELECT data FROM images WHERE k=?', seg[1]);
      if (!row) return new Response('Not found', { status: 404 });
      const [meta, data] = row.data.split(',');
      const type = (meta.match(/data:([^;]+)/) || [])[1] || 'image/png';
      const bin = Uint8Array.from(atob(data), c => c.charCodeAt(0));
      return new Response(bin, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=31536000, immutable' } });
    }
    if (r === 'auth/register' && method === 'POST') {
      if (await tooMany(env, ip, 'register', 5, 60)) return E('অনেকবার চেষ্টা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন', 429);
      if (!(await verifyTurnstile(env, body.ts, ip))) return E('বট যাচাই ব্যর্থ হয়েছে, আবার চেষ্টা করুন', 403);
      const name = clean(body.name, 80), phone = clean(body.phone, 15), email = clean(body.email, 120).toLowerCase(), pw = String(body.password || '');
      if (!name || !PHONE_RE.test(phone)) return E('নাম ও সঠিক মোবাইল নম্বর দিন');
      if (pw.length < 6 || pw.length > 128) return E('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে');
      if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return E('সঠিক ইমেইল দিন');
      const dup = await one(env, `SELECT id FROM users WHERE phone=? OR (email<>'' AND email=?)`, phone, email || '#');
      if (dup) return E('এই মোবাইল/ইমেইল দিয়ে আগেই অ্যাকাউন্ট আছে');
      await attempt(env, ip, 'register');
      const admins = (env.ADMIN_EMAILS || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
      const role = email && admins.includes(email) ? 'admin' : 'customer';
      const res = await run(env, 'INSERT INTO users(name,phone,email,pw,role,blocked,created) VALUES(?,?,?,?,?,0,?)', name, phone, email, await hashPw(pw), role, now());
      const u = { id: res.meta.last_row_id, name, phone, email, role };
      waitUntil(notify(env, 'welcome', u));
      return J({ user: pub(u) }, 200, { 'Set-Cookie': sessCookie(await startSession(env, u.id), 30 * 86400) });
    }
    if (r === 'auth/login' && method === 'POST') {
      if (await tooMany(env, ip, 'login-fail', 10, 15)) return E('অনেকবার ভুল হয়েছে। ১৫ মিনিট পর আবার চেষ্টা করুন', 429);
      if (!(await verifyTurnstile(env, body.ts, ip))) return E('বট যাচাই ব্যর্থ হয়েছে, আবার চেষ্টা করুন', 403);
      const id = clean(body.id, 120).toLowerCase();
      const u = await one(env, `SELECT * FROM users WHERE phone=? OR (email<>'' AND email=?)`, id, id);
      if (!u || !(await checkPw(String(body.password || ''), u.pw))) { await attempt(env, ip, 'login-fail'); return E('মোবাইল/ইমেইল বা পাসওয়ার্ড ভুল', 401); }
      if (u.blocked) return E('অ্যাকাউন্টটি ব্লক করা আছে', 403);
      return J({ user: pub(u) }, 200, { 'Set-Cookie': sessCookie(await startSession(env, u.id), 30 * 86400) });
    }
    if (r === 'auth/logout') {
      if (tok) await run(env, 'DELETE FROM sessions WHERE token_hash=?', await sha256(tok));
      return J({ ok: 1 }, 200, { 'Set-Cookie': sessCookie('', 0) });
    }
    if (r === 'orders' && method === 'POST') {
      if (await tooMany(env, ip, 'order', 15, 60)) return E('অনেক অর্ডার হয়েছে, পরে চেষ্টা করুন বা WhatsApp করুন', 429);
      if (!me && !(await verifyTurnstile(env, body.ts, ip))) { /* soft: orders still accepted without token if Turnstile is off */ }
      const st = await settings(env);
      const items = (Array.isArray(body.items) ? body.items : []).slice(0, 50).map(i => ({ id: clean(i.id, 120), title: clean(i.title, 80), model: clean(i.model, 80), cond: clean(i.cond, 60), price: Math.max(0, Math.round(+i.price || 0)), q: Math.min(20, Math.max(1, Math.round(+i.q || 1))) }));
      const name = clean(body.name, 80), phone = clean(body.phone, 15), address = clean(body.address, 400);
      if (!items.length) return E('কার্ট খালি');
      if (!name || !PHONE_RE.test(phone) || !address) return E('নাম, সঠিক মোবাইল নম্বর ও ঠিকানা দিন');
      const subtotal = items.reduce((a, i) => a + i.price * i.q, 0);
      const din = +(st.din ?? 70), dout = +(st.dout ?? 130), free = +(st.free ?? 5000), fitFee = +(st.fit ?? 300);
      const zone = +body.zone === dout ? dout : din;
      const delivery = subtotal >= free ? 0 : zone, fit = body.fit ? 1 : 0, total = subtotal + delivery + (fit ? fitFee : 0);
      const code = 'LP' + Date.now().toString().slice(-7) + Math.floor(Math.random() * 10);
      const pay = ['COD', 'bKash', 'Nagad', 'Rocket', 'Online'].includes(body.pay) ? body.pay : 'COD';
      const email = me?.email || clean(body.email, 120);
      const res = await run(env, 'INSERT INTO orders(code,user_id,name,phone,email,address,zone,fit,pay,items,subtotal,delivery,fit_fee,total,status,note,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
        code, me?.id || null, name, phone, email, address, zone, fit, pay, JSON.stringify(items), subtotal, delivery, fit ? fitFee : 0, total, 'pending', '', now());
      await attempt(env, ip, 'order');
      waitUntil(notify(env, 'order', { code, name, phone, email, total, pay, items, address, site: url.origin }));
      return J({ order: { id: res.meta.last_row_id, code, total } });
    }
    if (r === 'orders/mine') { if (!me) return E('লগইন করুন', 401); return J({ orders: (await all(env, 'SELECT * FROM orders WHERE user_id=? ORDER BY id DESC LIMIT 100', me.id)).map(parseOrder) }); }
    if (r === 'listings' && method === 'POST') {
      if (await tooMany(env, ip, 'listing', 10, 60)) return E('অনেক বিজ্ঞাপন হয়েছে, পরে চেষ্টা করুন', 429);
      const l = { model: clean(body.model, 120), part: clean(body.part, 40), grade: clean(body.grade, 2), price: Math.round(+body.price || 0), area: clean(body.area, 80), name: clean(body.name, 80), phone: clean(body.phone, 15), note: clean(body.note, 500) };
      if (!l.model || !l.part || l.price < 50 || !PHONE_RE.test(l.phone) || !l.name) return E('সব তথ্য সঠিকভাবে দিন');
      await run(env, "INSERT INTO listings(user_id,model,part,grade,price,area,name,phone,note,status,created) VALUES(?,?,?,?,?,?,?,?,?,'pending',?)", me?.id || null, l.model, l.part, l.grade, l.price, l.area, l.name, l.phone, l.note, now());
      await attempt(env, ip, 'listing');
      return J({ listing: l });
    }
    if (r === 'listings/mine') { if (!me) return E('লগইন করুন', 401); return J({ listings: await all(env, 'SELECT * FROM listings WHERE user_id=? ORDER BY id DESC', me.id) }); }
    if (r === 'requests' && method === 'POST') {
      if (await tooMany(env, ip, 'request', 10, 60)) return E('অনেক রিকোয়েস্ট হয়েছে, পরে চেষ্টা করুন', 429);
      const phone = clean(body.phone, 15); if (!PHONE_RE.test(phone)) return E('সঠিক মোবাইল নম্বর দিন');
      await run(env, "INSERT INTO requests(model,part,name,phone,note,status,created) VALUES(?,?,?,?,?,'open',?)", clean(body.model, 120), clean(body.part, 40), clean(body.name, 80), phone, clean(body.note, 500), now());
      await attempt(env, ip, 'request');
      waitUntil(getConf(env).then(cf => sendTelegram(cf, `🔎 নতুন পার্টস রিকোয়েস্ট — LaptopParts BD\n📱 ${clean(body.model, 120)} · ${clean(body.part, 40)}\n👤 ${clean(body.name, 80)} ${phone}\n📝 ${clean(body.note, 500)}`)).catch(() => {}));
      return J({ ok: 1 });
    }
    if (r === 'track' && method === 'POST') {
      const ua = req.headers.get('User-Agent') || '';
      if (/bot|crawl|spider|slurp|preview|headless/i.test(ua)) return J({ ok: 1 });
      const cf = req.cf || {};
      // চীনের (Zhengzhou ইত্যাদি) স্ক্র্যাপার বট: প্রতি হিটে নতুন sid, ১টা করে পেজ। আসল ক্রেতা নয়, তাই গোনা হয় না।
      if (cf.country === 'CN' || (cf.botManagement && cf.botManagement.verifiedBot)) return J({ ok: 1 });
      await run(env, 'INSERT INTO visits(type,sid,path,title,source,q,country,city,device,created) VALUES(?,?,?,?,?,?,?,?,?,?)', clean(body.type, 10), clean(body.sid, 20), clean(body.path, 200), clean(body.title, 120), clean(body.source, 60), clean(body.q, 120), cf.country || '', cf.city || '', /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop', now());
      if (Math.random() < 0.01) waitUntil(run(env, 'DELETE FROM visits WHERE created<?', new Date(Date.now() - 180 * 864e5).toISOString()));
      return J({ ok: 1 });
    }
    if (r === 'errors' && method === 'POST') {
      const c = await one(env, 'SELECT COUNT(*) c FROM errors'); if ((c?.c || 0) > 2000) return J({ ok: 1 });
      await run(env, 'INSERT INTO errors(msg,src,line,path,ua,created) VALUES(?,?,?,?,?,?)', clean(body.msg, 500), clean(body.src, 200), +body.line || 0, clean(body.path, 200), clean(body.ua, 160), now());
      return J({ ok: 1 });
    }

    // ---------- SSLCommerz payment ----------
    // ---------- PayHub (bKash/Nagad/Rocket/Upay/bank straight to the owner's own accounts) ----------
    if (r === 'pay/init' && method === 'POST' && env.PAYHUB_KEY) {
      const o = await one(env, 'SELECT * FROM orders WHERE code=?', clean(body.code, 20));
      if (!o || o.paid) return E('অর্ডার পাওয়া যায়নি বা আগেই পরিশোধিত');
      const res = await fetch(PAYHUB_API + '/v1/payments', { method: 'POST', headers: { Authorization: 'Bearer ' + env.PAYHUB_KEY, 'Content-Type': 'application/json', 'Idempotency-Key': `${o.code}-${o.total}-${Math.floor(Date.now() / 1500000)}` },
        body: JSON.stringify({ amount: o.total, order_id: o.code, description: 'LaptopParts BD অর্ডার #' + o.code, success_url: url.origin + '/api/payhub/return', cancel_url: url.origin + '/account/?payfail=' + encodeURIComponent(o.code),
          customer: { name: o.name, phone: o.phone, email: o.email || '', address: (o.address || '').slice(0, 200) } }) }).then(x => x.json()).catch(() => ({}));
      if (!res.checkout_url) return E('অনলাইন পেমেন্ট শুরু করা যায়নি' + (res.error ? ': ' + res.error : ''));
      return J({ url: res.checkout_url });
    }
    if (r === 'payhub/return' || r === 'payhub/webhook') {
      const pid = r === 'payhub/return' ? url.searchParams.get('payment_id') || '' : ((await req.json().catch(() => ({}))).data || {}).id || '';
      let p = null;
      if (/^pay_[A-Za-z0-9]{10,40}$/.test(pid) && env.PAYHUB_KEY) {
        p = await fetch(PAYHUB_API + '/v1/payments/' + pid, { headers: { Authorization: 'Bearer ' + env.PAYHUB_KEY } }).then(x => x.json()).catch(() => null);
        if (p && p.status === 'paid') {
          const o = await one(env, 'SELECT * FROM orders WHERE code=?', clean(p.order_id, 20));
          if (o && !o.paid && Math.round(+p.amount) >= o.total) {
            const ref = [p.method, String(p.transaction_id || '').replace(/^[a-z]+:/, '')].filter(Boolean).join(' ') + ' · ' + p.id;
            await run(env, "UPDATE orders SET paid=1, pay_ref=?, pay='Online', note=TRIM(note || ' ' || ?), status=CASE WHEN status='pending' THEN 'confirmed' ELSE status END WHERE id=?", ref.slice(0, 80), '✅ অনলাইন পেমেন্ট ৳' + p.amount + ' (' + ref + ')', o.id);
            waitUntil(notify(env, 'paid', o));
          }
        }
      }
      if (r === 'payhub/webhook') return J({ ok: true });
      return Response.redirect(p && p.receipt_url ? p.receipt_url : url.origin + '/account/', 303);
    }

    if (r === 'pay/init' && method === 'POST') {
      const cf = await getConf(env);
      if (!(cf.ssl_enabled && cf.ssl_store_id && cf.ssl_store_pass)) return E('অনলাইন পেমেন্ট চালু নেই');
      const o = await one(env, 'SELECT * FROM orders WHERE code=?', clean(body.code, 20));
      if (!o || o.paid) return E('অর্ডার পাওয়া যায়নি বা আগেই পরিশোধিত');
      const host = cf.ssl_sandbox ? 'https://sandbox.sslcommerz.com' : 'https://securepay.sslcommerz.com';
      const base = url.origin + '/api/pay/return?code=' + o.code + '&s=';
      const f = new URLSearchParams({ store_id: cf.ssl_store_id, store_passwd: cf.ssl_store_pass, total_amount: String(o.total), currency: 'BDT', tran_id: o.code,
        success_url: base + 'success', fail_url: base + 'fail', cancel_url: base + 'cancel', ipn_url: url.origin + '/api/pay/ipn',
        cus_name: o.name, cus_email: o.email || 'customer@example.com', cus_add1: o.address.slice(0, 100), cus_city: 'Dhaka', cus_country: 'Bangladesh', cus_phone: o.phone,
        shipping_method: 'Courier', ship_name: o.name, ship_add1: o.address.slice(0, 100), ship_city: 'Dhaka', ship_postcode: '1000', ship_country: 'Bangladesh',
        num_of_item: String(JSON.parse(o.items || '[]').length || 1), product_name: 'Laptop Parts', product_category: 'Electronics', product_profile: 'physical-goods' });
      const res = await fetch(host + '/gwprocess/v4/api.php', { method: 'POST', body: f }).then(x => x.json()).catch(() => ({}));
      if (res.status !== 'SUCCESS' || !res.GatewayPageURL) return E('পেমেন্ট গেটওয়ে সাড়া দেয়নি: ' + (res.failedreason || 'অজানা কারণ'));
      return J({ url: res.GatewayPageURL });
    }
    if (r === 'pay/return' || r === 'pay/ipn') {
      const form = method === 'POST' ? Object.fromEntries(await req.formData().catch(() => new FormData())) : {};
      const code = clean(url.searchParams.get('code') || form.tran_id, 20), s = url.searchParams.get('s') || (form.status === 'VALID' ? 'success' : 'fail');
      let ok = false;
      if ((s === 'success' || r === 'pay/ipn') && form.val_id) {
        const cf = await getConf(env), host = cf.ssl_sandbox ? 'https://sandbox.sslcommerz.com' : 'https://securepay.sslcommerz.com';
        const v = await fetch(`${host}/validator/api/validationserverAPI.php?val_id=${encodeURIComponent(form.val_id)}&store_id=${encodeURIComponent(cf.ssl_store_id)}&store_passwd=${encodeURIComponent(cf.ssl_store_pass)}&format=json`).then(x => x.json()).catch(() => ({}));
        const o = await one(env, 'SELECT * FROM orders WHERE code=?', code);
        if (o && (v.status === 'VALID' || v.status === 'VALIDATED') && v.tran_id === o.code && Math.round(+v.amount) >= o.total && v.currency_type !== 'USD') {
          ok = true;
          if (!o.paid) { await run(env, "UPDATE orders SET paid=1, pay_ref=?, status=CASE WHEN status='pending' THEN 'confirmed' ELSE status END WHERE id=?", String(v.bank_tran_id || form.val_id).slice(0, 80), o.id); waitUntil(notify(env, 'paid', o)); }
        }
      }
      if (r === 'pay/ipn') return J({ ok });
      return Response.redirect(url.origin + '/account/?' + (ok ? 'paid=' : 'payfail=') + encodeURIComponent(code), 303);
    }
    // ---------- cron (call hourly from the small cron Worker) ----------
    if (r === 'cron') {
      const cf = await getConf(env);
      if (!cf.cron_key || url.searchParams.get('key') !== cf.cron_key) return E('অনুমতি নেই', 403);
      const out = {};
      const bdHour = (new Date().getUTCHours() + 6) % 24, today = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10);
      if (cf.fb_auto && cf.fb_page_id && cf.fb_token && bdHour === +cf.fb_hour) {
        const done = await one(env, "SELECT id FROM fbposts WHERE status='posted' AND substr(posted,1,10)=?", today);
        if (!done) { const nx = await one(env, "SELECT * FROM fbposts WHERE status='queued' ORDER BY id LIMIT 1"); if (nx) out.fb = await fbPost(env, cf, nx); else out.fb = 'queue empty'; }
      }
      if (cf.steadfast_key && cf.steadfast_secret) {
        const ship = await all(env, "SELECT * FROM orders WHERE status='shipped' AND courier LIKE 'Steadfast%' AND courier_ref<>'' LIMIT 30");
        for (const o of ship) {
          const st = await steadfast(cf, 'GET', '/status_by_cid/' + o.courier_ref).catch(() => null);
          const ds = st?.delivery_status; if (!ds || ds === o.courier_status) continue;
          await run(env, 'UPDATE orders SET courier_status=? WHERE id=?', ds, o.id);
          if (ds === 'delivered') { await run(env, "UPDATE orders SET status='delivered' WHERE id=?", o.id); waitUntil(notify(env, 'status', { ...o, status: 'delivered' })); }
        }
        out.courier = ship.length;
      }
      await run(env, 'DELETE FROM attempts WHERE created<?', new Date(Date.now() - 864e5).toISOString());
      await run(env, 'DELETE FROM sessions WHERE expires<?', now());
      return J({ ok: 1, ...out });
    }

    // ---------- admin ----------
    if (seg[0] === 'admin') {
      if (!me) return E('লগইন করুন', 401);
      if (me.role !== 'admin') return E('অ্যাডমিন অনুমতি নেই', 403);
      const t = seg[1], id = +seg[2];
      if (t === 'stats') {
        const today = now().slice(0, 10);
        const q = async (sql, ...b) => (await one(env, sql, ...b)) || {};
        const [o, p, td, rev, pipe, lp, ro, us, vt, er] = await Promise.all([
          q('SELECT COUNT(*) c FROM orders'), q("SELECT COUNT(*) c FROM orders WHERE status='pending'"), q('SELECT COUNT(*) c FROM orders WHERE created LIKE ?', today + '%'),
          q("SELECT COALESCE(SUM(total),0) c FROM orders WHERE status='delivered'"), q("SELECT COALESCE(SUM(total),0) c FROM orders WHERE status NOT IN ('delivered','cancelled')"),
          q("SELECT COUNT(*) c FROM listings WHERE status='pending'"), q("SELECT COUNT(*) c FROM requests WHERE status='open'"), q('SELECT COUNT(*) c FROM users'),
          q("SELECT COUNT(*) c FROM visits WHERE type='view' AND country<>'CN' AND created LIKE ?", today + '%'), q('SELECT COUNT(*) c FROM errors')]);
        return J({ orders: o.c, pending: p.c, today: td.c, revenue: rev.c, pipeline: pipe.c, listingsPending: lp.c, requestsOpen: ro.c, users: us.c, visitsToday: vt.c, errors: er.c });
      }
      if (t === 'orders' && method === 'GET') {
        const s = url.searchParams.get('status');
        const rows = s ? await all(env, 'SELECT * FROM orders WHERE status=? ORDER BY id DESC LIMIT 500', s) : await all(env, 'SELECT * FROM orders ORDER BY id DESC LIMIT 500');
        return J({ items: rows.map(parseOrder) });
      }
      if (t === 'orders' && method === 'PATCH') {
        const o = await one(env, 'SELECT * FROM orders WHERE id=?', id); if (!o) return E('পাওয়া যায়নি', 404);
        const status = STATUS[body.status] ? body.status : o.status;
        const courier = body.courier != null ? clean(body.courier, 40) : o.courier, tracking = body.tracking != null ? clean(body.tracking, 60) : o.tracking;
        await run(env, 'UPDATE orders SET status=?, note=?, courier=?, tracking=? WHERE id=?', status, clean(body.note ?? o.note, 500), courier || '', tracking || '', id);
        if (status !== o.status) waitUntil(notify(env, 'status', { ...o, status, courier, tracking }));
        return J({ ok: 1 });
      }
      if (t === 'overrides' && method === 'POST') {
        const stmts = (body.items || []).slice(0, 3000).map(it => it.reset ? env.DB.prepare('DELETE FROM overrides WHERE id=?').bind(clean(it.id, 120))
          : env.DB.prepare('INSERT INTO overrides(id,price,stock,pn) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET price=excluded.price, stock=excluded.stock, pn=excluded.pn').bind(clean(it.id, 120), Math.max(0, Math.round(+it.price || 0)), it.stock == null || it.stock === '' ? null : Math.max(0, Math.round(+it.stock)), clean(it.pn, 200)));
        for (let i = 0; i < stmts.length; i += 100) await env.DB.batch(stmts.slice(i, i + 100));
        return J({ ok: 1, n: stmts.length });
      }
      if (t === 'models' && method === 'POST') {
        const brand = clean(body.brand, 40), name = clean(body.name, 60), tier = Math.min(5, Math.max(1, +body.tier || 2));
        if (!brand || !name) return E('ব্র্যান্ড ও মডেলের নাম দিন');
        const res = await run(env, 'INSERT INTO models(brand,name,tier,created) VALUES(?,?,?,?)', brand, name, tier, now());
        return J({ model: { id: res.meta.last_row_id, brand, name, tier, created: now() } });
      }
      if (t === 'models' && method === 'DELETE') { await run(env, 'DELETE FROM models WHERE id=?', id); return J({ ok: 1 }); }
      if (t === 'listings' && method === 'GET') return J({ items: await all(env, 'SELECT * FROM listings ORDER BY id DESC LIMIT 500') });
      if (t === 'listings' && method === 'PATCH') {
        const l = await one(env, 'SELECT * FROM listings WHERE id=?', id); if (!l) return E('পাওয়া যায়নি', 404);
        const status = ['pending', 'approved', 'rejected'].includes(body.status) ? body.status : l.status;
        await run(env, 'UPDATE listings SET status=? WHERE id=?', status, id);
        if (status === 'approved' && l.status !== 'approved') waitUntil(notify(env, 'listing', l));
        return J({ ok: 1 });
      }
      if (t === 'listings' && method === 'DELETE') { await run(env, 'DELETE FROM listings WHERE id=?', id); return J({ ok: 1 }); }
      if (t === 'requests' && method === 'GET') return J({ items: await all(env, 'SELECT * FROM requests ORDER BY id DESC LIMIT 500') });
      if (t === 'requests' && method === 'PATCH') {
        const q = await one(env, 'SELECT * FROM requests WHERE id=?', id); if (!q) return E('পাওয়া যায়নি', 404);
        await run(env, 'UPDATE requests SET status=? WHERE id=?', body.status === 'done' ? 'done' : 'open', id);
        if (body.status === 'done' && q.status !== 'done') waitUntil(notify(env, 'request', q));
        return J({ ok: 1 });
      }
      if (t === 'users' && method === 'GET') return J({ items: await all(env, 'SELECT id,name,phone,email,role,blocked,created FROM users ORDER BY id DESC LIMIT 1000') });
      if (t === 'users' && method === 'PATCH') {
        if (id === me.id) return E('নিজের অ্যাকাউন্ট পরিবর্তন করা যাবে না');
        if (body.role) await run(env, 'UPDATE users SET role=? WHERE id=?', body.role === 'admin' ? 'admin' : 'customer', id);
        if (body.blocked != null) { await run(env, 'UPDATE users SET blocked=? WHERE id=?', body.blocked ? 1 : 0, id); if (body.blocked) await run(env, 'DELETE FROM sessions WHERE user_id=?', id); }
        return J({ ok: 1 });
      }
      if (t === 'settings' && method === 'PUT') {
        const allowed = { din: 'n', dout: 'n', free: 'n', fit: 'n', notice: 's', ads_pub: 's', ads_slot: 's', wa_gate: 'b' };
        const stmts = Object.entries(allowed).filter(([k]) => k in body).map(([k, ty]) => env.DB.prepare('INSERT INTO settings(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, JSON.stringify(ty === 'n' ? Math.max(0, +body[k] || 0) : ty === 'b' ? !!body[k] : clean(body[k], 300))));
        if (stmts.length) await env.DB.batch(stmts);
        return J({ ok: 1 });
      }
      if (t === 'visits') {
        const days = Math.min(365, Math.max(1, +url.searchParams.get('days') || 7)), since = new Date(Date.now() - days * 864e5).toISOString();
        const top = async (col, where = "type='view'", n = 10) => (await all(env, `SELECT ${col} k, COUNT(*) c FROM visits WHERE created>? AND country<>'CN' AND ${where} AND ${col}<>'' GROUP BY k ORDER BY c DESC LIMIT ${n}`, since)).map(x => [x.k, x.c]);
        const [tot, dd, pages, sources, countries, cities, devices, searches, recent] = await Promise.all([
          one(env, "SELECT SUM(type='view') pv, COUNT(DISTINCT sid) u FROM visits WHERE created>? AND country<>'CN'", since),
          all(env, "SELECT substr(created,1,10) d, SUM(type='view') pv, COUNT(DISTINCT sid) u FROM visits WHERE created>? AND country<>'CN' GROUP BY d ORDER BY d", since),
          top('path'), top('source'), top('country', '1=1'), top('city', '1=1'), top('device', '1=1'), top('q', "type='search'", 15),
          all(env, "SELECT * FROM visits WHERE country<>'CN' ORDER BY id DESC LIMIT 40")]);
        return J({ pageviews: tot?.pv || 0, visitors: tot?.u || 0, days: dd.map(x => [x.d, x.pv, x.u]), pages, sources, countries, cities, devices, searches, recent });
      }
      if (t === 'integrations' && method === 'GET') {
        const c = await getConf(env), outc = {};
        for (const [k, v] of Object.entries(c)) outc[k] = SECRET_KEYS.includes(k) ? (v ? true : '') : v;
        return J(outc);
      }
      if (t === 'integrations' && method === 'PUT') {
        const allowed = ['steadfast_enabled', 'steadfast_key', 'steadfast_secret', 'ssl_enabled', 'ssl_sandbox', 'ssl_store_id', 'ssl_store_pass', 'fb_page_id', 'fb_token', 'fb_auto', 'fb_hour', 'graph_version', 'sms_url', 'resend_key', 'mail_from', 'cron_key', 'alert_sms', 'alert_email', 'admin_phone', 'admin_email', 'tg_token', 'tg_chat', 'alert_tg'];
        const stmts = allowed.filter(k => k in body).map(k => env.DB.prepare('INSERT INTO config(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, JSON.stringify(typeof body[k] === 'boolean' ? body[k] : clean(body[k], 600))));
        if (stmts.length) await env.DB.batch(stmts);
        return J({ ok: 1 });
      }
      if (t === 'courier') {
        const cf = await getConf(env), o = await one(env, 'SELECT * FROM orders WHERE id=?', id);
        if (!o) return E('অর্ডার পাওয়া যায়নি', 404);
        if (!(cf.steadfast_enabled && cf.steadfast_key && cf.steadfast_secret)) return E('Steadfast চালু নেই। ইন্টিগ্রেশন ট্যাবে API key দিন।');
        if (method === 'POST') {
          if (o.courier_ref) return E('এই অর্ডারের পার্সেল আগেই বুক করা হয়েছে');
          const res = await steadfast(cf, 'POST', '/create_order', { invoice: o.code, recipient_name: o.name, recipient_phone: o.phone, recipient_address: o.address.slice(0, 250), cod_amount: o.paid ? 0 : o.total, note: 'Laptop parts. ' + (o.note || '') });
          const c = res?.consignment; if (!c) return E('Steadfast: ' + (res?.message || JSON.stringify(res?.errors || res || {})).slice(0, 200));
          await run(env, "UPDATE orders SET courier='Steadfast', courier_ref=?, tracking=?, courier_status=?, status=CASE WHEN status IN ('pending','confirmed') THEN 'shipped' ELSE status END WHERE id=?", String(c.consignment_id), String(c.tracking_code), String(c.status || 'in_review'), id);
          if (o.status === 'pending' || o.status === 'confirmed') waitUntil(notify(env, 'status', { ...o, status: 'shipped', courier: 'Steadfast', tracking: c.tracking_code }));
          return J({ ok: 1, tracking: c.tracking_code });
        }
        if (!o.courier_ref) return E('এই অর্ডার Steadfast এ বুক করা হয়নি');
        const st = await steadfast(cf, 'GET', '/status_by_cid/' + o.courier_ref);
        if (st?.delivery_status) await run(env, 'UPDATE orders SET courier_status=? WHERE id=?', st.delivery_status, id);
        return J({ status: st?.delivery_status || 'unknown' });
      }
      if (t === 'fb') {
        const cf = await getConf(env);
        if (method === 'GET') return J({ items: await all(env, 'SELECT * FROM fbposts ORDER BY id DESC LIMIT 300'), connected: !!(cf.fb_page_id && cf.fb_token), auto: !!cf.fb_auto, hour: +cf.fb_hour });
        if (seg[2] === 'queue' && method === 'POST') {
          const stmts = (body.items || []).slice(0, 400).map(x => env.DB.prepare("INSERT INTO fbposts(model,part,caption,image,status,created) VALUES(?,?,?,?,'queued',?)").bind(clean(x.model, 120), clean(x.part, 40), clean(x.caption, 3000), clean(x.image, 300), now()));
          for (let i = 0; i < stmts.length; i += 100) await env.DB.batch(stmts.slice(i, i + 100));
          return J({ ok: 1, n: stmts.length });
        }
        if (seg[2] === 'post' && method === 'POST') {
          if (!(cf.fb_page_id && cf.fb_token)) return E('Facebook Page যুক্ত নেই। ইন্টিগ্রেশন ট্যাবে Page ID ও Token দিন।');
          const res = await run(env, "INSERT INTO fbposts(model,part,caption,image,status,created) VALUES(?,?,?,?,'queued',?)", clean(body.model, 120), clean(body.part, 40), clean(body.caption, 3000), clean(body.image, 300), now());
          const row = await one(env, 'SELECT * FROM fbposts WHERE id=?', res.meta.last_row_id);
          const r2 = await fbPost(env, cf, row);
          if (r2 !== 'posted') return E('Facebook: ' + r2);
          return J({ ok: 1 });
        }
        if (method === 'DELETE') { if (seg[2] === 'queued') await run(env, "DELETE FROM fbposts WHERE status='queued'"); else await run(env, "DELETE FROM fbposts WHERE id=? AND status<>'posted'", +seg[2]); return J({ ok: 1 }); }
      }
      if (t === 'errors' && method === 'GET') return J({ items: await all(env, 'SELECT * FROM errors ORDER BY id DESC LIMIT 300') });
      if (t === 'errors' && method === 'DELETE') { await run(env, 'DELETE FROM errors'); return J({ ok: 1 }); }
      if (t === 'notify-status') { const cf = await getConf(env); return J({ sms: !!cf.sms_url, email: !!(cf.resend_key && cf.mail_from), turnstile: !!env.TURNSTILE_SECRET, demo: false }); }
      if (t === 'notify' && method === 'GET') return J({ items: (await all(env, 'SELECT * FROM notifs ORDER BY id DESC LIMIT 300')).map(n => ({ ...n, to: n.recipient })) });
      if (t === 'notify' && method === 'POST') {
        const message = clean(body.message, 900), subject = clean(body.subject, 150);
        if (!message) return E('মেসেজ লিখুন');
        const targets = body.all ? await all(env, 'SELECT phone,email FROM users WHERE blocked=0') : [{ phone: clean(body.phone, 15), email: clean(body.email, 120) }];
        waitUntil((async () => { for (const x of targets) await notify(env, 'custom', { ...x, subject, message }); })());
        return J({ sent: targets.length });
      }
      if (t === 'images' && method === 'POST') {
        const k = clean(body.key, 140), data = String(body.data || '');
        if (!/^(brand|model)-[a-z0-9-]+$/.test(k) || !/^data:image\/(png|jpeg|webp|svg\+xml|gif);base64,/.test(data)) return E('ভুল ছবি');
        if (data.length > 600000) return E('ছবি অনেক বড়');
        await run(env, 'INSERT INTO images(k,data,v) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET data=excluded.data, v=excluded.v', k, data, Date.now());
        return J({ ok: 1 });
      }
      if (t === 'images' && method === 'DELETE') { await run(env, 'DELETE FROM images WHERE k=?', seg[2] || ''); return J({ ok: 1 }); }
    }
    return E('পাওয়া যায়নি', 404);
  } catch (err) {
    try { await run(env, 'INSERT INTO errors(msg,src,line,path,ua,created) VALUES(?,?,?,?,?,?)', 'SERVER: ' + String(err && err.message || err).slice(0, 450), 'api/' + r, 0, url.pathname, 'server', now()); } catch { }
    return E('সার্ভারে সমস্যা হয়েছে, আবার চেষ্টা করুন', 500);
  }
}
