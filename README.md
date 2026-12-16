# Casa Lumen Boutique Retreat

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock boutique hotel microsite with rooms, neighborhood guide, journal, and visit inquiry.

This repository is currently a scaffold template. The full product requirements live in [docs/prd.md](docs/prd.md).

## Design Direction

Warm minimal soft sage: canvas `#fbfaf6`, accent `#6f7f63`, primary button `#252724`. Typography pairs `'Fraunces', Georgia, 'Times New Roman', serif` for display headings with `'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` for interface copy.

## Routes

| `index.html` | Home |
| `pages/rooms.html` | Rooms |
| `pages/neighborhood.html` | Neighborhood |
| `pages/journal.html` | Journal |
| `pages/visit.html` | Visit |

## Local Preview

Open `index.html` directly in a browser. No build step or install is required.

To serve over HTTP instead:

```bash
python3 -m http.server 4312 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4312`.

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

The site is published on `http://127.0.0.1:4312` by default. Override the port with `HOST_PORT=4412 ./scripts/sh/deploy.sh`.

Other lifecycle commands:

```bash
./scripts/sh/redeploy.sh   # fast-forward the current branch, then redeploy
./scripts/sh/teardown.sh   # remove the container and network
```

## Architecture

```text
w0003-boutique-hotel-retreat/
├── index.html
├── pages/                   route placeholders
├── assets/favicon.svg
├── src/
│   ├── data/site.data.js
│   ├── components/header.js, footer.js
│   ├── styles/tokens.css, base.css, components.css
│   └── main.js
├── scripts/sh/              deploy, redeploy, teardown, host-budget
├── docker/                  Dockerfile, docker-compose.yml, nginx.conf
├── docs/prd.md
├── tasks/
├── package.json
├── LICENSE
└── README.md
```

## Status

Scaffold template only: shared shell, theme tokens, placeholder routes, and deployment orchestration are present. Catalog data, page content, interactions, and automated tests will be added incrementally.
