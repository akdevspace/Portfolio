# EVOLUTION ARCHIVE — PROJECT CONTEXT & TECHNICAL HANDOVER

> **Document Version:** 1.1.0  
> **Last Updated:** December 2026  
> **Status:** Phase 7 Complete — Technical Build Verified; Awaiting User Content & Production Domain  

---

## 1. Project Identity & Purpose

**Evolution Archive** (`EA.`) is a personal creative portfolio designed not merely as a showcase of past work, but as **"A Living Record of Becoming"** — an evolving, cinematic digital museum documenting experiments, architectural software, creative engineering, and visual perspectives.

### Creative Direction & Aesthetic Pillars:
- **Atmosphere:** Minimalist, brutalist, cinematic dark-mode architectural museum.
- **Palette:** 
  - Deep space background: `#080808`
  - Elevated surfaces: `#111111` / `#151515`
  - Primary stark typography: `#F5F5F5`
  - Technical / muted annotations: `#929292`
  - Subtle structural grid lines: `rgba(255, 255, 255, 0.15)`
- **Typography:**
  - Headlines & Brand: **Space Grotesk** (geometric, bold, expressive, tight letter-spacing)
  - Metadata, Indexes & Technical Annotations: **DM Mono** (catalog style, spaced, uppercase)
- **Motion Philosophy:**
  - Purposeful, physics-grounded, non-generic.
  - GSAP & ScrollTrigger choreograph reveals with high ease power curves (`power4.out`, `power3.out`), scoped cleanly via `gsap.context()` and guarded with `prefers-reduced-motion`.
  - Fluid custom cursor with spring-damping magnetic attraction for interactive targets.

---

## 2. Technology Stack & Architecture

```
├── Next.js 16.4.5 (App Router, Turbopack, partial prefetching, cache components)
├── React 19.3.0 & React-DOM 19.3.0
├── Three.js (r187.0)
├── @react-three/fiber (9.8.2) & @react-three/drei (10.7.9)
├── GSAP (3.15.1) — direct ScrollTrigger & gsap.context() usage (@gsap/react 2.1.2 listed in package.json, currently unused in src/)
└── Styling: Global CSS + CSS Custom Properties (zero CSS framework bloat)
```

---

## 3. Directory Structure & File Audit

