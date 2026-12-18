# MUUSE Documentation

<p align="center">
  <img src="assets/img/logo.svg" width="76" height="76" alt="MUUSE logo">
</p>

<h3 align="center">The buyer-facing documentation and operator's manual for MUUSE — the studio platform built with Django.</h3>

<p align="center">
  <a href="https://muuse.dakidarts.com"><img src="https://img.shields.io/badge/live-muuse.dakidarts.com-00FFA2?style=for-the-badge&labelColor=030508" alt="Live documentation"></a>
  <a href="changelog.html"><img src="https://img.shields.io/badge/version-1.2.0-00FFA2?style=for-the-badge&labelColor=030508" alt="Version 1.2.0"></a>
  <img src="https://img.shields.io/badge/Django-5.2%20LTS-00FFA2?style=for-the-badge&labelColor=030508" alt="Django 5.2 LTS">
  <img src="https://img.shields.io/badge/tests-980%2B%20passing-00FFA2?style=for-the-badge&labelColor=030508" alt="980+ tests passing">
  <img src="https://img.shields.io/badge/deploy-static%20HTML-00FFA2?style=for-the-badge&labelColor=030508" alt="Static HTML">
  <img src="https://img.shields.io/badge/license-commercial-E2E8F0?style=for-the-badge&labelColor=030508" alt="Commercial license">
</p>

<p align="center">
  <a href="https://demo-muuse.dakidarts.com"><b>Live demo ↗</b></a> &nbsp;·&nbsp;
  <a href="https://muuse.dakidarts.com"><b>Documentation ↗</b></a> &nbsp;·&nbsp;
  <a href="https://dakidarts.com/shop/muuse"><b>Buy on Dakidarts ↗</b></a>
</p>

---

![MUUSE Space dashboard](assets/img/space.jpeg)

## What this repository is

This repository is the **published HTML documentation site** for MUUSE. It is a dependency-free static site: hand-written HTML, one stylesheet and one small JavaScript file. There is no build step, no framework and no npm install — clone it, open `index.html`, ship it.

The product source (Django backend, Space dashboard, Content Studio, Email Studio, Banner Studio) lives in the private `muuse-webapp` repository. This repo only contains the manual, feature catalogue, changelog, screenshots and brand assets that buyers read.

## Pages

| Page | Purpose |
| --- | --- |
| [`index.html`](index.html) | Overview, release 1.2 highlights, platform telemetry, system index, screenshot gallery, quick start and editions. |
| [`features.html`](features.html) | Full feature catalogue with live screenshots for the public site, Content Studio, Email Studio, Banner Studio, Space, account centre and operations engines. |
| [`docs.html`](docs.html) | The operator's manual — 23 sections from requirements and installation through every Space surface, SEO, media/CDN, commerce, email, banners, search, analytics, account centre, licensing, deployment, troubleshooting, FAQ and scheduled jobs. |
| [`changelog.html`](changelog.html) | Release notes for 1.2.0, 1.1.0 and the 1.0.0 baseline. |
| [`404.html`](404.html) | Branded not-found page. |

## Screenshots

Captured from the running application (not mockups), then resized to 1600 px wide JPEG for the site. Every image is a real screen, refreshed whenever a surface changes.

| | |
| --- | --- |
| ![Content Studio SEO panel](assets/img/studio-seo.jpeg) **Content Studio — SEO rail** | ![Email Studio templates](assets/img/email-gallery.jpeg) **Email Studio — template gallery** |
| ![Banner Studio gallery](assets/img/banners-gallery.jpeg) **Banner Studio — responsive previews** | ![Media drawer](assets/img/media-drawer.jpeg) **Media library — right-side telemetry drawer** |
| ![Account centre](assets/img/account.jpeg) **Customer account centre** | ![Storage and CDN settings](assets/img/settings-storage.jpeg) **Settings — Storage & CDN** |

## Local preview

```bash
# from the repository root
python3 -m http.server 8800
# open http://127.0.0.1:8800/
```

