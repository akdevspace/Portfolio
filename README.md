# Evolution Archive — A Living Record of Becoming

A minimalist, brutalist dark-mode creative portfolio and digital exhibition built with Next.js App Router, Three.js / React Three Fiber, and GSAP.

> **Status:** Technical architecture complete. Latent content slots (creator identity, photography plates, contact email, social profile URLs, and production domain) are intentionally unconfigured until provided by the site owner.

---

## Project Overview

**Evolution Archive** (`EA.`) is structured as an evolving architectural museum documenting creative engineering, interactive 3D experiments, technical dossiers, and visual studies. Rather than relying on UI frameworks or decorative templates, it uses custom CSS design tokens, stark monochromatic contrast (`#080808` / `#F5F5F5` / `#929292`), **Space Grotesk** display typography, **DM Mono** catalog metadata, and physics-grounded motion choreography.

---

## Main Website Features

- **Editorial Home (`/`)**: Dual-layer hero typography, philosophy manifesto, interactive laboratory schematic preview, archive preview callout, and GSAP entrance/scroll reveals (`HomeMotion`).
- **Genesis Laboratory (`/lab/genesis`)**: A `300vh` scroll-scrubbed 3D WebGL monument (`GenesisObject`) built with Three.js, React Three Fiber, `@react-three/drei`, and GSAP `ScrollTrigger`, transitioning 450 surface-sampled particles into concentric chrome rings, an icosahedral crystalline core, and a reflective studio floor.
- **Project Archive & Dynamic Dossiers (`/archive`, `/archive/[slug]`)**: Asymmetric exhibition grid with live telemetry HUD, category filtering, reserved project slots, and dynamic artifact dossiers (including `/archive/genesis-object`).
- **Visual Exhibition (`/photography`)**: Five-section exhibition featuring a 16:9 centerpiece frame, proportional gallery frames, EXIF metadata slots, provisional themes, blueprint placeholders, and an accessible darkroom lightbox viewer (`Escape`, `ArrowLeft`, `ArrowRight`, `Enter`/`Space` support).
- **The Creator (`/about`)**: Editorial portrait covering architectural principles, creative evolution phases, capabilities matrix, and live links across the archive.
- **Communication Interface (`/contact`)**: Architectural Direct Transmission Bay (`TransmissionBay`) and four social coordinate nodes (`SocialSlotCard`) that remain safely latent/non-interactive until configured in `src/data/contact.js`.
- **Navigation, Custom Cursor & Fault Boundaries**: Active-route navigation with `aria-current="page"`, auto-closing mobile menu, prop-forwarding `MagneticLink` spring physics, dual-ring `CustomCursor` with `prefers-reduced-motion` compliance, plus branded `not-found.js` (404) and `error.js` fault screens.
- **SEO & Brand Identity**: Dynamic `sitemap.xml`, `robots.txt`, geometric `EA.` SVG icon (`src/app/icon.svg`), dynamic `1200x630` Open Graph card (`src/app/opengraph-image.jsx`), and `NEXT_PUBLIC_SITE_URL` normalization (`src/lib/site.js`).

---

## Technology Stack

- **Framework:** Next.js `16.4.5` (App Router, Turbopack, Cache Components, Partial Prefetching)
- **UI Runtime:** React `19.3.0`, React DOM `19.3.0`
- **3D & WebGL:** Three.js `0.187.0`, `@react-three/fiber`, `@react-three/drei`
- **Motion:** GSAP `3.15.1` (`ScrollTrigger`, `gsap.context()`, `prefers-reduced-motion` guards)
- **Styling:** Global CSS (`src/app/globals.css`) + CSS Custom Properties
- **Typography:** Space Grotesk & DM Mono

---

## Project Structure

