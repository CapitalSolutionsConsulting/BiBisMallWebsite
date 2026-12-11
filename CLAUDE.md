# Bibi's Mall website: notes for Claude Code

- Stack is fixed: Astro 7 + TypeScript strict + Tailwind v4 (`@tailwindcss/vite`), `@astrojs/cloudflare` on Workers. Forms: Astro Actions -> Resend -> Zoho inbox, Turnstile. Ask before adding dependencies. Add D1, R2 or Sanity only if a feature needs it, and ask first.
- Brand tokens live in `src/styles/global.css` `@theme`. Brand: olive #1F3B24, gold #C4A962 (lines only on light backgrounds), gold-text #7A5F22 for text, ivory #FBF9F1, stone #D9D0C1, walnut #5C3D27. Playfair Display (display) and Montserrat (text).
- The arch is the single signature element: it appears only as the home page's doorway intro (`ArchIntro.astro`), which opens onto the hero scene (`HeroScene.astro`). Hero art is `storefront-hero.jpg`, a copy of the rendering with tenant signage blanked. Every other photo uses `Photo.astro` (plain rectangle). Don't add more decoration, card shadows or scattered animations.
- Content is in `src/content/*.json` with Zod schemas in `src/content.config.ts`. Business facts in `src/lib/site.ts`.
- Do not publish tenant names seen in the concept renderings until the client confirms them.
- Env vars are declared with `astro:env` in `astro.config.mjs`. Never commit `.dev.vars` or `.env`.
- Before committing: `npm run check` and `npm run build`. Conventional commits.
- Targets: Lighthouse mobile 95+ in every category, WCAG 2.2 AA, minimal client JS.
