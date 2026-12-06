import AboutMotion from "@/components/about/AboutMotion";
import MagneticLink from "@/components/interface/MagneticLink";
import Link from "next/link";

export const metadata = {
  title: "The Creator",
  description:
    "An editorial portrait of the person behind Evolution Archive: creative philosophy, evolution phases, and technical disciplines.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "The Creator — Evolution Archive",
    description:
      "An editorial portrait of the person behind Evolution Archive: creative philosophy, evolution phases, and technical disciplines.",
    url: "/about",
  },
  twitter: {
    title: "The Creator — Evolution Archive",
    description:
      "An editorial portrait of the person behind Evolution Archive: creative philosophy, evolution phases, and technical disciplines.",
  },
};

export default function AboutPage() {
  return (
    <AboutMotion className="about-page-root">
      {/* SECTION 001: IDENTITY & ARCHIVAL METADATA */}
      <section className="about-identity-section">
        <div className="about-meta-bar" data-identity-meta>
          <span className="meta-catalog-id">CATALOG / 004</span>
          <span className="meta-system-status">
            <span className="status-dot" />
            CREATOR PROFILE: ACTIVE
          </span>
        </div>

        <div className="about-title-wrap">
          <div className="about-eyebrow" data-identity-meta>
            IDENTITY & CREATIVE TRAJECTORY
          </div>
          <h1 className="about-title" data-identity-title>
            <span>THE</span>
            <span className="outline">CREATOR.</span>
          </h1>
        </div>

        <div className="about-identity-lead" data-identity-lead>
          <p>
            An architect of digital spaces, creative engineer, and researcher
            exploring the convergence of algorithmic form, motion physics, and
            editorial visual philosophy.
          </p>
        </div>

        {/* FACTUAL IDENTITY TELEMETRY HUD (LOCATION OMITTED) */}
        <div className="about-telemetry-hud" data-identity-hud>
          <div className="about-hud-item">
            <span className="hud-label">ENTITY / ALIAS</span>
            <span className="hud-val placeholder-highlight">
              [CREATOR IDENTITY — PENDING INGESTION]
            </span>
            <span className="hud-sub">PUBLIC IDENTITY SLOT</span>
          </div>

          <div className="about-hud-divider" />

          <div className="about-hud-item">
            <span className="hud-label">PRIMARY FOCUS</span>
            <span className="hud-val">CREATIVE ENGINEERING & 3D SYSTEMS</span>
            <span className="hud-sub">SPATIAL WEB ARCHITECTURE</span>
          </div>

          <div className="about-hud-divider" />

          <div className="about-hud-item">
            <span className="hud-label">CORE ENVIRONMENT</span>
            <span className="hud-val">NEXT.JS · THREE.JS · GSAP</span>
            <span className="hud-sub">CLIENT RUNTIME ECOSYSTEM</span>
          </div>
        </div>
      </section>

      {/* SECTION 002: THE MANIFESTO */}
      <section className="about-manifesto-section">
        <div className="about-section-header" data-manifesto-reveal>
          <span className="section-index">[ 001 — THE MANIFESTO ]</span>
          <span className="section-sub">EDITORIAL PRINCIPLES</span>
        </div>

        <div className="manifesto-grid">
          {/* THREE VERIFIED EDITORIAL PRINCIPLES */}
          <div className="manifesto-principles-list">
            <div className="principle-card" data-manifesto-reveal>
              <div className="principle-num">01 // RESTRAINT AS STRENGTH</div>
              <h3 className="principle-title">Elimination of Non-Essential Noise</h3>
              <p className="principle-body">
                True digital sophistication lives in what is left out. By
                eschewing decorative superficiality, unnecessary dependencies,
                and repetitive templates, structure, typography, and negative
                space become the primary emotional forces.
              </p>
            </div>

            <div className="principle-card" data-manifesto-reveal>
              <div className="principle-num">02 // CODE AS SCULPTURE</div>
              <h3 className="principle-title">Mathematics & Real-Time Physics</h3>
              <p className="principle-body">
                The browser is treated as a three-dimensional museum vitrine.
                Shaders, parametric surface sampling, and velocity-damped
                motion are handled not as interface embellishments, but as
                tactile, physical materials.
              </p>
            </div>

            <div className="principle-card" data-manifesto-reveal>
              <div className="principle-num">03 // CONTINUOUS TRAJECTORY</div>
              <h3 className="principle-title">Perpetual Experimentation</h3>
              <p className="principle-body">
                Evolution Archive is not a static portfolio of finished
                monuments, but a living record of becoming. Every artifact
                represents a waypoint in technical mastery and visual curiosity.
              </p>
            </div>
          </div>

          {/* EDITABLE PERSONAL STATEMENT PLACEHOLDER */}
          <div className="manifesto-personal-block" data-manifesto-reveal>
            <div className="personal-block-inner">
              <span className="placeholder-tag">
                [ PERSONAL PHILOSOPHY STATEMENT — AWAITING INGESTION ]
              </span>
              <p className="placeholder-quote">
                &ldquo;This dedicated space is reserved for your personal
                artistic philosophy, creative worldview, or creator statement.
                It can be updated with your exact words at any time.&rdquo;
              </p>
              <div className="placeholder-hud-footer">
                <span>SLOT: PHILOSOPHY-001</span>
                <span>STATUS: READY FOR INPUT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 003: THE JOURNEY (CREATIVE EVOLUTION PHASES) */}
      <section className="about-journey-section">
        <div className="about-section-header" data-journey-reveal>
          <span className="section-index">[ 002 — CREATIVE EVOLUTION PHASES ]</span>
          <span className="section-sub">
            NOT EMPLOYMENT HISTORY · CREATIVE DEVELOPMENT STAGES ONLY
          </span>
        </div>

        <div className="journey-timeline">
          <div className="timeline-phase-card" data-journey-reveal>
            <div className="phase-marker">PHASE 01</div>
            <div className="phase-content">
              <div className="phase-eyebrow">THE FOUNDATIONAL BASE</div>
              <h3 className="phase-title">Architectural Web Systems</h3>
              <p className="phase-desc">
                Exploration of core web technologies, component composition,
                semantic document structure, and responsive design systems.
                Focus on clean architectural design and uncompromised code
                hygiene.
              </p>
              <div className="phase-tags">
                <span>COMPONENT ARCHITECTURE</span>
                <span>•</span>
                <span>CSS TOKENS</span>
                <span>•</span>
                <span>WEB FUNDAMENTALS</span>
              </div>
            </div>
          </div>

          <div className="timeline-phase-card" data-journey-reveal>
            <div className="phase-marker">PHASE 02</div>
            <div className="phase-content">
              <div className="phase-eyebrow">SPATIAL CONVERGENCE</div>
              <h3 className="phase-title">Real-Time 3D & Particle Physics</h3>
              <p className="phase-desc">
                Immersion into GPU-accelerated computing, Three.js, React Three
                Fiber, and GSAP animation pipelines. Culminated in the creation
                of Genesis Object—a 300vh scroll-choreographed interactive
                monument.
              </p>
              <div className="phase-tags">
                <span>THREE.JS (R187)</span>
                <span>•</span>
                <span>SURFACE SAMPLING</span>
                <span>•</span>
                <span>GSAP SCROLLTRIGGER</span>
              </div>
            </div>
          </div>

          <div className="timeline-phase-card" data-journey-reveal>
            <div className="phase-marker">PHASE 03</div>
            <div className="phase-content">
              <div className="phase-eyebrow">THE DIGITAL MUSEUM</div>
              <h3 className="phase-title">Evolution Archive Construction</h3>
              <p className="phase-desc">
                Synthesis of brutalist minimalism, editorial typography,
                asymmetric exhibition galleries, and custom magnetic cursor
                physics into a cohesive, living creative portfolio.
              </p>
              <div className="phase-tags">
                <span>NEXT.JS APP ROUTER</span>
                <span>•</span>
                <span>ASYMMETRIC GRID</span>
                <span>•</span>
                <span>LIVING DOSSIER</span>
              </div>
            </div>
          </div>

          <div className="timeline-phase-card phase-reserved" data-journey-reveal>
            <div className="phase-marker">PHASE 04</div>
            <div className="phase-content">
              <div className="phase-eyebrow">[UPCOMING HORIZON — RESERVED SLOT]</div>
              <h3 className="phase-title">Generative Systems & Next Studies</h3>
              <p className="phase-desc">
                Reserved exhibition phase for upcoming shader experiments,
                spatial computations, and expanded visual perspectives. Zero
                fabricated achievements; awaiting creator progression.
              </p>
              <div className="phase-tags">
                <span>RESERVED</span>
                <span>•</span>
                <span>IN DEVELOPMENT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 004: DISCIPLINES & CAPABILITIES MATRIX */}
      <section className="about-disciplines-section">
        <div className="about-section-header" data-disciplines-reveal>
          <span className="section-index">[ 003 — CAPABILITIES MATRIX ]</span>
          <span className="section-sub">
            CODEBASE-VERIFIED SKILLS · NO PROGRESS BARS OR RATINGS
          </span>
        </div>

        <div className="disciplines-grid">
          <div className="discipline-card" data-disciplines-reveal>
            <div className="discipline-num">01 // CREATIVE DEVELOPMENT</div>
            <h3 className="discipline-title">Architecture & Engineering</h3>
            <p className="discipline-desc">
              Architecting modular, performant applications with the Next.js
              App Router, React 19, and vanilla JavaScript. Clean codebases
              structured for maintainability and scalability.
            </p>
            <ul className="discipline-skill-tags">
              <li>Next.js (App Router)</li>
              <li>React 19</li>
              <li>JavaScript (ESNext)</li>
              <li>Turbopack Engine</li>
              <li>Component Modularity</li>
            </ul>
          </div>

          <div className="discipline-card" data-disciplines-reveal>
            <div className="discipline-num">02 // 3D & SPATIAL EXPERIENCES</div>
            <h3 className="discipline-title">Real-Time WebGL & Geometry</h3>
            <p className="discipline-desc">
              Engineering spatial 3D scenes using Three.js and React Three
              Fiber. Expertise with procedural triangular surface sampling,
              custom materials, lighting systems, and floor reflections.
            </p>
            <ul className="discipline-skill-tags">
              <li>Three.js (r187)</li>
              <li>React Three Fiber</li>
              <li>@react-three/drei</li>
              <li>Surface Mesh Sampling</li>
              <li>MeshReflector Materials</li>
            </ul>
          </div>

          <div className="discipline-card" data-disciplines-reveal>
            <div className="discipline-num">03 // MOTION & INTERACTION</div>
            <h3 className="discipline-title">Choreography & Kinetic Physics</h3>
            <p className="discipline-desc">
              Designing intentional, smooth scroll narratives with GSAP and
              ScrollTrigger. Crafting inertia-damped custom cursors, elastic
              magnetic links, and reduced-motion compliant experiences.
            </p>
            <ul className="discipline-skill-tags">
              <li>GSAP & ScrollTrigger</li>
              <li>@gsap/react Hooks</li>
              <li>Magnetic Spring Physics</li>
              <li>Dual-Ring Custom Cursor</li>
              <li>Reduced-Motion Support</li>
            </ul>
          </div>

          <div className="discipline-card" data-disciplines-reveal>
            <div className="discipline-num">04 // INTERFACE ARCHITECTURE</div>
            <h3 className="discipline-title">Brutalist & Editorial Design</h3>
            <p className="discipline-desc">
              Composing stark, museum-grade visual identities. Precision
              typography using Space Grotesk and DM Mono, responsive CSS clamps,
              custom design tokens, and generous negative space.
            </p>
            <ul className="discipline-skill-tags">
              <li>Editorial Typography</li>
              <li>Design Tokens & Variables</li>
              <li>Asymmetric Grid Layouts</li>
              <li>Dark Mode Aesthetic</li>
              <li>Responsive Clamping</li>
            </ul>
          </div>

          {/* UPCOMING EXHIBITION: PHOTOGRAPHY */}
          <div className="discipline-card discipline-upcoming" data-disciplines-reveal>
            <div className="discipline-num">05 // VISUAL ARTS & PERSPECTIVES</div>
            <h3 className="discipline-title">Photography Archive</h3>
            <p className="discipline-desc">
              Visual documentation of light, texture, fragments, and
              architectural perspectives. Curation currently underway for Phase
              2.2.
            </p>
            <div className="upcoming-status-badge">
              <span className="status-dot" />
              <span>CATALOG 002 — EXHIBITION IN DEVELOPMENT</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 005: CURRENT STATE & INTERCONNECTIONS */}
      <section className="about-current-section">
        <div className="about-section-header" data-current-reveal>
          <span className="section-index">[ 004 — CURRENT STATE & DIALOGUE ]</span>
          <span className="section-sub">OPEN HORIZON</span>
        </div>

        <div className="current-state-body" data-current-reveal>
          <h2 className="current-state-heading">
            The archive is never complete.
            <span> It evolves with every new experiment.</span>
          </h2>

          <p className="current-state-desc">
            Currently focused on deepening real-time 3D simulation, procedural
            geometry generation, and refining editorial interaction design.
            Explore the active artifacts or start a conversation.
          </p>

          {/* DUAL INTERCONNECTED CARDS */}
          <div className="current-cards-grid">
            <MagneticLink href="/lab/genesis" className="current-nav-card">
              <div className="nav-card-hud">
                <span>ARTIFACT 001</span>
                <span>3D SIMULATION</span>
              </div>
              <h3 className="nav-card-title">GENESIS OBJECT</h3>
              <p className="nav-card-sub">
                Explore the live 300vh scroll-driven WebGL sculpture.
              </p>
              <span className="nav-card-link">LAUNCH 3D LAB ↗</span>
            </MagneticLink>

            <MagneticLink href="/archive" className="current-nav-card">
              <div className="nav-card-hud">
                <span>CATALOG 003</span>
                <span>EXHIBITION</span>
              </div>
              <h3 className="nav-card-title">PROJECT ARCHIVE</h3>
              <p className="nav-card-sub">
                Inspect the full collection of recorded and reserved artifacts.
              </p>
              <span className="nav-card-link">EXPLORE ARCHIVE ↗</span>
            </MagneticLink>
          </div>

          {/* DIRECT CONTACT CTA */}
          <div className="current-contact-action">
            <MagneticLink href="/contact" className="btn-contact-primary">
              <span>INITIATE DIALOGUE</span>
              <span className="cta-arrow">↗</span>
            </MagneticLink>
            <span className="contact-annotation">
              Direct communication for collaborations, questions, or ideas
            </span>
          </div>
        </div>
      </section>
    </AboutMotion>
  );
}
