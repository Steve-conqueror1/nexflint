# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: development server on http://localhost:3000
- `npm run build`: production build; also runs the TypeScript check
- `npm run lint`: ESLint (Next core-web-vitals and TypeScript rules)
- `npm run start`: serve the production build

No test framework is set up.

## Current state

This is the website for Nexflint Logistics, a logistics company in Kenya. It has four static pages (Home, About, Services, Contact & Quote), built from a Claude Design canvas: https://claude.ai/code/artifact/32a506fd-de49-4bae-b0b1-d76c997886e0

`info.md` is the source for company copy (services, leadership, values, contact details). Bracketed values such as `[Company Phone Number]` are placeholders: don't publish them or invent replacements. The services list is marked as subject to the company's actual operations, so avoid presenting it as confirmed.

`brand.md` defines the brand colours and typography. Follow it for all design work.

## Architecture

- App Router, with `app/` at the repo root (no `src/`). The `@/*` import alias maps to the repo root.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, which change how caching, dynamic data and navigation behave. Check the bundled docs before adding data fetching or routes.
- Tailwind v4 runs through a Turbopack loader rule in `next.config.ts`, not PostCSS. There is no `tailwind.config` or PostCSS config; theme tokens go in `@theme` in `app/globals.css`.

## Site structure

- `lib/site.ts` holds the contact details, social links and navigation. A `null` value renders as a bracketed placeholder and its links are disabled (`ContactLink` in `components/ui.tsx`); filling in the value activates it everywhere.
- `lib/services.ts` feeds both the Home cards and the Services page. Each `slug` is also the page anchor and the image filename in `public/images/service-photos/`.
- The quote form calls the Server Action in `app/contact/actions.ts`, which checks a hidden trap field, the input, Cloudflare Turnstile and a per-visitor limit, then emails the request to `site.email` through Resend. It needs `TURNSTILE_SECRET` and `RESEND_API_KEY` in `.env.local` and on the host (Vercel). Only local testing needs `TURNSTILE_HOSTNAMES=localhost`; the live hostnames are in the action.
- `lg` (1024px) is the switch between the design's mobile and desktop layouts, including the header menu and the fixed contact bar.
- Custom Tailwind utilities (`display`, `container-page`, `btn`, `field`, `text-link`) are defined in `app/globals.css`.
- `hero-port.jpg` and `truck-highway.jpg` are low-resolution stand-ins cropped from the mockup in `design/`. `services-hero.jpg` and `service-photos/*.jpg` are temporary Unsplash stock photos (Unsplash License), to be replaced with the company's own. Give a replaced photo a new filename or folder: the image optimizer caches by URL.
