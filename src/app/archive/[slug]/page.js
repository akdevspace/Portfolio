import { notFound } from "next/navigation";
import Link from "next/link";
import MagneticLink from "@/components/interface/MagneticLink";
import { projects } from "@/data/projects";

// Generate metadata dynamically
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find(
    (p) => p.slug === slug && !p.isReserved && p.hasCaseStudy,
  );

  if (!project) {
    return {
      title: "Artifact Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const fullTitle = `${project.title} — Artifact Dossier — Evolution Archive`;

  return {
    title: `${project.title} — Artifact Dossier`,
    description: project.summary,
    alternates: {
      canonical: `/archive/${project.slug}`,
    },
    openGraph: {
      title: fullTitle,
      description: project.summary,
      url: `/archive/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: project.summary,
    },
  };
}

// Generate static params for static pre-rendering
export function generateStaticParams() {
  return projects
    .filter((p) => !p.isReserved && p.slug)
    .map((p) => ({
      slug: p.slug,
    }));
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = projects.find(
    (p) => p.slug === slug && !p.isReserved && p.hasCaseStudy,
  );

  if (!project) {
    notFound();
  }

  return (
    <article className="dossier-page-root">
      {/* DOSSIER HEADER TELEMETRY */}
      <header className="dossier-header">
        <div className="dossier-nav-bar">
          <Link href="/archive" className="dossier-back-link">
            <span>←</span>
            <span>RETURN TO ARCHIVE</span>
          </Link>
          <span className="dossier-catalog-id">
            {project.index} &bull; {project.dossier.classification}
          </span>
        </div>

        <div className="dossier-title-block">
          <div className="dossier-eyebrow">
            <span>VERIFIED ARTIFACT DOSSIER</span>
            <span className="eyebrow-divider" />
            <span>{project.year}</span>
          </div>

          <h1 className="dossier-title">
            <span>{project.title.split(" ")[0]}</span>
            <span className="outline">
              {project.title.split(" ").slice(1).join(" ")}.
            </span>
          </h1>

          <p className="dossier-subtitle">{project.subtitle}</p>
        </div>

        {/* FACTUAL METRICS HUD */}
        <div className="dossier-meta-grid">
          <div className="dossier-meta-item">
            <span className="meta-tag-label">DOMAIN / CATEGORY</span>
            <span className="meta-tag-val">{project.category}</span>
          </div>
          <div className="dossier-meta-item">
            <span className="meta-tag-label">ROLE & EXECUTION</span>
            <span className="meta-tag-val">{project.dossier.role}</span>
          </div>
          <div className="dossier-meta-item">
            <span className="meta-tag-label">TIMELINE</span>
            <span className="meta-tag-val">{project.dossier.timeline}</span>
          </div>
          <div className="dossier-meta-item">
            <span className="meta-tag-label">ARTIFACT STATUS</span>
            <span className="meta-tag-val status-live">
              <span className="status-dot" />
              {project.status}
            </span>
          </div>
        </div>
      </header>

      {/* PRIMARY ACTIONS BAR */}
      <section className="dossier-actions-bar">
        <div className="action-launch-wrap">
          <MagneticLink href={project.labUrl} className="dossier-cta-primary">
            <span>INITIALIZE 3D LABORATORY</span>
            <span className="cta-arrow">↗</span>
          </MagneticLink>
          <span className="action-annotation">
            Experience the full 300vh scroll-driven WebGL simulation
          </span>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS DOSSIER */}
      <section className="dossier-specs-section">
        <div className="section-heading-bar">
          <span className="heading-index">
            [ 01 — TECHNICAL SPECIFICATIONS ]
          </span>
          <span className="heading-sub">SOURCE: CLIENT CODEBASE</span>
        </div>

        <div className="specs-table-grid">
          <div className="spec-row">
            <span className="spec-key">PARTICLE FORMATION</span>
            <span className="spec-val">
              {project.technicalFacts.particleCount}
            </span>
          </div>
          <div className="spec-row">
            <span className="spec-key">GEOMETRY SYSTEM</span>
            <span className="spec-val">{project.technicalFacts.geometry}</span>
          </div>
          <div className="spec-row">
            <span className="spec-key">MATERIAL SHADERS</span>
            <span className="spec-val">{project.technicalFacts.materials}</span>
          </div>
          <div className="spec-row">
            <span className="spec-key">ENVIRONMENT & REFLECTION</span>
            <span className="spec-val">
              {project.technicalFacts.environment}
            </span>
          </div>
          <div className="spec-row">
            <span className="spec-key">SCROLL SYNCHRONIZATION</span>
            <span className="spec-val">
              {project.technicalFacts.scrollTrack}
            </span>
          </div>
          <div className="spec-row">
            <span className="spec-key">GRAPHICS ENGINE</span>
            <span className="spec-val">{project.technicalFacts.frameRate}</span>
          </div>
        </div>
      </section>

      {/* DETAILED ARCHITECTURE BREAKDOWN */}
      <section className="dossier-narrative-section">
        <div className="section-heading-bar">
          <span className="heading-index">
            [ 02 — ARCHITECTURAL BREAKDOWN ]
          </span>
          <span className="heading-sub">ENGINEERING METHODOLOGY</span>
        </div>

        <div className="dossier-narrative-overview">
          <p className="lead-paragraph">{project.dossier.overview}</p>
        </div>

        <div className="architecture-cards-list">
          {project.dossier.architecture.map((item, idx) => (
            <div key={item.heading} className="arch-card">
              <div className="arch-card-index">
                0{idx + 1} &bull; ARCHITECTURE
              </div>
              <h3 className="arch-card-title">{item.heading}</h3>
              <p className="arch-card-body">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK FOOTPRINT */}
      <section className="dossier-tech-section">
        <div className="section-heading-bar">
          <span className="heading-index">[ 03 — DEPENDENCY MATRIX ]</span>
          <span className="heading-sub">RUN-TIME ECOSYSTEM</span>
        </div>

        <div className="dossier-tech-tags">
          {project.techStack.map((tech) => (
            <div key={tech} className="dossier-tech-pill">
              <span className="pill-prefix">#</span>
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER NAVIGATION */}
      <footer className="dossier-footer-nav">
        <Link href="/archive" className="dossier-footer-back">
          <span>← BACK TO ARCHIVE EXHIBITION</span>
        </Link>
        <MagneticLink href={project.labUrl} className="dossier-footer-launch">
          <span>ENTER GENESIS 3D LAB ↗</span>
        </MagneticLink>
      </footer>
    </article>
  );
}
