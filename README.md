# Portfolio

My personal site: engineering projects, background and contact links.

**Live site: [bgarderes.github.io/portfolio](https://bgarderes.github.io/portfolio/)**

Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run it locally

Requires Node.js 22.12 or newer.

```powershell
npm ci
npm run dev
```

`npm run build` writes the production site to `dist/`, and `npm run preview` serves that build.

## Structure

| Path | What it is |
|---|---|
| `src/pages/` | Home, Projects and About pages |
| `src/data/projects.ts` | Project list used by the Home and Projects pages |
| `src/components/ProjectCard.astro` | Card used for each project |
| `src/layouts/Layout.astro` | Shared navigation, footer and theme |
| `.github/workflows/deploy.yml` | Build and deploy to GitHub Pages |
