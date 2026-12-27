# AungWorld.github.io

Personal portfolio site for **AungWorld**, live at **[aungworld.github.io](https://aungworld.github.io/)**.

It is a fast, dependency-free static site (plain HTML, CSS and JavaScript) hosted on GitHub Pages. The featured project is **[EvenVolume](https://github.com/AungWorld/EvenVolume)** — a steady-volume app for Android TV and Google TV.

## Highlights

- Responsive dark design matching EvenVolume's navy/cyan palette, with a CSS TV mockup in the hero.
- Featured project card with a custom 1280×720 thumbnail, download buttons and project facts.
- Screenshot gallery with an accessible lightbox (keyboard arrows, Escape, focus return, swipe on touch).
- Signal-chain and preset breakdown ("Under the hood") for EvenVolume.
- Custom social share image (`assets/img/og-image.png`), favicon set, web manifest, sitemap, robots and a 404 page.
- No external fonts, scripts, trackers or build step.

## Structure

```
.
├── index.html                  # single-page portfolio
├── 404.html                    # standalone not-found page
├── assets/
│   ├── css/styles.css          # all styling and responsive rules
│   ├── js/main.js              # nav, reveal animations, lightbox, active links
│   └── img/
│       ├── screen-global.png   # EvenVolume screenshot — global output (real TV)
│       ├── screen-perapp.png   # EvenVolume screenshot — per-app fallback
│       ├── screen-paused.png   # EvenVolume screenshot — paused
│       ├── thumb-evenvolume.jpg# 1280×720 project thumbnail (+ 640px variant)
│       ├── og-image.png        # 1200×630 social card
│       ├── favicon.svg, favicon-32.png, favicon-192.png, apple-touch-icon.png
│       ├── logo-512.png, avatar.jpg, evenvolume-icon.png, evenvolume-banner.png
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── LICENSE
└── .nojekyll
```

## Preview locally

```bash
cd AungWorld.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Editing

- **Text and links** live in `index.html`.
- **Colours, spacing and layout** live in `:root` variables at the top of `assets/css/styles.css`.
- **Profile details** — name, bio, location, email or more social links can be added to the hero (`#hero-title` / `.lede`) and the About section (`#about`). The site currently uses the GitHub username **AungWorld**, which is also what the profile provides.
- **Adding another app** — duplicate the `<article class="feature-card">` block in the Work section and add a matching screenshot card in `#screenshots`.

## Deployment

This repository is a GitHub user site: every push to `main` is published automatically by GitHub Pages at <https://aungworld.github.io/>.

```bash
git add -A
git commit -m "Update portfolio"
git push
```

## Credits

- EvenVolume screenshots, icon and TV banner from [AungWorld/EvenVolume](https://github.com/AungWorld/EvenVolume) (MIT).
- The first gallery screenshot was captured on a Philips 65PUT7129/98 running Android 14.
- Built with plain HTML, CSS and JavaScript.
