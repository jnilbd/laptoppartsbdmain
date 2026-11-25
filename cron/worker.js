// LaptopParts BD — hourly automation trigger (Facebook auto-post, courier status sync, cleanup)
// Deploy as a separate Cloudflare Worker with a Cron Trigger "0 * * * *".
// Set two variables on this Worker: SITE_URL (e.g. https://laptoppartsbd.com) and CRON_KEY (same key you saved in Admin → Integrations).
export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(fetch(`${env.SITE_URL}/api/cron?key=${encodeURIComponent(env.CRON_KEY)}`).then(r => r.text()).then(t => console.log('cron', t)));
  },
  async fetch() { return new Response('LaptopParts cron worker is running'); }
};
