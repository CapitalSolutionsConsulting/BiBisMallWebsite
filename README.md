# Bibi's Mall website

Marketing site for Bibi's Mall, 1644 Bank Street, Ottawa. Built with Astro, TypeScript (strict) and Tailwind CSS, deployed to Cloudflare Workers.

## Pages

| Route | Rendering | Notes |
|---|---|---|
| `/` | static | Hero, what's coming, leasing teaser, getting here |
| `/shops-services/` | static | From `src/content/services.json` |
| `/lease-a-space/` | on demand | Unit tables from `src/content/units.json`, leasing form |
| `/the-project/` | static | Timeline and gallery from `src/content/*.json` |
| `/contact/` | on demand | General form and map |
| `/privacy/`, `/404` | static | |
| `/robots.txt`, `/sitemap-index.xml` | generated | |

The two form pages render on demand so the forms work without JavaScript (Astro Actions with a plain HTML POST).

## Local development

```sh
npm install
cp .env.example .dev.vars   # fill in what you have; forms log an error until Resend is set
npm run dev                 # http://localhost:4321
npm run check               # astro check (types)
npm run build
npm run preview             # build, then run the Worker locally with wrangler
```

Turnstile test keys that always pass are listed in `.env.example`.

## Editing content

- Business facts (address, opening, phone, social): `src/lib/site.ts`
- Services, units, timeline, gallery: `src/content/*.json`, validated by `src/content.config.ts`
- Images: `src/assets/renderings/` (optimised to AVIF and WebP at build time)
- Brand tokens: `src/styles/global.css` (`@theme` block)

## Forms

`src/actions/index.ts` validates input with Zod, checks Cloudflare Turnstile and a honeypot, then emails the submission through Resend to the Zoho inbox (`CONTACT_TO_EMAIL`, or `LEASING_TO_EMAIL` for leasing). The visitor's address is set as Reply-To.

Before launch:
1. Verify the sending domain in Resend and add its DNS records in Cloudflare.
2. Create a Turnstile widget for the production domain.
3. Set the secrets below.

## Deploy (Cloudflare Workers)

```sh
npx wrangler login
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_TO_EMAIL
npx wrangler secret put LEASING_TO_EMAIL
npx wrangler secret put TURNSTILE_SECRET_KEY
SITE_URL=https://bibismall.ca PUBLIC_TURNSTILE_SITE_KEY=... PUBLIC_GA4_ID=G-... npm run deploy
```

Forms refuse every submission in a production build until `TURNSTILE_SECRET_KEY` is set (only `astro dev` skips the check), so set it, with `PUBLIC_TURNSTILE_SITE_KEY`, before deploying. For a preview Worker, Cloudflare's test keys (site key `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA`) always pass.

`PUBLIC_*` values are inlined at build time, so set them where the build runs (locally or in Workers Builds settings). The Cloudflare adapter also declares a `SESSION` KV binding; Wrangler provisions it on first deploy. Then add the custom domain under the Worker's Settings > Domains & Routes.

Pushes to `main` deploy automatically through Cloudflare Workers Builds, which is connected to this GitHub repo. The `name` in `wrangler.jsonc` must stay `bibismallwebsite` to match the Worker in the Cloudflare dashboard, or the build stops with a name mismatch.

## SEO and analytics

- Per-page title, description, canonical and Open Graph tags (`src/components/Seo.astro`)
- `ShoppingCenter` and breadcrumb JSON-LD (`src/lib/schema.ts`)
- Sitemap via `@astrojs/sitemap`; `robots.txt` points to it
- GA4 loads only when `PUBLIC_GA4_ID` is set, with Consent Mode v2 defaulting to denied until the visitor allows analytics
- Search Console: set `PUBLIC_GSC_VERIFICATION` or verify through Cloudflare DNS

## Still needed from the client

See `docs/PLAN.md`, "Open questions": domain, Zoho inbox, logo SVG, unit availability, tenant names, postal code and phone.
