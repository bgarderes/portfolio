# Portfolio

My personal site: engineering projects, background and contact links.

**Live site: [portfolio.bgarderes.workers.dev](https://portfolio.bgarderes.workers.dev)**

Built with [Astro](https://astro.build) as a static site and hosted on Cloudflare. Every push to `main` deploys it there and also updates a copy on GitHub Pages.

## Run it locally

Requires Node.js 22.12 or newer.

```powershell
npm ci
npm run dev
```

`npm run build` writes the production site to `dist/`, and `npm run preview` serves that build.

## Deploy to Cloudflare

Cloudflare Workers Builds deploys every push to `main`, using `npm run build:cloudflare` to build and `npx wrangler deploy` to publish.

To deploy by hand instead, sign in once with `npx wrangler login`, then:

```powershell
npm run deploy
```

This builds the site for the root of its own domain and uploads it as a static Cloudflare Worker (see `wrangler.jsonc`).

## Structure

| Path | What it is |
|---|---|
| `src/pages/` | Home, Projects, About and 404 pages |
| `src/data/projects.ts` | Project list used by the Projects page |
| `src/pages/engine.html` | Interactive 3D engine, also shown on the home page |
| `src/components/ProjectCard.astro` | Entry used for each project |
| `src/layouts/Layout.astro` | Shared navigation, footer and page metadata |
| `.github/workflows/deploy.yml` | Build and deploy to GitHub Pages |
