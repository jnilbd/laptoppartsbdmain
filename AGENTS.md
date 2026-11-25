# AGENTS.md: guide for AI coding assistants (LaptopParts BD)

Read this first. It applies to every AI tool (Claude Code, OpenAI Codex, Cursor, GitHub Copilot, Windsurf, Gemini CLI, Lovable-style agents).

## What this is
LaptopParts BD is a Bangladeshi laptop spare-parts shop: Bangla-first UI, new / copy / used parts, cart, WhatsApp ordering (01974585757), accounts, and a full admin panel. Hosted on **Cloudflare Pages + Pages Functions + D1** (SQLite). Live domain: https://laptoppartsbd.com

## Files you will edit
| Path | What it is |
|---|---|
| `source/laptopparts.html` | **The whole front-end app** in one file: CSS, catalogue data (brands, models, parts, prices), all pages, cart, account and admin panel. Most edits happen here. |
| `source/build.js` | Static site generator. Reads `source/laptopparts.html` and writes `dist/` (one SEO page per brand, model, category and product, sitemap.xml, robots.txt, llms.txt, share images). |
| `functions/api/[[route]].js` | Server API (auth, orders, admin, SMS/email, courier, payment, Facebook posts, product feed, cron). |
| `schema.sql` | D1 database tables. Add new columns with `ALTER TABLE` statements, never drop tables. |
| `dist/` | **Generated: do not edit by hand.** Re-create with `npm run build`. |
| `README.md` | Owner's guide in Bangla (deploy, Cloudflare, integrations). |

## Inside `source/laptopparts.html`
- `/* ===================== DATA` → `RAW` (brands → models with a price tier 1–5), `PARTS` (part keys, Bangla/English names, base price), `COND` (conditions), `SELLERS`, `TIER`, `POPULAR`.
- `/* ===================== HELPERS` → pricing (`offersRaw`, `offers`), illustrations (`modelArt`, `phoneSVG`), routing helpers (`pathFor`, `routeFromPath`, `go`), SEO (`setMeta`, `productLD`).
- `/* ===================== API, ACCOUNTS, SETTINGS` → `api()` client. In preview (no server) it uses a browser demo backend (`mockApi`); on the live site (`window.PB_STATIC`) it calls `/api/*`.
- `/* ===================== VIEWS` → page renderers `viewHome`, `viewBrand`, `viewModel`, `viewItem` (product page), `viewCat`, `viewAZ`, `viewSell`, login/account, `viewAdmin` + `adminTab`.
- `/* ===================== EVENTS & ROUTER` → `route()` maps URL → view and sets page title/description.
- URL structure (keep stable, it is indexed by Google): /parts/<model>/<part>/ (product) · /category/<part>/ · /brands/<brand>/ · /<model>/ (model) · /finder/ · /request/ · /universal/ · /models/

## Rules
1. Keep phone/WhatsApp numbers in English digits: 01974585757. Email: info@laptoppartsbd.com.
2. UI text is Bangla; keep product/model names in English.
3. Do not change existing URLs. If you must, add a 301 rule in `source/build.js` (`_redirects`).
4. Never put secrets (API keys, passwords) in code. They are entered in Admin → Integrations (stored in D1 `config`) or as Cloudflare secrets.
5. Real prices come from the admin panel (D1 `overrides`), not from the code. Code prices are automatic estimates.
6. Every server endpoint that changes data must check `me.role === 'admin'` (see the `admin` block) or validate input like the existing ones.
7. After editing, run `npm run build`, open `dist/` locally with `npm run dev`, then `npm run deploy`.

## Commands
```bash
npm install          # installs wrangler (Cloudflare CLI)
npm run build        # regenerate dist/ from source/
npm run dev          # local site + API at http://127.0.0.1:8788 (local D1)
npm run db:init      # create tables in the live D1 database (first time only)
npm run deploy       # publish to Cloudflare Pages
```
Image generation (logos, share images) needs `rsvg-convert` and ImageMagick; without them `build` keeps the existing images in `dist/assets/`.

## Common tasks
- **Add a model:** add `"Model Name:tier"` to the brand in `RAW` (or the owner can use Admin → মডেল যোগ without code).
- **Add a part category:** add an entry to `PARTS` (key, bn, en, base price, icon) and a symptom list in `SYM`.
- **Change design/colours:** CSS variables at the top of `<style>` (`--g` main colour, `--r` accent).
- **New page:** add a `viewX()` function, a branch in `route()`, a path in `pathFor`/`routeFromPath`, and a `page({...})` call in `build.js` for SEO.