```text
.
├── public/                              # Static media assets (ready for photography ingestion)
├── src/
│   ├── app/
│   │   ├── about/page.js                # /about — The Creator
│   │   ├── archive/
│   │   │   ├── [slug]/page.js           # /archive/[slug] — Artifact Dossier
│   │   │   └── page.js                  # /archive — Project Archive
│   │   ├── contact/page.js              # /contact — Communication Interface
│   │   ├── lab/genesis/page.js          # /lab/genesis — Genesis Laboratory (3D)
│   │   ├── photography/page.js          # /photography — Visual Exhibition
│   │   ├── error.js                     # Branded client error boundary
│   │   ├── globals.css                  # Design tokens, layouts, responsive & reduced-motion CSS
│   │   ├── icon.svg                     # Custom EA. SVG icon
│   │   ├── layout.js                    # Root layout, global metadata, Navbar, Footer, CustomCursor
│   │   ├── not-found.js                 # Branded 404 fault screen
│   │   ├── opengraph-image.jsx          # Dynamic 1200x630 Open Graph image
│   │   ├── page.js                      # / — Homepage
│   │   ├── robots.js                    # Dynamic /robots.txt
│   │   └── sitemap.js                   # Dynamic /sitemap.xml
│   ├── components/
│   │   ├── 3d/GenesisObject.jsx         # Three.js / R3F canvas, lighting, reflector & scroll scrub
│   │   ├── about/AboutMotion.jsx        # GSAP choreography for /about
│   │   ├── archive/                     # ArchiveGallery, ProjectCardFeatured, ReservedSlotCard
│   │   ├── contact/                     # ContactMotion, SocialSlotCard, TransmissionBay
│   │   ├── home/HomeMotion.jsx          # GSAP choreography for /
│   │   ├── interface/                   # CustomCursor, MagneticLink
│   │   ├── motion/ArchiveMotion.jsx     # GSAP intro choreography for /archive
│   │   ├── navigation/Navbar.jsx        # Desktop & auto-closing mobile navigation
│   │   └── photography/                 # FeaturedFrame, PhotoFrame, PhotoGallery, PhotoLightbox, PhotoMotion
│   ├── data/
│   │   ├── contact.js                   # Email, availability & social coordinate config
│   │   ├── photography.js               # Exhibition telemetry, themes & 6 photo frame slots
│   │   └── projects.js                  # Archive telemetry, records & reserved slots
│   └── lib/
│       └── site.js                      # NEXT_PUBLIC_SITE_URL normalization & shared metadata constants
├── PROJECT_CONTEXT.md                   # Technical architecture & handover documentation
├── eslint.config.mjs                    # ESLint configuration
├── jsconfig.json                        # @/* -> ./src/* path alias
├── next.config.mjs                      # Next.js configuration
├── package.json                         # Scripts & dependencies
└── package-lock.json                    # Locked dependency tree
```

---

## Installation

Prerequisites: **Node.js 20+** and **npm**.

```bash
git clone <repository-url>
cd evolution-archive
npm install
```

---

## Local Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variable Configuration

| Variable | Required | Default (Dev) | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Required for production | `http://localhost:3000` | Normalized in `src/lib/site.js` to set `metadataBase`, canonical links, Open Graph URLs, `sitemap.xml`, and `robots.txt`. |

Create a `.env.local` file for local testing (ignored by Git via `.gitignore`):

```env
NEXT_PUBLIC_SITE_URL=https://your-production-domain.example
```

---

## Production Build

Run linting and verify the production build locally:

```bash
npm run lint
npm run build
npm run start
```

---

## Vercel Deployment Notes

1. **Repository / Root Directory:** If pushing the repository with `evolution-archive` as the repository root, leave the Vercel Root Directory as `.`. If deploying from a parent folder, set Root Directory to `evolution-archive`.
2. **Environment Variables:** Configure `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings -> Environment Variables with your live canonical URL (for example, `https://your-domain`) before triggering a production build so `sitemap.xml`, `robots.txt`, and Open Graph tags point to the live origin instead of `http://localhost:3000`.
3. **Build Settings:** Vercel automatically detects Next.js (`npm run build`). Note that `next.config.mjs` enables `cacheComponents: true` and `partialPrefetching: true`.
4. **Pre-Launch Content Configuration:** Before public release, replace the intentional placeholder entries with owner data:
   - `src/data/contact.js`: Set `primaryEmail` and social profile URLs.
   - `src/data/photography.js` & `public/photography/`: Add real images, captions, and EXIF metadata.
   - `src/app/about/page.js`: Fill in the creator identity alias and personal philosophy statement.
