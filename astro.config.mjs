// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portfolio.bgarderes.workers.dev',
  // GitHub Pages serves the site under /portfolio/. The Cloudflare build overrides this with --base /.
  base: '/portfolio/',
});
