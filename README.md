# MARRA Community Hub — Website

Public source for the **MARRA Community Hub** website, a community centre growing
in Caulfield South, Victoria.

Live site: **[marrahub.com.au](https://marrahub.com.au)**

This is the open-source frontend, shared so others can see how it's built and
reuse it for their own community projects. Contributions welcome — see
[CONTRIBUTING.md](./CONTRIBUTING.md).

> **Note:** this is the public, static version of the site. The contact page
> links to email rather than embedding a form, so there are no third-party form
> or anti-spam integrations to configure — clone it and it just runs.

## Overview

A React + Vite single-page site focused on:

- community programs and future initiatives
- impact and governance information
- contact details
- SEO-friendly public pages and metadata

## Stack

- React 18 + React Router 7 (routes are lazy-loaded / code-split)
- Vite 6 + TypeScript
- Tailwind CSS 4
- Motion (animations) · Lucide (icons)

## Development

Prerequisites: **Node.js 18+** and npm.

```bash
npm install
npm run dev        # dev server with hot reload
```

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server                             |
| `npm run build`   | Production build to `dist/` + generate SEO metadata   |
| `npm run preview` | Serve the production build locally to sanity-check it |

## Deployment

Builds to a static `dist/` folder that can be hosted anywhere (Cloudflare Pages,
Netlify, GitHub Pages, any static host).

- Build command: `npm run build`
- Output directory: `dist`
- Production URL is set in [.env.production](./.env.production) (used for SEO
  metadata and sitemap generation)

Security and cache headers for static hosts that support a `_headers` file are
defined in [`public/_headers`](./public/_headers) (CSP, HSTS, clickjacking
protection, plus long-lived caching for hashed assets).

## Project structure

```text
public/
  _headers           # security headers + caching (for hosts that support it)
  media/             # images, favicons
  404.html           # SPA deep-link fallback
  robots.txt
src/
  main.tsx           # app entry
  app/
    App.tsx          # RouterProvider
    routes.ts        # routes (pages lazy-loaded)
    Layout.tsx       # shared header + footer
    pages/           # Home, About, Programs, Impact, Governance, Contact, NotFound
    components/      # Button, Header, Footer, cards, SEO helper…
    seo/             # SEO config
  styles/            # Tailwind entry + theme + fonts
scripts/
  seo-build.mjs      # post-build: injects JSON-LD / meta tags
```

## Security notes

- No secrets are stored in this repository.
- Anything prefixed `VITE_` is **baked into the public client bundle** — never
  put a secret in a `VITE_` variable.
- The Content-Security-Policy in `public/_headers` allows the inline
  SPA-redirect script by an exact `sha256` hash. If you edit that script in
  `index.html`, recompute the hash (see [CONTRIBUTING.md](./CONTRIBUTING.md)) or
  deep links will silently break under CSP.

## License

[MIT](./LICENSE) © Marra Community Hub Incorporated
