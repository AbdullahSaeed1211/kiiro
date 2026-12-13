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
| `*` (not found) | 404 |

The old studio routes (`/services`, `/work`, `/blog`, `/about`, `/pricing`,
`/contact`, `/thank-you`) redirect to sections of `/` through `public/_redirects`.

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
