import PhotoMotion from "@/components/photography/PhotoMotion";
import PhotoGallery from "@/components/photography/PhotoGallery";
import MagneticLink from "@/components/interface/MagneticLink";
import {
  EXHIBITION_TELEMETRY,
  PROVISIONAL_THEMES,
  photoFrames,
} from "@/data/photography";

export const metadata = {
  title: "The Visual Exhibition",
  description:
    "An editorial visual archive of spatial perspectives, geometry, architectural fragments, and light.",
  alternates: {
    canonical: "/photography",
  },
  openGraph: {
    title: "The Visual Exhibition — Evolution Archive",
    description:
      "An editorial visual archive of spatial perspectives, geometry, architectural fragments, and light.",
    url: "/photography",
  },
  twitter: {
    title: "The Visual Exhibition — Evolution Archive",
    description:
      "An editorial visual archive of spatial perspectives, geometry, architectural fragments, and light.",
  },
};

export default function PhotographyPage() {
  return (
    <PhotoMotion className="photo-page-root">
      {/* SECTION 001: EXHIBITION INTRODUCTION */}
      <header className="photo-header-section">
        <div className="photo-meta-bar" data-photo-meta>
          <span className="meta-catalog-id">{EXHIBITION_TELEMETRY.catalogId}</span>
          <span className="meta-system-status">
            <span className="status-dot dormant" />
            STATUS: {EXHIBITION_TELEMETRY.status}
          </span>
        </div>

        <div className="photo-title-wrap">
          <div className="photo-eyebrow" data-photo-meta>
            VISUAL ARCHIVE & PERSPECTIVES
          </div>
          <h1 className="photo-title" data-photo-title>
            <span>THE VISUAL</span>
            <span className="outline">EXHIBITION.</span>
          </h1>
        </div>

        <div className="photo-lead-statement" data-photo-lead>
          <p>
            An ongoing inquiry into how light, shadow, and architectural
            geometry alter the perceived presence of space. A quiet,
            contemplative record of moments captured across the trajectory of
            becoming.
          </p>
        </div>

        {/* NEUTRAL TELEMETRY HUD */}
        <div className="photo-telemetry-hud" data-photo-hud>
          <div className="photo-hud-item">
            <span className="hud-label">CATALOG CLASSIFICATION</span>
            <span className="hud-val">VISUAL RECORD / EXHIBITION</span>
            <span className="hud-sub">{EXHIBITION_TELEMETRY.catalogId}</span>
          </div>

          <div className="photo-hud-divider" />

          <div className="photo-hud-item">
            <span className="hud-label">CURATION STATUS</span>
            <span className="hud-val">{EXHIBITION_TELEMETRY.status}</span>
            <span className="hud-sub">AWAITING ASSET INGESTION</span>
          </div>

          <div className="photo-hud-divider" />

          <div className="photo-hud-item">
            <span className="hud-label">EXHIBITION FRAMES</span>
            <span className="hud-val">
              {String(EXHIBITION_TELEMETRY.totalFrames).padStart(2, "0")} RESERVED BAYS
            </span>
            <span className="hud-sub">
              {String(EXHIBITION_TELEMETRY.activePhotographs).padStart(2, "0")} ACTIVE ·{" "}
              {String(EXHIBITION_TELEMETRY.reservedFrames).padStart(2, "0")} RESERVED
            </span>
          </div>
        </div>
      </header>

      {/* SECTIONS 002 & 003: FEATURED FRAME + ASYMMETRIC GALLERY */}
      <main className="photo-main-exhibition">
        <PhotoGallery frames={photoFrames} />
      </main>

      {/* SECTION 004: PROVISIONAL THEMATIC STUDIES */}
      <section className="photo-themes-section">
        <div className="photo-section-header" data-themes-reveal>
          <span className="section-index">[ 003 — CURATORIAL FOCUS & THEMES ]</span>
          <span className="section-sub">
            PROVISIONAL EDITORIAL TOPICS · AWAITING CONFIRMED SERIES
          </span>
        </div>

        <div className="themes-grid">
          {PROVISIONAL_THEMES.map((theme) => (
            <div key={theme.id} className="theme-card" data-themes-reveal>
              <div className="theme-card-header">
                <span className="theme-tag">{theme.tag}</span>
                <span className="theme-status">{theme.status}</span>
              </div>
              <h3 className="theme-title">{theme.title}</h3>
              <p className="theme-desc">{theme.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 005: CLOSING & ARCHIVAL CROSS-NAVIGATION */}
      <section className="photo-closing-section">
        <div className="photo-section-header" data-closing-reveal>
          <span className="section-index">[ 004 — HORIZON & PERSPECTIVE ]</span>
          <span className="section-sub">ARCHIVAL CONTINUUM</span>
        </div>

        <div className="closing-content-body" data-closing-reveal>
          <h2 className="closing-statement-heading">
            Every photograph is a coordinate in space and time.
            <span> A freeze-frame of light before it dissipates.</span>
          </h2>

          <p className="closing-statement-desc">
            Visual perspectives complement the technical and architectural
            studies across Evolution Archive. Continue through the project
            catalog, inspect the creator profile, or initiate a conversation.
          </p>

          {/* DUAL NAVIGATION CARDS */}
          <div className="closing-nav-grid">
            <MagneticLink href="/archive" className="closing-nav-card">
              <div className="nav-card-hud">
                <span>CATALOG 003</span>
                <span>EXHIBITION</span>
              </div>
              <h3 className="nav-card-title">PROJECT ARCHIVE</h3>
              <p className="nav-card-sub">
                Inspect software architectures, WebGL experiments, and reserved
                curation slots.
              </p>
              <span className="nav-card-link">EXPLORE ARCHIVE ↗</span>
            </MagneticLink>

            <MagneticLink href="/about" className="closing-nav-card">
              <div className="nav-card-hud">
                <span>CATALOG 004</span>
                <span>IDENTITY DOSSIER</span>
              </div>
              <h3 className="nav-card-title">THE CREATOR</h3>
              <p className="nav-card-sub">
                Read the architectural manifesto, creative evolution phases,
                and technical matrix.
              </p>
              <span className="nav-card-link">VIEW CREATOR PROFILE ↗</span>
            </MagneticLink>
          </div>

          {/* CONTACT INVITATION */}
          <div className="closing-contact-action">
            <MagneticLink href="/contact" className="btn-contact-primary">
              <span>INITIATE DIALOGUE</span>
              <span className="cta-arrow">↗</span>
            </MagneticLink>
            <span className="contact-annotation">
              Direct inquiries for creative collaborations, photography, or technical projects
            </span>
          </div>
        </div>
      </section>
    </PhotoMotion>
  );
}
