# BuildNest — Infra & Suppliers Pvt. Ltd.

Corporate website for **BuildNest — Infra & Suppliers Private Limited**, a Champaran (Bihar) based company delivering government and private contracts across four core sectors: **energy**, **construction**, **supply chain**, and **renovation**.

**Live site:** [buildnestinfraandsupplierspvtltd.com](https://buildnestinfraandsupplierspvtltd.com)

## Tech Stack

- [Astro](https://astro.build) — static site generator (zero client-side JS framework)
- [Tailwind CSS v4](https://tailwindcss.com) — styling, via `@tailwindcss/vite`
- [Cloudflare Workers](https://workers.cloudflare.com) — hosting (static assets)

## Features

- Fully static — no backend, database, or login; fast and cheap to host
- Auto-rotating hero and project photo slideshows with a blur-fill technique that shows full photos regardless of aspect ratio
- Project and founder pages generated from single-source data files (`src/data/`)
- Native `<dialog>`-based fullscreen photo lightbox with touch-swipe support
- Opt-in dark mode via semantic color tokens
- Mobile-first responsive layout with hamburger navigation
- Site-wide floating WhatsApp contact button
- SEO plumbing: sitemap, robots.txt, canonical URLs, custom 404/500 pages

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```sh
# install dependencies
npm install

# start the dev server at http://localhost:4321
npx astro dev

# production build (outputs to dist/)
npm run build

# preview the production build locally
npm run preview
```

## Project Structure

```text
/
├── public/              # static assets served as-is (favicons, robots.txt, stock images)
├── src/
│   ├── assets/          # images processed by Astro's optimization pipeline
│   │   ├── founders/    #   founder photos (matched to slugs in src/data/founders.js)
│   │   ├── hero/        #   homepage hero slideshow photos (auto-discovered)
│   │   └── projects/    #   per-project photo folders (auto-discovered by slug)
│   ├── components/      # reusable Astro components (Nav, Footer, slideshows, lightbox…)
│   ├── data/            # single-source content data (founders.js, projects.js)
│   ├── layouts/         # shared page shell (Layout.astro)
│   ├── lib/             # small helpers (project photo discovery)
│   ├── pages/           # file-based routes, including dynamic [slug] routes
│   └── styles/          # global.css with the Tailwind theme tokens
└── wrangler.jsonc       # Cloudflare Workers deploy config
```

### Content updates

Founder and project content live in `src/data/founders.js` and `src/data/projects.js` — the homepage cards and detail pages both read from these files. Photos are auto-discovered from `src/assets/` folders by filename/slug, so adding a photo is just adding a file (no code change).

## Deployment

The site deploys to Cloudflare Workers as static assets:

```sh
npm run build
npx wrangler deploy
```

Requires a Cloudflare account with the custom domains configured (see `wrangler.jsonc`).

## License

Copyright © BuildNest — Infra & Suppliers Private Limited. All rights reserved.

The source code is published for reference. Company branding, logos, photographs, and content are the property of BuildNest — Infra & Suppliers Private Limited and may not be reused without permission.