```
evolution-archive/
├── public/                              # Ready for user photography & media assets (boilerplate SVGs removed)
├── src/
│   ├── app/
│   │   ├── about/page.js                # Inner Page: The Creator
│   │   ├── archive/
│   │   │   ├── [slug]/page.js           # Dynamic Artifact Dossier route
│   │   │   └── page.js                  # Inner Page: Project Archive
│   │   ├── contact/page.js              # Inner Page: The Communication Interface
│   │   ├── lab/
│   │   │   └── genesis/page.js          # Genesis Lab: 3D interactive sculpture route
│   │   ├── photography/page.js          # Inner Page: The Visual Exhibition
│   │   ├── error.js                     # Branded runtime error boundary
│   │   ├── globals.css                  # Core design system tokens, typography, layouts, responsive rules
│   │   ├── icon.svg                     # Custom geometric EA. monogram SVG favicon
│   │   ├── layout.js                    # Root layout with metadataBase, Navbar, footer, CustomCursor
│   │   ├── not-found.js                 # Branded 404 fault screen
│   │   ├── opengraph-image.jsx          # Dynamic 1200x630 Open Graph brand card
│   │   ├── page.js                      # Home page content
│   │   ├── robots.js                    # Dynamic robots.txt generator
│   │   └── sitemap.js                   # Dynamic sitemap.xml generator
│   ├── components/
│   │   ├── 3d/
│   │   │   └── GenesisObject.jsx        # 3D Canvas, lighting, floor, sculpture & GSAP scrub
│   │   ├── about/
│   │   │   └── AboutMotion.jsx          # GSAP scroll/entrance choreography for /about
│   │   ├── archive/
│   │   │   ├── ArchiveGallery.jsx       # Interactive category filters & archive grid
│   │   │   ├── ProjectCardFeatured.jsx  # Featured artifact showcase card
│   │   │   └── ReservedSlotCard.jsx     # Reserved archive exhibition bay card
│   │   ├── contact/
│   │   │   ├── ContactMotion.jsx        # GSAP choreography for /contact
│   │   │   ├── SocialSlotCard.jsx       # URL-gated social coordinate node card
│   │   │   └── TransmissionBay.jsx      # Email-gated copy/mailto transmission bay
│   │   ├── home/
│   │   │   └── HomeMotion.jsx           # GSAP entrance timelines and scroll triggers for /
│   │   ├── interface/
│   │   │   ├── CustomCursor.jsx         # Dual-element trailing cursor with matchMedia
│   │   │   └── MagneticLink.jsx         # Magnetic physics wrapper forwarding anchor/Link props
│   │   ├── motion/
│   │   │   └── ArchiveMotion.jsx        # Restrained GSAP intro reveal for /archive
│   │   ├── navigation/
│   │   │   └── Navbar.jsx               # Header with active route highlight, mobile auto-close, status dot
│   │   └── photography/
│   │       ├── FeaturedFrame.jsx        # 16:9 centerpiece frame (blueprint placeholder / photo)
│   │       ├── PhotoFrame.jsx           # Proportional gallery frame (blueprint placeholder / photo)
│   │       ├── PhotoGallery.jsx         # Exhibition layout & lightbox state manager
│   │       ├── PhotoLightbox.jsx        # Accessible modal darkroom viewer (Esc/Arrow keys)
│   │       └── PhotoMotion.jsx          # GSAP choreography for /photography
│   ├── data/
│   │   ├── contact.js                   # Centralized latent email, availability & social slots config
│   │   ├── photography.js               # Exhibition telemetry, provisional themes & 6 frame slots
│   │   └── projects.js                  # Project records & reserved archive slots
│   └── lib/
│       └── site.js                      # NEXT_PUBLIC_SITE_URL normalization & shared brand identity
├── .gitignore                           # Excludes node_modules, .next, .env*, build outputs, and local AGENTS.md
├── eslint.config.mjs                    # ESLint configuration
├── jsconfig.json                        # Path aliasing (@/* -> ./src/*)
├── next.config.mjs                      # Next.js configuration (cacheComponents, partialPrefetching)
├── package.json                         # Dependencies and build scripts
├── package-lock.json                    # Locked dependency tree
├── PROJECT_CONTEXT.md                   # Technical handover documentation
└── README.md                            # Public project overview, setup & deployment guide
```

---

## 4. Existing Sections & Route Inventory

| Route | Section / Component | State | Description |
|---|---|---|---|
| `/` | **Global Navbar** | Completed | Brand mark `EA.`, 5 numbered links, active route indicator (`aria-current="page"`), auto-closing mobile menu, live status indicator. |
| `/` | **Hero Section** | Completed | Dual-layer typography (`EVOLUTION` solid + `ARCHIVE.` outline), meta headers, scroll prompt. |
| `/` | **Intro / Philosophy** | Completed | Two-column manifesto: `[ 001 — THE PHILOSOPHY ]`, high-contrast focal headline. |
| `/` | **Laboratory Teaser (`002`)** | Completed | Editorial preview section bridging to Genesis Lab with technical schematic card and magnetic interactions. |
| `/` | **Archive Preview (`003`)** | Completed | Full-width magnetic callout card with radial ambient glow and arrow prompt. |
| `/` | **Site Footer** | Completed | Minimalist copyright and archive philosophy tagline. |
| `/lab/genesis` | **Genesis Laboratory** | Completed & Preserved | **Marquee 3D Artifact:** 300vh scroll container, sticky viewport, 450-particle field converging onto concentric chrome rings and crystalline icosahedron core, studio spot/rim lights, mirror floor reflector. |
| `/archive` | **Project Archive** | Completed | Editorial asymmetric exhibition grid, telemetry HUD (1 recorded / 3 reserved), non-empty category filters, restrained intro motion (`ArchiveMotion`), and featured Genesis Object card. |
| `/archive/[slug]` | **Artifact Dossier** | Completed | Scalable dynamic route; renders factual dossier for `genesis-object` (specs, architecture, tech matrix) and gracefully returns 404 for placeholders. |
| `/photography` | **Photo Archive** | Completed | The Visual Exhibition across 5 sections: 16:9 featured frame, asymmetric gallery of 5 proportional frames, provisional themes, darkroom lightbox integration, and cross-navigation. |
| `/about` | **About / Creator** | Completed | Editorial portrait across 5 sections: Identity HUD, Manifesto principles, Creative Evolution phases, Capabilities matrix, and Current State with live route bridges. |
| `/contact` | **The Communication Interface** | Completed | The Communication Interface across 5 sections: Editorial Intro (`CATALOG / 005`), Direct Transmission Bay with inactive placeholder until email ingestion, 4 reserved social slots (GitHub, X, LinkedIn, Arena), Availability Matrix (`UNCONFIRMED`), and Archival Continuum cross-navigation. |
| `/*` (404 / Error) | **Branded 404 & Error Boundaries** | Completed | Dedicated architectural fault screens: `src/app/not-found.js` (`ERROR // 404 — ARTIFACT NOT FOUND`) and `src/app/error.js` (`EXCEPTION // RUNTIME`) with diagnostic blueprint HUD and safe return vectors. |
| SEO / Brand Assets | **Identity & Crawler Routes** | Completed | `src/app/icon.svg`, `src/app/opengraph-image.jsx`, `src/app/sitemap.js`, `src/app/robots.js` backed by `src/lib/site.js`. |

