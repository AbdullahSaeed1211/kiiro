# Kiiro — withkiiro.com

Conversion-first web studio site. Next.js (App Router) port of the **Kiiro Design
System** (claude.ai/design project `caf8d688`), kept 1:1 with the original
neoclassical art direction.

## Stack

- **Next.js 16** (App Router — every route prerenders to static)
- **React 19**
- **next/font/google** — Anton, Boldonse, Inter Tight (self-hosted, no external requests)
- No other runtime dependencies. Styling is inline styles per the source design +
  a small shared CSS layer (`app/globals.css`, `app/tokens.css`).

## Routes

| Path | Page |
|---|---|
| `/` | Home / landing |
| `/services` | Services overview + 6 detail views |
| `/work` | Work index + in-page case studies |
| `/blog` | Journal + in-page articles |
| `/about` | Studio / about |
| `/pricing` | Pricing + comparison + FAQ accordion |
| `/contact` | Contact + live Cal.com embed |
| `/thank-you` | Form success |
| `*` (not found) | 404 |

## Project layout

```
app/
  layout.js            root layout, fonts, base metadata
  fonts.js             next/font/google definitions
  globals.css          neoclassical page CSS (union of every page's <style>) + accordion
  tokens.css           design tokens (colors, radius, motion, gold scrollbar/focus)
  page.js              per-route server wrapper (exports metadata)
  <route>/page.js      "
  _pages/*.js          the actual page components ("use client", inline-styled)
  _ds/Accordion.js     shared design-system component (used by /pricing)
  not-found.js         404 (scoped CSS in not-found.css)
  thank-you/page.js    thank-you (scoped CSS in thank-you.css)
public/imagery/        all imagery (neo-*, work-*, blog-*, project-*)
```

Each page in `app/_pages/` is a self-contained client component that renders its
own nav, sections, and footer with inline styles — mirroring the source templates
exactly. Server `page.js` wrappers exist only to attach per-page SEO metadata.

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build (all routes static)
pnpm start    # serve the production build
```

## Notes

- **Cal.com** on `/contact` loads live from cal.com; the component shows a
  "Book a call" fallback button if it can't load.
- To wire the contact / audit forms to your inbox, point their `onSubmit` at an
  endpoint (e.g. Formspree) and redirect to `/thank-you`.
- Fonts are self-hosted via `next/font` — the `Boldonse` build warning ("skipping
  fallback font") is cosmetic; the font loads normally.

© 2026 withkiiro.com
