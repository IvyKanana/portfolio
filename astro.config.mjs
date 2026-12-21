// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The production URL. Set SITE_URL in Netlify (Site settings → Environment variables)
// once the domain is confirmed. The fallback is only used for local builds.
const site = process.env.SITE_URL || 'https://ivykanana.netlify.app';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/thanks') })],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
