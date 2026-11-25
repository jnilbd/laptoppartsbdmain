// /ads.txt for Google AdSense, built from the Publisher ID saved in Admin → সাইট সেটিংস
export async function onRequest({ env }) {
  let pub = '';
  try { const r = await env.DB.prepare("SELECT v FROM settings WHERE k='ads_pub'").first(); pub = r ? JSON.parse(r.v) : ''; } catch (e) {}
  const id = String(pub || '').trim().replace(/^ca-/, '');
  const body = /^pub-\d{10,20}$/.test(id) ? `google.com, ${id}, DIRECT, f08c47fec0942fa0\n` : '# AdSense publisher ID not set yet\n';
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
}