---

## 5. Genesis Lab: Special Preservation Notes

The Genesis Lab (`src/app/lab/genesis/page.js` + `src/components/3d/GenesisObject.jsx`):
- Uses CSS classes: `.genesis-lab`, `.genesis-heading`, `.genesis-evolution`, `.genesis-sticky`, `.evolution-label`, `.genesis-footer`.
- **Known History:** A previous scrolling defect caused extra whitespace below the 300vh scroll track and clipped the canvas animation. This was resolved via a strict `position: sticky; top: 0; height: 100svh; overflow: hidden;` architecture inside the 300vh container.
- **Rule:** Never alter `.genesis-sticky` or `.genesis-evolution` positioning, margins, or ScrollTrigger bounds without verifying the entire 300vh scrub cycle.

---

## 6. Identified Issues & Status

1. **Local Dev Server Host Binding (Resolved):**  
   In restricted execution environments, running `npm run dev` without host network/port-binding access can cause external browser timeouts (`ERR_CONNECTION_TIMED_OUT`). Standard local host execution binds `localhost:3000` cleanly.
2. **Contact Page Entity Typo (Resolved):**  
   Corrected `LET&aposS` to `LET&apos;S` in `src/app/contact/page.js`.
3. **Genesis Lab Homepage Bridge (Resolved):**  
   Connected Genesis Lab to the homepage through section `[ 002 — THE LABORATORY ]` with an interactive technical schematic card, magnetic CTA, and GSAP scroll reveals.
4. **Boilerplate Artifacts (Resolved):**  
   Removed confirmed unused starter files: `src/app/page.module.css`, `src/components/3d/particleUtils.js`, `src/app/favicon.ico` (superseded by `src/app/icon.svg`), and default Create Next App SVGs (`public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`).
5. **Unused Package Note (Informational):**  
   `@gsap/react` (`^2.1.2`) in `package.json` has zero imports in `src/` because motion components use `gsap` + `useEffect` + `gsap.context()` directly. Left untouched to avoid unnecessary dependency churn; can be uninstalled cleanly later if desired.
6. **Awaiting Real User Content (Non-Blocking Placeholders):**  
   Exhibition photography plates (`src/data/photography.js`), creator identity/quote (`src/app/about/page.js`), direct contact email & social profile URLs (`src/data/contact.js`), and the production domain (`NEXT_PUBLIC_SITE_URL`) remain intentionally latent pending owner input.

---

## 7. Completed Development Roadmap

