# Hady Hesham — Portfolio

AI & Remote Sensing Developer · Aerospace Engineering student · Graduating Summer 2026.

Live site: **https://hadymekawi.github.io**

## Stack

Plain HTML, CSS, and vanilla JavaScript — no build step, no framework. Just open `index.html` to preview locally.

## Structure

```
.
├── index.html      # markup of all sections
├── styles.css      # dark/blue space theme
├── script.js       # starfield + scroll interactions
└── .nojekyll       # tells GitHub Pages to serve files as-is
```

## Sections

- **Hero** — animated satellite orbiting an Earth SVG, twinkling starfield
- **About** — short bio + quick stats
- **Projects** — 5 selected works (AI pipelines, robotics, control systems, remote sensing)
- **Skills** — primary tools
- **Contact** — email + GitHub

## Local preview

```bash
# python (any 3.x)
python -m http.server 8000

# or node
npx serve .
```

Then open http://localhost:8000.

## Deployment

Deployed via GitHub Pages from the `main` branch root. The repo name matches the username (`HadyMekawi.github.io`), so the site is served at the root URL.
