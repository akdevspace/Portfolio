"use client";

import Image from "next/image";

export default function FeaturedFrame({ frame, onOpenLightbox }) {
  const hasImage = Boolean(frame.src);

  const handleActivate = () => {
    if (hasImage && onOpenLightbox) {
      onOpenLightbox(frame);
    }
  };

  return (
    <article
      className={`featured-frame-card ${hasImage ? "has-image" : "is-placeholder"}`}
      data-featured-reveal
      onClick={handleActivate}
      onKeyDown={
        hasImage
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleActivate();
              }
            }
          : undefined
      }
      role={hasImage ? "button" : "region"}
      tabIndex={hasImage ? 0 : undefined}
      aria-label={
        hasImage
          ? `View featured photograph: ${frame.title}`
          : "Featured exhibition frame awaiting photograph"
      }
      data-cursor={hasImage ? "interactive" : undefined}
    >
      {/* FRAME HEADER HUD */}
      <div className="frame-meta-header">
        <div className="meta-header-left">
          <span className="frame-badge">CENTERPIECE EXHIBITION PLATE</span>
          <span className="frame-index-tag">{frame.index}</span>
        </div>
        <div className="meta-header-right">
          <span className="frame-status-tag">
            <span className={`status-dot ${hasImage ? "active" : "dormant"}`} />
            {hasImage ? "ACTIVE PHOTOGRAPH" : "AWAITING PHOTOGRAPH"}
          </span>
          <span className="frame-ratio-tag">{frame.ratioLabel}</span>
        </div>
      </div>

      {/* 16:9 CINEMATIC DISPLAY STAGE */}
      <div className="featured-canvas-stage">
        {/* CORNER BLUEPRINT REGISTRATION TICKS */}
        <div className="blueprint-tick tick-tl">+</div>
        <div className="blueprint-tick tick-tr">+</div>
        <div className="blueprint-tick tick-bl">+</div>
        <div className="blueprint-tick tick-br">+</div>

        {hasImage ? (
          <div className="featured-image-wrapper">
            <Image
              src={frame.src}
              alt={frame.title || "Featured Photograph"}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="featured-actual-image"
              priority
            />
            <div className="image-hover-scrim">
              <span>EXPAND IN DARKROOM ↗</span>
            </div>
          </div>
        ) : (
          <div className="featured-placeholder-blueprint">
            <div className="blueprint-focal-reticle">
              <span className="reticle-axis-x" />
              <span className="reticle-axis-y" />
              <div className="reticle-target-box" />
              <div className="reticle-inner-ring" />
            </div>

            <div className="blueprint-notice-block">
              <span className="blueprint-lead-tag">[ 16:9 CINEMATIC HERO COMPOSITION ]</span>
              <h3 className="blueprint-heading">AWAITING PHOTOGRAPH</h3>
              <p className="blueprint-caption">
                Reserved exhibition plate. Real photograph will automatically
                render when source is designated in photography.js.
              </p>
            </div>

            <div className="blueprint-guide-markers">
              <span>LATENT CANVAS</span>
              <span>16:9 PROPORTION</span>
              <span>GRID: ACTIVE</span>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER METADATA & EMPTY EXIF FIELDS */}
      <div className="frame-meta-footer">
        <div className="footer-title-block">
          <h2 className="frame-caption-title">{frame.title}</h2>
          <p className="frame-caption-text">{frame.caption}</p>
        </div>

        <div className="footer-exif-grid">
          <div className="exif-cell">
            <span className="exif-cell-label">FOCAL LENGTH</span>
            <span className="exif-cell-val">
              {frame.exif?.focalLength ? `${frame.exif.focalLength}mm` : "[ -- ]"}
            </span>
          </div>
          <div className="exif-cell">
            <span className="exif-cell-label">APERTURE</span>
            <span className="exif-cell-val">
              {frame.exif?.aperture ? `f/${frame.exif.aperture}` : "[ -- ]"}
            </span>
          </div>
          <div className="exif-cell">
            <span className="exif-cell-label">SHUTTER</span>
            <span className="exif-cell-val">
              {frame.exif?.shutterSpeed || "[ -- ]"}
            </span>
          </div>
          <div className="exif-cell">
            <span className="exif-cell-label">ISO</span>
            <span className="exif-cell-val">
              {frame.exif?.iso || "[ -- ]"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