### Phase 1: Essential Integration & Content Scaffold
- [x] **1.1 Fix Immediate Syntax Typo:** Correct the entity in `/contact`.
- [x] **1.2 Bridge Genesis Lab to Homepage:** Add an "Experimental Lab" preview feature on `/` pointing to `/lab/genesis`.
- [x] **1.3 Build Project Archive (`/archive`):** Develop a structured, editorial project gallery showcasing selected works with tags, preview images/videos, technical breakdowns, and modal or deep-link views.
- [x] **1.4 Build The Creator Page (`/about`):** Craft an editorial about page with personal story, development philosophy, capabilities matrix, and background.
- [x] **1.5 Build Photo Archive (`/photography`):** Implement a curated visual masonry or cinematic filmstrip exhibition.
- [x] **1.6 Build Interactive Contact (`/contact`):** Provide functional contact points, encrypted mailto/inquiry card, social links, and current availability status.

### Phase 2: Polish, SEO & Launch Readiness (Phase 7)
- [x] **2.1 Mobile Navigation & Interaction Polish (Phase 7 Stage 1):** Active route highlighting (`usePathname()`), auto-closing mobile `<details>` menu on route change, horizontal overflow prevention, `MagneticLink` prop forwarding (`...restProps`), and Next.js smooth scroll warning resolution (`data-scroll-behavior="smooth"`).
- [x] **2.2 Route Motion Harmonization & Fault Boundaries (Phase 7 Stage 2):** Restrained GSAP entrance reveal for `/archive` via `ArchiveMotion.jsx`, architectural branded 404 page (`src/app/not-found.js`), and resilient client error boundary (`src/app/error.js`).
- [x] **2.3 SEO, Brand Identity & Social Assets (Phase 7 Stage 3):** Configurable `NEXT_PUBLIC_SITE_URL` helper (`src/lib/site.js`), global/per-route metadata & canonicals (including `/lab/genesis`), custom geometric `EA.` SVG favicon (`src/app/icon.svg`), `src/app/sitemap.js`, `src/app/robots.js`, and dynamic 1200x630 `src/app/opengraph-image.jsx`.
- [x] **2.4 Dead-Code Cleanup & Final Launch Verification (Phase 7 Stage 4):** Removed 8 verified dead/boilerplate files, added keyboard activation (`Enter` / `Space`) to photography frames, audited responsive & accessibility behavior, and passed `npm run lint` + `npm run build`.

---

## 8. Environment Variables & Deployment Configuration

| Variable | Required for Production | Dev Fallback | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes** (e.g., `https://yourdomain.com`) | `http://localhost:3000` | Normalized via `src/lib/site.js` for `metadataBase`, canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt`. |

**Deployment Note:** Set `NEXT_PUBLIC_SITE_URL` in your hosting provider's environment variables before building/deploying to production so search engines and social crawlers receive the canonical production domain rather than `http://localhost:3000`.

---

## 9. Remaining User-Provided Content Needed Before Public Launch

1. **Production Domain:** Set `NEXT_PUBLIC_SITE_URL` in deployment environment settings.
2. **Direct Contact & Social URLs (`src/data/contact.js`):**
   - Set `contactConfig.primaryEmail` to activate clipboard copy and `mailto:` controls in `TransmissionBay`.
   - Set `url` for `github`, `twitter`, `linkedin`, and `arena` in `contactConfig.socialCoordinates` to activate outbound profile cards.
   - Update `contactConfig.availability` if/when engagement availability is confirmed.
3. **Photography Exhibition Plates (`src/data/photography.js` + `public/photography/`):**
   - Place real image files under `public/photography/` and populate `src`, `title`, `caption`, and `exif` metadata for `frame-001` through `frame-006`, plus update `EXHIBITION_TELEMETRY` counts (`activePhotographs`, `reservedFrames`).
4. **Creator Identity & Personal Statement (`src/app/about/page.js`):**
   - Replace `[CREATOR IDENTITY — PENDING INGESTION]` with the creator's name/alias.
   - Replace `[ PERSONAL PHILOSOPHY STATEMENT — AWAITING INGESTION ]` and the placeholder quote with the creator's personal statement.
   - (Note: `src/app/about/page.js` line 293 also lists `@gsap/react Hooks` inside the capabilities matrix; update if removing `@gsap/react` from `package.json`.)
