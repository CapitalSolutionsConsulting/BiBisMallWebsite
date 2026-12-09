# BiBi's Mall website: Phase 1 plan

Status: draft, waiting for approval before any build work.

## What the site is for

Bibi's Mall (1644 Bank Street, Ottawa) is under construction, aiming for a soft opening in spring 2027.
The site has two jobs right now:

1. Tell neighbours what is coming and keep them interested until opening.
2. Win tenants: get leasing enquiries for the remaining small units.

After opening it shifts to a directory with hours, so the structure below is built for both stages.

## Brand direction (from the concept PDF)

The brand board in the PDF pins most of this down, so we follow it rather than invent a look.

- **Mark:** "Bibi's" in a high-contrast serif under a tall gold arch, "MALL" letterspaced in gold, tagline "Goodness. Blessings. Community." A "B" submark in the same arch for favicon and social.
- **Feel:** warm, neighbourly, quietly upscale. The renderings show cream limestone, walnut slat panels, deep green fascias, brass trim, green velvet chairs and lots of plants.
- **Keywords from the board:** Community, Quality, Warmth, Trust.
- **Signature element:** the arch. It becomes the one memorable device on the site: photos are cropped into arch windows, and the arch line frames the hero. The repeating arch pattern is used once or twice as a texture, not everywhere.

## Content carried over from the current site

- Headline message: under construction at 1644 Bank Street, soft opening spring 2027.
- Planned services: Bibi's Market (supermarket), Clinic (healthcare and wellness), Food & Dining, Barbershop.
- "We'll share business names and opening details here as they're confirmed."
- General contact form: name, email, enquiry type (opening info, leasing, general), message.
- Leasing form: name, email, business name, type of business (retail, food and beverage, personal services, professional services, other), approximate space in sq ft, plans and move-in timing.

Added from the PDF: pharmacy, laundry, physiotherapy and rehab, cafeteria with kids' play room, banquet centre, professional offices, renewed parking, Bank St and Heron Rd access.

Tenant names seen in the renderings (law firm, doctor's office) stay off the site until the client confirms them, matching the current site's approach.

## Sitemap

| Page | Purpose |
|---|---|
| Home | Arch-framed hero on the Bibi's Market rendering, opening date, what's coming, leasing teaser, contact |
| Shops & Services | One entry per category: Market, Health & Wellness (clinic, physio, pharmacy), Food & Dining (cafeteria, bakery, play room), Personal care (barbershop, salon), Everyday services (laundry, dry cleaning), Professional offices, Banquet centre |
| Lease a Space | Why lease here, site plan, table of small units S08 to S21 (100 to 250 sq ft) with status, leasing form |
| The Project | Story, site plan with access and parking, concept gallery, timeline to opening |
| Contact & Location | Map, address, access notes, general form. Hours added at opening |
| Privacy | Required for forms and GA4 |
| 404 | On-brand not-found page |

## Components

Header with mobile menu, footer, ArchFrame (image masked into the arch), ArchLine (SVG arch divider), Hero, ServiceCard, UnitTable, SitePlan, Gallery (lightbox island only if needed), Timeline, ContactForm, LeasingForm (with Turnstile), Map embed (click to load), SEO head (meta, OG, canonical, JSON-LD), Analytics (GA4 with consent).

## Design tokens

### Colour

| Token | Hex | Use |
|---|---|---|
| green-900 (Olive Green) | #1F3B24 | Brand green: headings, header, footer, buttons |
| gold-400 (Warm Gold) | #C4A962 | Arch lines, rules, accents on green. Not for text on ivory (fails contrast) |
| gold-700 | #7A5F22 | Gold text and links on ivory (passes AA) |
| ivory-50 (Soft Ivory) | #FBF9F1 | Page background |
| stone-200 (Warm Neutral) | #D9D0C1 | Borders, quiet panels |
| walnut-700 | #5C3D27 | Taken from the renderings' slat panels: secondary surfaces and image captions |
| ink | #1A1F1B | Body text (green-tinted, softer than black) |

### Type

- Display: Playfair Display (brand primary), weights 500 and 700, tight tracking on large sizes.
- Text and UI: Montserrat (brand secondary), 400, 500, 600.
- Both self-hosted with Fontsource, subset, `font-display: swap`.
- Scale (1.25 ratio, 18px base): 14, 16, 18, 22, 28, 35, 44, 56, 72 (hero only, clamped down on mobile).
- Body 18px / 1.65 line height, max 68 characters per line.

### Spacing and shape

- 4px base grid; section padding 96px desktop, 64px mobile.
- Buttons: solid green with ivory text, or outline gold-700. 2px radius on buttons and inputs. Arches are the only rounded shape, so they stay special.
- Cards: no drop shadows; ivory or stone panel with a hairline stone border.
- Focus ring: 3px gold-400 outline with 2px offset.
- Motion: one moment only, the hero arch line drawing in on load. Off with prefers-reduced-motion.

## Technical shape (unchanged from the brief)

Astro + TypeScript strict + Tailwind, Cloudflare Workers adapter, content collections with Zod, astro:assets images, Astro Actions to Resend with Turnstile, GA4 and Search Console via env vars, sitemap, robots.txt, ShoppingCenter JSON-LD.

## Open questions for the client

1. Confirm domain (bibismall.ca?) and the Zoho inbox for form delivery.
2. Logo as SVG (the PDF has raster versions only).
3. Which units are available, and may we publish sizes on the site?
4. May we name confirmed tenants yet?
5. Renderings are concept and partly AI-generated: OK to show with a "concept rendering" caption?
6. Phone number and social links, if any.
