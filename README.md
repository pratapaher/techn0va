# TECHN0VA — techn0va.store

Static website: plain HTML, CSS and ES-module JavaScript. There is **no build step**. The repository root is the production output, so it deploys to Hostinger exactly as before.

## What's here

| Path | Purpose |
| --- | --- |
| `index.html` | Page markup: hero, Studio, Work, Contact, footer |
| `styles.css` | All styling, fluid scale from 360px to 3840px, dark/light themes |
| `script.js` | Theme toggle (saved in `localStorage`), navigation, scroll reveal, real-time WebGL liquid-glass sculpture |
| `assets/vendor/three-0.170.0.module.min.js` | Three.js r170, self-hosted (MIT, see `three.LICENSE.txt`) |
| `assets/fonts/archivo-variable.woff2` | Archivo variable font, self-hosted (OFL, see `OFL-Archivo.txt`) |
| `assets/img/technova-fallback.*` | Fallback artwork for browsers without WebGL, made from the reference |
| `assets/img/og-image.jpg` | Social share image |
| `technova-hero.png` | Original reference artwork (source file, not loaded by the page) |
| `.htaccess` | HTTPS redirect, MIME types, compression and caching for Hostinger |

No CDN, backend or paid service is used.

## Deploying to Hostinger

**Git deployment (hPanel → Websites → Manage → Advanced → Git):** point it at this repository and branch, with `public_html` as the install path. Commit and push; Hostinger pulls the files as they are. Hidden files must be included so `.htaccess` is deployed.

**Manual upload:** upload everything in this folder (including `.htaccess` and `assets/`) directly into `public_html`.

## Editing

- **Social icons:** fill in URLs in `SOCIAL_LINKS` at the top of `script.js`. Icons only appear for entries with an `https://` URL.
- **Contact email:** `hello@techn0va.store` appears in `index.html` (Contact section). Change it there if your mailbox differs.

## Local preview

ES modules don't load from `file://`. Serve the folder, for example `npx serve .` or `python -m http.server`, then open the printed URL.
