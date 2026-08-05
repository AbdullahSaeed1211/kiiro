# Cloudflare Deployment — Kiiro (withkiiro.com)

Hand this file to any agent that needs to deploy or manage this site on
Cloudflare. It contains everything an agent needs to know.

## Where the site lives

| Thing | Value |
|---|---|
| **Cloudflare account** | `Abdullah.saeed1724@gmail.com's Account` |
| **Account ID** | `0985a5ca21b999db071e5690e835bf17` |
| **Pages project** | `kiiro` |
| **Production URL** | https://kiiro.pages.dev (direct uploads get `https://<hash>.kiiro.pages.dev` — the hash URL is *not* the canonical one) |
| **Custom domain** | https://withkiiro.com (cut over, DNS on Cloudflare, proxied) |
| **www** | `www.withkiiro.com` → 301 → apex via a Cloudflare redirect rule (path-preserving) |

⚠️ The login (`abdullah.saeed1724@gmail.com`) has access to a **second** Cloudflare
account (`Theguidancewelfare@gmail.com's Account`). Wrangler will refuse to pick
one in non-interactive mode. **Always** pass the account explicitly:

```bash
CLOUDFLARE_ACCOUNT_ID=0985a5ca21b999db071e5690e835bf17 wrangler pages ...
```

## How the site is built

- Next.js 16 with `output: "export"` in `next.config.mjs` → builds to `out/`
  (fully static; every route prerenders).
- The contact form endpoint `POST /api/contact` is a **Cloudflare Pages
  Function** at `functions/api/contact.js` — NOT a Next route handler (route
  handlers are unsupported in static export; `app/api/contact/route.js` was
  deleted). It calls the Resend REST API directly with `fetch` (no SDK, no
  `nodejs_compat` flag needed).
- Frontend calls `fetch("/api/contact")` unchanged — Pages Functions serve the
  same path as the old route handler.

## Deploy workflow

```bash
pnpm build                          # → out/
CLOUDFLARE_ACCOUNT_ID=0985a5ca21b999db071e5690e835bf17 \
  wrangler pages deploy out --project-name kiiro
```

Secrets are set on the project, not in the deploy:

```bash
CLOUDFLARE_ACCOUNT_ID=0985a5ca21b999db071e5690e835bf17 \
  wrangler pages secret put <NAME> --project-name kiiro   # value via stdin
```

⚠️ **Secrets attach at deployment time.** Adding/updating a secret requires a
redeploy (`wrangler pages deploy`) before the live function sees it.

## Secrets (production)

| Secret | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key for contact-form email (required — function returns 500 without it) |
| `CONTACT_FROM_EMAIL` | From address, must be on a verified Resend domain |
| `CONTACT_TO_EMAIL` | Where lead notifications are delivered |

(All three were set 2026-08-05; the function has sensible defaults for the
email addresses if they're ever removed.)

## Config files

- `wrangler.toml` — `name = "kiiro"`, `pages_build_output_dir = "out"`.
  ⚠️ Pages config does **not** accept `account_id` (wrangler rejects the file);
  the account is passed via env var instead (see above).
- `functions/api/contact.js` — the only server-side code.
- `public/sitemap.xml`, `public/robots.txt` — SEO; sitemap uses
  `https://withkiiro.com/...` URLs.

## Gotchas learned the hard way

1. **Two accounts on one login** — always set `CLOUDFLARE_ACCOUNT_ID`.
2. **Secrets need a redeploy** to take effect (production is the current
   deployment — a `wrangler pages deploy` refreshes it).
3. **Hash URLs (`<hash>.kiiro.pages.dev`) are per-deployment** — use
   `kiiro.pages.dev` or `withkiiro.com` to check the live site.
4. Static export breaks on: route handlers, middleware, `next/image` default
   loader, Server Actions, cookies/headers/rewrites — keep any dynamic logic in
   `functions/`.
5. Email must use **inline styles** (Gmail strips `<style>`); the contact
   template is brand-styled (cream/ink/gold) inside the function.
