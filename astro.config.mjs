import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. Used for Google, link previews and the sitemap.
const site = process.env.SITE_URL || 'https://ahmadieffects.com';

export default defineConfig({
  site,
  i18n: { defaultLocale: 'en', locales: ['en', 'fr', 'ar'] },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', ar: 'ar' } } })],
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
