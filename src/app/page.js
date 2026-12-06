import HomeMotion from "@/components/home/HomeMotion";
import MagneticLink from "@/components/interface/MagneticLink";
import Link from "next/link";

export const metadata = {
  title: {
    absolute: "Evolution Archive — A Living Record of Becoming",
  },
  description:
    "A living record of becoming. An evolving collection of experiments, creations, perspectives and everything in between.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Evolution Archive — A Living Record of Becoming",
    description:
      "A living record of becoming. An evolving collection of experiments, creations, perspectives and everything in between.",
    url: "/",
  },
  twitter: {
    title: "Evolution Archive — A Living Record of Becoming",
    description:
      "A living record of becoming. An evolving collection of experiments, creations, perspectives and everything in between.",
  },
};

export default function Home() {
  return (
    <HomeMotion className="home-page">
      <section className="hero">
        <div className="hero-meta" data-hero-meta>
          <span>PERSONAL DIGITAL ARCHIVE</span>
          <span>EST. 2026 — CONTINUOUSLY EVOLVING</span>
        </div>

        <div className="hero-content">
          <div className="hero-eyebrow" data-hero-eyebrow>
            AN ONGOING EXPERIMENT
          </div>

          <h1 className="hero-title" data-hero-title>
            <span>EVOLUTION</span>
            <span className="outline">ARCHIVE.</span>
          </h1>

          <p className="hero-description" data-hero-description>
            A living record of becoming. An evolving collection of experiments,
            creations, perspectives and everything in between.
          </p>
        </div>

        <div className="hero-bottom" data-hero-bottom>
          <span>EA — 001 / ORIGIN</span>

          <div className="scroll-indicator">
            SCROLL TO EXPLORE
            <span className="scroll-line" />
          </div>

          <span>01 / 05</span>
        </div>
      </section>

      <section className="intro-section">
        <div className="section-index" data-intro-reveal>
          [ 001 — THE PHILOSOPHY ]
        </div>
        <div>
          <h2 className="intro-heading" data-intro-reveal>
            Not just what I create.
            <span> But who I become while creating it.</span>
          </h2>

          <p className="intro-footer" data-intro-reveal>
            A RECORD OF IDEAS, EXPERIMENTS AND EVOLUTION.
          </p>
        </div>
      </section>

      <section className="lab-teaser-section">
        <div className="lab-teaser-top" data-lab-reveal>
          <div className="section-index">[ 002 — THE LABORATORY ]</div>
          <div className="lab-status-badge">
            <span className="status-dot" />
            <span>REAL-TIME 3D EXPERIMENT</span>
          </div>
        </div>

        <div className="lab-teaser-grid">
          <div className="lab-teaser-info" data-lab-reveal>
            <div className="lab-teaser-eyebrow">ARTIFACT 001 / SCULPTURE</div>
            <h2 className="lab-teaser-title">
              <span>GENESIS</span>
              <span className="outline">OBJECT.</span>
            </h2>
            <p className="lab-teaser-desc">
              A spatial study exploring the emergence of order from chaos. 450
              particles coalesce along continuous geometric contours,
              culminating in an interlocking chrome and crystalline monument
              sculpted entirely through scroll interaction.
            </p>
            <div className="lab-tech-specs">
              <span>THREE.JS</span>
              <span className="spec-bullet">•</span>
              <span>DYNAMIC LIGHTFORMERS</span>
              <span className="spec-bullet">•</span>
              <span>SCROLL-DRIVEN GSAP</span>
            </div>

            <div className="lab-action-wrap">
              <MagneticLink href="/lab/genesis" className="lab-cta-button">
                <span>INITIALIZE LABORATORY</span>
                <span className="cta-arrow">↗</span>
              </MagneticLink>
            </div>
          </div>

          <div className="lab-teaser-preview-wrap" data-lab-reveal>
            <MagneticLink href="/lab/genesis" className="lab-interactive-card">
              <div className="lab-card-hud-top">
                <span>SYS // EXP-001</span>
                <span>STATE: INTERACTIVE</span>
              </div>

              <div className="lab-schematic-visual" aria-hidden="true">
                <div className="schematic-ring ring-outer" />
                <div className="schematic-ring ring-middle" />
                <div className="schematic-ring ring-inner" />
                <div className="schematic-core" />
                <div className="schematic-crosshair-h" />
                <div className="schematic-crosshair-v" />
                <div className="schematic-particle-orb orb-1" />
                <div className="schematic-particle-orb orb-2" />
                <div className="schematic-particle-orb orb-3" />
                <div className="schematic-particle-orb orb-4" />
              </div>

              <div className="lab-card-hud-bottom">
                <div>
                  <span className="hud-dim">COORDINATES</span>
                  <span>0.00 / 0.00 / 7.00</span>
                </div>
                <div>
                  <span className="hud-dim">SCULPTURE</span>
                  <span>CHROME / PARTICLES / GLASS</span>
                </div>
                <div className="hud-action">
                  <span>ENTER 3D SPACE ↗</span>
                </div>
              </div>
            </MagneticLink>
          </div>
        </div>
      </section>

      <section className="archive-preview">
        <div className="archive-preview-top" data-archive-reveal>
          <span>SELECTED COLLECTION</span>
          <span>ARCHIVE / 003</span>
        </div>

        <MagneticLink href="/archive" className="archive-preview-link" data-archive-reveal>
          <h2>ENTER THE ARCHIVE</h2>
          <span>EXPLORE PROJECTS ↗</span>
        </MagneticLink>

      </section>
    </HomeMotion>
  );
}
