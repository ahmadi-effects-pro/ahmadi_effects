import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. Used for Google, link previews and the sitemap.
// Set SITE_URL once you own a domain. On Vercel the project's address is picked up by itself.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:4321');

export default defineConfig({
  site,
  i18n: { defaultLocale: 'en', locales: ['en', 'fr', 'ar'] },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', ar: 'ar' } } })],
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
