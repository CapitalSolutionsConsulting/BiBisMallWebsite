// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Replace with the production domain once it is confirmed.
const SITE = process.env.SITE_URL ?? 'https://bibismall.ca';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  // The site doesn't use Astro.session. Without this the Cloudflare adapter adds a SESSION KV binding with no id,
  // which `wrangler versions upload` (PR preview builds) can't provision, so every preview build failed.
  session: false,
  // Inline CSS so the hero paints without waiting on a stylesheet request.
  build: { inlineStylesheets: 'always' },
  adapter: cloudflare({
    // Optimise images at build time so no Images binding is needed.
    imageService: 'compile',
  }),
  integrations: [sitemap({ filter: (page) => !page.includes('/lease-a-space/enquire') })],
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEASING_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM_EMAIL: envField.string({
        context: 'server',
        access: 'secret',
        default: "Bibi's Mall website <website@bibismall.ca>",
      }),
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_GA4_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_GSC_VERIFICATION: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
});
