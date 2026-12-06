/**
 * PHOTOGRAPHY EXHIBITION DATA STORE
 * Centralized registry for the visual archive.
 * When real images are added to /public/photography/, simply update `src`
 * and corresponding EXIF fields; the frame will automatically switch from
 * blueprint placeholder mode to full photographic display with lightbox zoom.
 */

export const EXHIBITION_TELEMETRY = {
  catalogId: "CATALOG / 002",
  status: "CURATION IN PROGRESS",
  totalFrames: 6,
  activePhotographs: 0,
  reservedFrames: 6,
  version: "2026.1",
};

export const PROVISIONAL_THEMES = [
  {
    id: "01",
    tag: "PROVISIONAL THEME 01",
    title: "Monolith & Shadow",
    description:
      "Studies in architectural mass, brutalist geometry, stark contrast, and the interaction of natural light against opaque planes.",
    status: "PROVISIONAL PLACEHOLDER",
  },
  {
    id: "02",
    tag: "PROVISIONAL THEME 02",
    title: "The Ephemeral Interval",
    description:
      "Observations of transient atmospheric gradients, dawn illumination, atmospheric dispersion, and fleeting stillness.",
    status: "PROVISIONAL PLACEHOLDER",
  },
  {
    id: "03",
    tag: "PROVISIONAL THEME 03",
    title: "Texture & Materiality",
    description:
      "Close-range investigations of weathered stone, cast concrete, steel surfaces, and natural micro-textures.",
    status: "PROVISIONAL PLACEHOLDER",
  },
  {
    id: "04",
    tag: "EQUIPMENT SPECIFICATIONS",
    title: "Optical & Camera Systems",
    description:
      "Reserved technical documentation bay for verified camera bodies, prime optics, film stocks, or digital sensors.",
    status: "AWAITING INGESTION",
  },
];

export const photoFrames = [
  {
    id: "frame-001",
    index: "FRAME 001",
    title: "[FEATURED PHOTOGRAPH — PENDING INGESTION]",
    aspectRatio: "16 / 9",
    ratioLabel: "16:9 CINEMATIC",
    isFeatured: true,
    src: null, // Set to path (e.g. "/photography/hero.webp") to activate image mode
    caption: "Reserved exhibition plate for signature hero composition.",
    exif: {
      focalLength: null,
      aperture: null,
      shutterSpeed: null,
      iso: null,
      system: null,
    },
  },
  {
    id: "frame-002",
    index: "FRAME 002",
    title: "[FRAME 002 — RESERVED EXHIBITION BAY]",
    aspectRatio: "3 / 4",
    ratioLabel: "3:4 VERTICAL PORTRAIT",
    isFeatured: false,
    src: null,
    caption: "Reserved for vertical architectural perspective or portrait study.",
    exif: {
      focalLength: null,
      aperture: null,
      shutterSpeed: null,
      iso: null,
      system: null,
    },
  },
  {
    id: "frame-003",
    index: "FRAME 003",
    title: "[FRAME 003 — RESERVED EXHIBITION BAY]",
    aspectRatio: "1 / 1",
    ratioLabel: "1:1 SQUARE COMPOSITION",
    isFeatured: false,
    src: null,
    caption: "Reserved for balanced square framing or centered subject inquiry.",
    exif: {
      focalLength: null,
      aperture: null,
      shutterSpeed: null,
      iso: null,
      system: null,
    },
  },
  {
    id: "frame-004",
    index: "FRAME 004",
    title: "[FRAME 004 — RESERVED EXHIBITION BAY]",
    aspectRatio: "4 / 3",
    ratioLabel: "4:3 CLASSIC PROPORTION",
    isFeatured: false,
    src: null,
    caption: "Reserved for wide-angle landscape or environmental composition.",
    exif: {
      focalLength: null,
      aperture: null,
      shutterSpeed: null,
      iso: null,
      system: null,
    },
  },
  {
    id: "frame-005",
    index: "FRAME 005",
    title: "[FRAME 005 — RESERVED EXHIBITION BAY]",
    aspectRatio: "16 / 9",
    ratioLabel: "16:9 HORIZONTAL PANORAMA",
    isFeatured: false,
    src: null,
    caption: "Reserved for cinematic panorama or structural horizon study.",
    exif: {
      focalLength: null,
      aperture: null,
      shutterSpeed: null,
      iso: null,
      system: null,
    },
  },
  {
    id: "frame-006",
    index: "FRAME 006",
    title: "[FRAME 006 — RESERVED EXHIBITION BAY]",
    aspectRatio: "3 / 2",
    ratioLabel: "3:2 STANDARD 35MM FRAME",
    isFeatured: false,
    src: null,
    caption: "Reserved for classic 35mm optical framing and street geometry.",
    exif: {
      focalLength: null,
      aperture: null,
      shutterSpeed: null,
      iso: null,
      system: null,
    },
  },
];
