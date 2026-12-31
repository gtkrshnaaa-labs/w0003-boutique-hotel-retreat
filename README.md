# Casa Lumen Boutique Retreat

[![Casa Lumen Boutique Retreat (W0003) - UI & Code Review](https://img.youtube.com/vi/AiQn1nSIgbE/maxresdefault.jpg)](https://youtu.be/AiQn1nSIgbE)

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock boutique hotel microsite with rooms, neighborhood guide, journal, and visit inquiry.

The full product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` without a build step and ships with an unprivileged nginx container plus Playwright coverage.

## Features

- **Catalog search and filters**: search across rooms, notes, and facts, filter by outlook, and reset empty states cleanly.
- **Eight detail pages**: facts, three editorial sections, favorite toggle, and related rooms.
- **Stay inquiry drawer**: increment, decrement, clear, and submit with `localStorage` persistence.
- **Favorites**: save items locally across reloads.
- **Shared static shell**: header, footer, preview modal, and drawer rendered from one deferred script order.
- **Journal**: a journal index and four readable articles with pull quotes and related items.
- **3D item renders**: eight 720px 8-bit PNG renders per site, authored in Three.js and screenshotted through headless Chromium.
- **Accessibility**: skip link, visible focus rings, focus trap, Escape handling, focus restoration, live regions, and automated axe checks.
- **Creator attribution**: every footer credits gtkrshnaaa, and every page exposes author, creator, and publisher metadata.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with hero, featured items, story band, and visit call to action |
| `pages/rooms.html` | Stay catalog with search, filters, and inquiry |
| `pages/rooms/<slug>.html` | Eight room detail pages with facts, notes, and related items |
| `pages/journal.html` | Journal index with four full notes |
| `pages/journal/<slug>.html` | Full journal articles with pull quotes and related items |
| `pages/neighborhood.html` | Neighborhood |
| `pages/visit.html` | Visit |

## Local Preview

Open `index.html` directly in a browser. No build or install step is required.

To serve over HTTP instead:

```bash
python3 -m http.server 4312 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4312`.

## Container Deployment

`scripts/sh/deploy.sh` samples host CPU and `MemAvailable`, computes 50% of free capacity, and injects those values into container limits.

```bash
./scripts/sh/deploy.sh
```

The site is published on `http://127.0.0.1:4312` by default. Override the port with `HOST_PORT=4412 ./scripts/sh/deploy.sh`.

Other lifecycle commands:

```bash
./scripts/sh/redeploy.sh   # fast-forward the current branch, then redeploy
./scripts/sh/teardown.sh   # remove the container and network
```

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## 3D Item Renders

The item images are authored in code with Three.js and snapshotted through headless Chromium, then quantized to a 256-color palette at 720px.

```bash
npm run render:items
```

The renderer lives at `scripts/tools/render-items.js` with the scene builders in `scripts/tools/renderer.js`. Runtime delivery stays dependency-free: the container only serves the generated PNGs.

## Architecture

```text
w0003-boutique-hotel-retreat/
├── index.html
├── pages/                   catalog, detail, journal, and info routes
├── assets/images/items/     8 Three.js rendered PNGs
├── src/
│   ├── data/                site, items, blog data
│   ├── state/store.js
│   ├── lib/focus-trap.js
│   ├── components/          cards, header, footer, modal, drawer
│   ├── pages/               home, catalog, detail, journal, info
│   ├── styles/              tokens, base, layout, catalog, detail, overlay, info
│   └── main.js
├── scripts/
│   ├── sh/                  deploy, redeploy, teardown, host-budget
│   └── tools/               item renderer, optimize-items
├── docker/                  Dockerfile, docker-compose.yml, nginx.conf
├── tests/                   Playwright config and spec
├── docs/prd.md
├── tasks/
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

## Design Direction

Quiet luxury arched editorial: centered wordmark, full centered hero with arch image, pill navigation, two-column arched room cards, dark olive visit block, and folio-style drawer. Bespoke stylesheet: `src/styles/site.css`.

