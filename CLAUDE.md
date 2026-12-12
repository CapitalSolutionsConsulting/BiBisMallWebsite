# Bibi's Mall website: notes for Claude Code

- Stack is fixed: Astro 7 + TypeScript strict + Tailwind v4 (`@tailwindcss/vite`), `@astrojs/cloudflare` on Workers. Forms: Astro Actions -> Resend -> Zoho inbox, Turnstile. Ask before adding dependencies. Add D1, R2 or Sanity only if a feature needs it, and ask first.
- Brand tokens live in `src/styles/global.css` `@theme`. Brand: olive #1F3B24, gold #C4A962 (lines only on light backgrounds), gold-text #7A5F22 for text, ivory #FBF9F1, stone #D9D0C1, walnut #5C3D27. Playfair Display (display) and Montserrat (text).
- The arch is the single signature element: it appears only as the home page's doorway intro (`ArchIntro.astro`), which opens onto the living hero scene (`HeroScene.astro`). Hero art is `storefront-hero.jpg`, a copy of the rendering with tenant signage blanked. Every other photo is a plain rectangle (`Photo.astro` or `Picture`).
- Design language (Dec 2026 redesign, inspired by Willis Tower Catalog and Sensei): floating capsule header, big Playfair display type (`.display`, `.display-xl/lg/md`), gold `.eyebrow` labels (only on the home leasing section and footer, not above every heading) and `.hairline` rules, pill buttons with a sliding arrow. Home sections: word-and-photo mosaic (`WordMosaic.astro`), timed feature carousel (`FeatureCarousel.astro`), pinned scroll scene (`ScatterScene.astro`), sticky leasing stepper (`LeasingSteps.astro`). No card shadows.
- Motion: tokens `--ease-out`, `--ease-in-out`, `--ease-door` in `global.css`. Prefer CSS (scroll-driven `animation-timeline` as progressive enhancement); every animation needs a reduced-motion fallback. Use `.reveal` sparingly.
- Images in `src/assets/renderings` are 2x Real-ESRGAN upscales of the concept PDF art; mosaic tiles in `src/assets/tiles` are crops of them. Crop out unconfirmed tenant signage (e.g. the law-firm sign in the PDF frontage views).
- Content is in `src/content/*.json` with Zod schemas in `src/content.config.ts`. Business facts in `src/lib/site.ts`.
- Do not publish tenant names seen in the concept renderings until the client confirms them.
- Env vars are declared with `astro:env` in `astro.config.mjs`. Never commit `.dev.vars` or `.env`.
- Before committing: `npm run check` and `npm run build`. Conventional commits.
- Targets: Lighthouse mobile 95+ in every category, WCAG 2.2 AA, minimal client JS.