Open `index.html` directly from disk works too; the only network requests are Google Fonts and the optional demo links.

## Repository layout

```text
.
├── index.html              # overview + release 1.2 highlights
├── features.html           # feature catalogue + screenshot galleries
├── docs.html               # operator's manual (23 sections, sticky TOC)
├── changelog.html          # release notes
├── 404.html                # branded not-found page
├── robots.txt              # allow all + sitemap URL
├── sitemap.xml             # four public pages with lastmod
├── assets/
│   ├── css/docs.css        # dark HUD design system (tokens, responsive, print)
│   ├── js/docs.js          # menu, lightbox, copy buttons, reveal, TOC highlight
│   └── img/                # logo, favicon, live screenshots (JPEG, 1600×1000)
└── README.md
```

## Editing the docs

- **Content:** pages are plain HTML. Head, HUD header, footer and lightbox share the same markup across all pages; when changing navigation or footer links, update all five HTML files.
- **Design tokens:** colours, type scale, spacing and HUD height live at the top of `assets/css/docs.css`. Keep the carbon/amber-green (`#00FFA2`) instrument-panel system: square corners, fine rules, no dots and no pulsing elements.
- **Accessibility:** every page includes a skip link, `:focus-visible` outlines, `aria-current` on the active nav item, a focus-trapped lightbox that returns focus, a keyboard-dismissible mobile menu, visible content without JavaScript and reduced-motion support. Keep it that way when editing.
- **SEO:** each page carries a canonical URL, description, Open Graph/Twitter tags, favicon, JSON-LD (`Organization`, `WebSite`, `WebPage`/`SoftwareApplication`) and appears in `sitemap.xml`. Bump `lastmod` when a page changes.
- **Lists:** content lists use rule markers (`//`) rather than dot bullets; FAQ answers use native `<details>` accordions.

## Refreshing screenshots

Screenshots are live captures of the MUUSE app. To refresh them:

1. Run the app locally (`python manage.py migrate && python manage.py seed_muuse && python manage.py runserver 127.0.0.1:8801`) and sign in to `/space/`.
2. Capture each surface at 2000 × 1250 (16:10) using the in-app browser screenshot tool or any headless browser: `/ `, `/projects/`, a project detail, `/space/`, `/studio/pages/<id>/` (Sections and SEO panels, plus the section library modal), `/space/media/` (closed and with the drawer open), `/space/email/` and a template editor, `/space/banners/` and a banner editor, `/account/`, `/space/notifications/`, `/space/settings/` (General and Storage & CDN), `/space/analytics/?days=30`, `/space/refunds/`, `/space/refunds/requests/`, `/space/search-insights/?days=30` and `/space/license/`.
3. Convert the PNG captures to JPEG at 1600 px wide, quality ~80, into `assets/img/<name>.jpeg`:

```bash
sips -Z 1800 -s format jpeg -s formatOptions 80 capture.png --out assets/img/space.jpeg
```

4. Keep the existing filenames when replacing a screenshot and update `alt` text/captions if the UI changed. Prefer a clean database with the cookie notice dismissed and demo popups paused so public captures stay uncluttered.

## Versioning & release flow

- The documentation version tracks `MUUSE_VERSION` in the app (currently **1.2.0**).
- Every release updates `changelog.html` (newest first, current entry marked `Current`), the version chip in the HUD/footer on all pages and `sitemap.xml`.
- Feature changes get a screenshot plus a short entry in `features.html`; operational changes land in the relevant section of `docs.html`.

## Deployment

The site is static and deployed behind Nginx at **https://muuse.dakidarts.com** (document root `/home/dakid/djapps/muse-docs`). Publish by copying the repository files (or pulling the repo there) — no build step or restart required. Ensure the server serves `404.html` for missing paths.

## License & support

Documentation © Dakidarts®. MUUSE is a commercial product; see `LICENSE.md` in the buyer archive for license terms.

Questions or corrections: [support@muuse.dev](mailto:support@muuse.dev) · [dakidarts.com](https://dakidarts.com)
