# DG Service — premium automotive service website

A frontend-only portfolio project for **DG Service**, a fictional premium automotive service and maintenance brand.

Stack: Next.js (App Router) · React 19 · TypeScript strict mode · Tailwind CSS v4 · Framer Motion · Lucide React.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Quality checks:

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # eslint (eslint-config-next, flat config)
npm run build      # production build
npm run check      # all three in sequence
```

Requires Node 20.9+.

## Routes

| Route | Contents |
| --- | --- |
| `/` | Announcement bar, header, cinematic hero, brand intro and service ticker, services index with live image preview, featured services, why-choose pillars, workshop and equipment, 5-step process, demo testimonials carousel, closing CTA, footer |
| `/services` | Catalog with animated category filters, service cards (image, description, benefits, duration), FAQ accordion |
| `/services/[slug]` | 10 statically generated detail pages: hero, overview, what's included, common reasons, benefits, related services, back link, next-service link |
| `/vehicles` | Editorial spreads for luxury sedans, SUVs, sports cars, performance and everyday vehicles, with sticky jump navigation |
| `/about` | Philosophy, commitment to quality, workshop environment, professional approach, equipment and technology, brand values, image credits |

The project also includes `sitemap.xml`, `robots.txt` and a custom 404 page.

## Structure

```
src/
  app/                 routes, layout, metadata, globals.css (design tokens)
  components/
    layout/            Header (+ mobile menu), Footer, Wordmark, AnnouncementBar, BackToTop, Providers
    home/              homepage sections
    services/          ServiceCatalog, FaqAccordion
    ui/                Photo, Reveal, ButtonLink, SectionIntro, PageHero, Icon
  content/             all copy and data: services, vehicles, site, images
  lib/                 small helpers
```

**All content lives in `src/content/`.** To add a service, add one object to `services.ts`. The catalog, index, footer, sitemap and detail route pick it up automatically.

## Design system

- **Colors:** Deep black `#0B0C0E`, graphite `#17191D`, metallic silver `#BFC4CB`, pure white `#F5F5F3`, electric orange `#FF5A1F`. These are defined as Tailwind theme tokens: `ink`, `graphite`, `silver`, `paper` and `ember`.
- **Type:** Space Grotesk for headings and Manrope for body text, both loaded through `next/font`. Fluid display sizes are `text-display-xl`, `text-display-lg` and `text-display-md`.
- **Wordmark:** A heavy, tightly set "DG" with a forward-raked ember bar and a wide-tracked SERVICE descriptor (`components/layout/Wordmark.tsx`).
- **Motion:** Reveal-on-scroll, hero parallax, a scroll-linked process track, a filter pill driven by `layoutId`, and a back-to-top control that fills with scroll progress. Motion respects `prefers-reduced-motion` through `MotionConfig reducedMotion="user"` plus a CSS fallback.

## Content honesty

- Testimonials are clearly labelled as **demo content** on the page and in code.
- The site contains no certifications, guarantees or real-world business claims. Durations are marked as indicative.
- Workshop hours, location and email are placeholders, and they are labelled as such.

## Images

All photography comes from Unsplash and is used under the [Unsplash License](https://unsplash.com/license). Images are served through `next/image` (AVIF/WebP, responsive `sizes`), and remote images are allowed for `images.unsplash.com` in `next.config.ts`. Photographers are credited on `/about#credits` and on each service detail page. To self-host the images, download them into `public/` and change the `src` values in `src/content/images.ts`.
