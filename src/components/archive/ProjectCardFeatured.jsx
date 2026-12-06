"use client";

import Link from "next/link";
import MagneticLink from "@/components/interface/MagneticLink";

export default function ProjectCardFeatured({ project }) {
  return (
    <article className="archive-card-featured" data-archive-item>
      {/* TOP METADATA HUD */}
      <div className="card-featured-meta-top">
        <div className="meta-left">
          <span className="featured-badge">FEATURED CENTERPIECE</span>
          <span className="artifact-index">{project.index}</span>
        </div>
        <div className="meta-right">
          <span className="status-indicator">
            <span className="status-dot" />
            {project.status}
          </span>
          <span className="artifact-category">{project.category} · {project.year}</span>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="card-featured-body">
        <div className="card-featured-info">
          <div className="featured-eyebrow">
            <span>ARTIFACT DOSSIER</span>
            <span className="eyebrow-divider" />
            <span>LABORATORY 001</span>
          </div>

          <h2 className="featured-title">
            <span>GENESIS</span>
            <span className="outline">OBJECT.</span>
          </h2>

          <p className="featured-desc">{project.summary}</p>

          {/* VERIFIED CODEBASE METRICS */}
          <div className="featured-telemetry-grid">
            <div className="telemetry-item">
              <span className="telemetry-label">PARTICLES</span>
              <span className="telemetry-val">{project.technicalFacts.particleCount}</span>
            </div>
            <div className="telemetry-item">
              <span className="telemetry-label">GEOMETRY</span>
              <span className="telemetry-val">3 Torus + Core</span>
            </div>
            <div className="telemetry-item">
              <span className="telemetry-label">PERFORMANCE</span>
              <span className="telemetry-val">{project.technicalFacts.frameRate}</span>
            </div>
            <div className="telemetry-item">
              <span className="telemetry-label">CHOREOGRAPHY</span>
              <span className="telemetry-val">300vh Scrub</span>
            </div>
          </div>

          {/* TECH STACK CHIPS */}
          <div className="featured-tech-chips">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>

          {/* DUAL ACTION BUTTONS */}
          <div className="featured-actions">
            <MagneticLink href={project.labUrl} className="btn-primary-lab">
              <span>INITIALIZE 3D LAB</span>
              <span className="btn-arrow">↗</span>
            </MagneticLink>

            <MagneticLink href={project.dossierUrl} className="btn-secondary-dossier">
              <span>VIEW DOSSIER</span>
              <span className="btn-arrow">↗</span>
            </MagneticLink>
          </div>
        </div>

        {/* INTERACTIVE SCHEMATIC VITRINE */}
        <div className="card-featured-visual">
          <Link href={project.labUrl} className="schematic-interactive-wrap" data-cursor="interactive" aria-label="Enter Genesis 3D Laboratory">
            <div className="schematic-hud-header">
              <span>SYS // EXP-001</span>
              <span>RENDER: WEBGL (R187)</span>
            </div>

            <div className="schematic-canvas-stage">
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

            <div className="schematic-hud-footer">
              <span>COORDS: 0.00 / 0.00 / 7.00</span>
              <span className="launch-prompt">LAUNCH 3D SPACE ↗</span>
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
