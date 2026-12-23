# Catechism of the Catholic Church — Offline PWA

An offline-first, 100% client-side Progressive Web App (PWA) for reading, searching, and exploring the **Catechism of the Catholic Church (CCC)** in English—built with Svelte 5, SvelteKit, TypeScript, and Tailwind CSS.

## ✨ Features

- **Zero Server Storage & 100% Offline:** All 2,865 Catechism paragraphs, liturgical day mappings, search indexing, and bookmarks run entirely in the browser. Once installed or visited once, no internet connection is required.
- **Four-Pillar Color Coding:** Visually distinguishes the four major parts of the Catechism:
  - **Part I — What We Believe** _(The Profession of Faith)_: Royal Blue
  - **Part II — How We Worship** _(The Celebration of the Christian Mystery)_: Liturgical Crimson
  - **Part III — How We Live** _(Life in Christ)_: Liturgical Emerald
  - **Part IV — How We Pray** _(Christian Prayer)_: Sacred Gold / Amber
- **Fast Client-Side Search (`MiniSearch`):**
  - Look up exact paragraph numbers (`143`) or ranges (`100-105`, `1-5, 27`)
  - Search exact phrases (`"full of grace"`), keywords, or Scripture references (`John 3:16`)
  - Filter by any of the 4 Pillars
- **Table of Contents & Liturgical Calendar:** Browse hierarchically by Part → Section → Chapter, or read curated Catechism selections by Liturgical Season and Feast Day.
- **Reader-Friendly Controls:** Light and dark modes, adjustable font sizes, clickable cross-references (`cf.`), citation glossary modal, one-tap citation copying, and local bookmarks.
- **Installable PWA:** Installable on Android, iOS (_Add to Home Screen_), and desktop browsers with automatic background update notifications.

## 🛠️ Tech Stack

- **Framework:** SvelteKit (Svelte 5 Runes) + Static SPA Adapter
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Search Engine:** MiniSearch (in-browser full-text & prefix search)
- **Offline Caching:** Native SvelteKit Service Worker + Web App Manifest
- **Deployment:** GitHub Actions → GitHub Pages

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check the project
npm run check

# Build static production bundle & preview locally
npm run build
npm run preview
```

### Updating or Regenerating the Dataset

Static JSON datasets live in `static/data/`:

- `static/data/ccc.json` — Complete 2,865-paragraph Catechism dataset
- `static/data/liturgical.json` — Liturgical season & feast day paragraph mappings

To refresh `ccc.json` from source:

```bash
node scripts/fetch-full-ccc.mjs
```

## 📦 Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml` to automatically build and deploy the static SPA to GitHub Pages on every push to `main`:

1. Go to your repository **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main`—the workflow automatically configures `BASE_PATH` to match your repository name and publishes the site.

## 🙏 Text Attribution

The text of the _Catechism of the Catholic Church_ is presented for personal study, catechesis, and prayerful reference.
