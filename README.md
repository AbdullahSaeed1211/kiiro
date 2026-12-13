# Kiiro — withkiiro.com

Product site for Kiiro, the open-source CRM
([kiiro-crm](https://github.com/AbdullahSaeed1211/kiiro-crm)) and its MCP gateway
([ops-mcp](https://github.com/AbdullahSaeed1211/ops-mcp)). It uses the Kiiro
Design System's neoclassical art direction.

Product screenshots in `public/product/` come from the CRM's demo workspace
(`docs/screenshots/` in kiiro-crm), where every name and number is fictional.
Never replace them with captures of a real workspace.

## Stack

- **Next.js 16** (App Router — every route prerenders to static)
- **React 19**
- **next/font/google** — Anton, Boldonse, Inter Tight (self-hosted, no external requests)
- No other runtime dependencies. Styling is inline styles per the source design +
  a small shared CSS layer (`app/globals.css`, `app/tokens.css`).

## Routes

| Path | Page |
|---|---|
| `/` | Product landing: tour, agents, MCP, features, self-hosting |
| `/start` | Onboarding: a five-step hosted workspace request, or self-hosting steps |
| `*` (not found) | 404 |

The old studio routes (`/services`, `/work`, `/blog`, `/about`, `/pricing`,
`/contact`, `/thank-you`) redirect to sections of `/` through `public/_redirects`.

## API (`api/`)

The site is a static frontend. Server-side work runs in a separate Hono Worker,
`kiiro-api`, at `https://api.withkiiro.com`:

| Route | Purpose |
|---|---|
| `POST /signup` | Validates a hosted workspace request from `/start`, stores it in the `kiiro-onboarding` D1 database and emails the operator the `pnpm tenant:new` and `tenant:provision` commands for it |
| `GET /admin/signups` | Requests, newest first, with their provisioning commands (`Authorization: Bearer $ADMIN_TOKEN`) |
| `PATCH /admin/signups/:id` | Declines a request or reopens it (`requested`, `declined`) |
| `POST /admin/signups/:id/provision` | Approves a request and starts the provisioning saga |
| `GET /admin/signups/:id/saga` | The saga's event log and the Workflow instance status, including the rollback outcome |
| `POST /internal/provision-callback` | The provisioning runner's result, signed with `PROVISION_CALLBACK_SECRET` |

Requests are saved before the email is sent, so a mail failure never loses one. Each address
can have one open request, and each client can send five requests an hour.

```bash
cd api
CLOUDFLARE_ACCOUNT_ID=0985a5ca21b999db071e5690e835bf17 npx wrangler d1 migrations apply kiiro-onboarding --remote
CLOUDFLARE_ACCOUNT_ID=0985a5ca21b999db071e5690e835bf17 npx wrangler deploy
```

### Provisioning saga

`ProvisionWorkspace` (a Cloudflare Workflow) turns an approved request into a workspace. An operator
approves each request; the public form never starts one, so nobody can make the account create paid
resources.

| Step | Forward | Compensation |
|---|---|---|
| Claim request | `requested` → `provisioning`, one conditional update, so only one instance wins | Mark `failed`, only if this instance holds the claim |
| Create database | D1 `ops-<slug>`, reused if it exists | Delete it |
| Create bucket | R2 `ops-<slug>`, reused if it exists | Delete it |
| Start runner | Dispatch `provision-workspace` in the private tenants repository (migrate, deploy, seed, brand colour) | Delete the Worker `ops-<slug>` |
| Wait for runner | Signed callback, 45-minute timeout | — |
| **Pivot** | The workspace is seeded and may hold data | Rollback is disabled from here |
| Email owner invitation, mark ready | Retried | On final failure: `needs_attention`, never rollback |

Before the pivot, any failure fails the instance and Workflows runs the compensations newest first.
After it, steps only retry forward. The `saga_events` table records every forward step and compensation.

`PROVISIONER` is `dry-run` until `CF_API_TOKEN`, `GITHUB_TOKEN` and `PROVISION_CALLBACK_SECRET` are set;
dry runs touch no Cloudflare or GitHub resource and accept `{"failAt": "create-bucket" | "runner" | "after-pivot"}`
to rehearse each failure path.

MCP: the gateway for hosted workspaces is the `kiiro-mcp` Worker at `https://mcp.withkiiro.com/t/<slug>/mcp`, deployed from the ops-mcp repository with `wrangler.kiiro.jsonc`.

Secrets: `RESEND_API_KEY` (operator email) and `ADMIN_TOKEN`. The admin token is kept in the
macOS Keychain (`security find-generic-password -s kiiro-api -a ADMIN_TOKEN -w`).

## Project layout

```
app/
  layout.js            root layout, fonts, base metadata
  fonts.js             next/font/google definitions
  globals.css          neoclassical page CSS (union of every page's <style>) + accordion
  tokens.css           design tokens (colors, radius, motion, gold scrollbar/focus)
  page.js              server wrapper (exports metadata)
  _pages/Home.js       the landing page ("use client", inline-styled)
  not-found.js         404 (scoped CSS in not-found.css)
public/imagery/        art-direction imagery (neo-*)
public/product/        CRM screenshots from the demo workspace
public/_redirects      old studio URLs to sections of /
```

`app/_pages/Home.js` is a self-contained client component that renders its own
nav, sections and footer with inline styles. The server `page.js` wrapper only
attaches SEO metadata.

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build (all routes static)
pnpm start    # serve the production build
```

## Notes

- Fonts are self-hosted via `next/font` — the `Boldonse` build warning ("skipping
  fallback font") is cosmetic; the font loads normally.

© 2026 withkiiro.com
