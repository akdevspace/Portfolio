/**
 * ARCHIVE PROJECT DATA STORE
 * Scalable data structure for recorded artifacts and reserved exhibition slots.
 */

export const ARCHIVE_TELEMETRY = {
  recordedCount: 1,
  reservedCount: 3,
  totalCapacity: 4,
  catalogVersion: "2026.1",
};

export const CATEGORIES = [
  { id: "ALL", label: "ALL", count: "01 ARTIFACT · 03 RESERVED" },
  { id: "3D / INTERACTIVE", label: "3D / INTERACTIVE", count: "01" },
  { id: "RESERVED", label: "RESERVED SLOTS", count: "03" },
];

export const projects = [
  {
    id: "001",
    index: "EA — 001",
    slug: "genesis-object",
    title: "GENESIS OBJECT",
    subtitle: "Real-time scroll-driven 3D interactive sculpture",
    category: "3D / INTERACTIVE",
    year: "2026",
    status: "LIVE ARTIFACT",
    isReserved: false,
    hasCaseStudy: true,
    labUrl: "/lab/genesis",
    dossierUrl: "/archive/genesis-object",
    summary:
      "A spatial study exploring the emergence of order from chaos. 450 particles coalesce along continuous geometric contours, culminating in an interlocking chrome and crystalline monument sculpted entirely through scroll interaction.",
    techStack: [
      "Three.js r187",
      "React Three Fiber",
      "@react-three/drei",
      "GSAP ScrollTrigger",
      "Surface Sampling",
      "MeshReflectorMaterial",
    ],
    technicalFacts: {
      particleCount: "450 Points",
      geometry: "3 Concentric Torus Rings + Icosahedron Core",
      materials: "Chrome Standard Metalness 1.0 / Physical Glass Transmission 1.0",
      environment: "Studio Spotlights, Directional Rim Lights & MeshReflector Floor",
      scrollTrack: "300vh Sticky Viewport Scrub",
      frameRate: "60 FPS WebGL Canvas",
    },
    dossier: {
      role: "Creative Developer & 3D Engineering",
      classification: "Artifact 001 — Laboratory Experiment",
      timeline: "2026 — Active",
      overview:
        "Genesis Object is an interactive WebGL monument built using Three.js and React Three Fiber. It functions as both a standalone laboratory experiment and a demonstration of scroll-bound mathematical transformations, transitioning from stochastic particle distributions into structured crystalline geometry.",
      architecture: [
        {
          heading: "Deterministic Surface Sampling",
          body: "Rather than projecting particles across simple primitive approximations, the system utilizes a custom triangular mesh sampling algorithm (sampleGeometrySurface) that calculates cumulative triangle surface areas and projects 450 discrete coordinates directly onto the mathematical surfaces of three concentric torus geometries and an icosahedral core.",
        },
        {
          heading: "Five-Stage Scroll Interpolation",
          body: "Using GSAP ScrollTrigger bound across a 300vh scroll container, the animation engine calculates real-time smoothStep curves to guide particle transition: entropic chaos (0.0–0.15) -> spherical orbital distribution (0.15–0.30) -> wireframe reveal (0.30–0.45) -> concentric chrome ring formation (0.45–0.65) -> crystalline core breathing and final completion flash (0.76–0.88).",
        },
        {
          heading: "Lighting & Reflective Museum Floor",
          body: "The artifact is staged within an architectural dark museum atmosphere (#080808) featuring high-decay spotlights, HDR lightformers, atmospheric depth fog, and a custom MeshReflectorMaterial floor providing real-time surface reflections with depth blur.",
        },
      ],
    },
  },
  {
    id: "002",
    index: "SLOT — 002",
    slug: null,
    title: "[SLOT 002 — RESERVED]",
    subtitle: "Exhibition space reserved for upcoming engineering project",
    category: "RESERVED",
    intendedDomain: "DEVELOPMENT",
    year: "2026",
    status: "RESERVED // AWAITING INGESTION",
    isReserved: true,
    hasCaseStudy: false,
    labUrl: null,
    dossierUrl: null,
    summary:
      "This architectural exhibition bay is reserved for a future production engineering or system architecture case study. No project dossier or achievements are published until fully documented.",
    techStack: ["Awaiting Ingestion"],
  },
  {
    id: "003",
    index: "SLOT — 003",
    slug: null,
    title: "[SLOT 003 — RESERVED]",
    subtitle: "Exhibition space reserved for experimental technology study",
    category: "RESERVED",
    intendedDomain: "EXPERIMENTS",
    year: "2026",
    status: "RESERVED // AWAITING INGESTION",
    isReserved: true,
    hasCaseStudy: false,
    labUrl: null,
    dossierUrl: null,
    summary:
      "This architectural exhibition bay is reserved for future shader experiments, creative computation, or interactive studies. Awaiting curation and visual assets.",
    techStack: ["Awaiting Ingestion"],
  },
  {
    id: "004",
    index: "SLOT — 004",
    slug: null,
    title: "[SLOT 004 — RESERVED]",
    subtitle: "Exhibition space reserved for design system documentation",
    category: "RESERVED",
    intendedDomain: "DESIGN",
    year: "2026",
    status: "RESERVED // AWAITING INGESTION",
    isReserved: true,
    hasCaseStudy: false,
    labUrl: null,
    dossierUrl: null,
    summary:
      "This architectural exhibition bay is reserved for an editorial design system, typography study, or interface architecture breakdown. Currently awaiting project curation.",
    techStack: ["Awaiting Ingestion"],
  },
];
