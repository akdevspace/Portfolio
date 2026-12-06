"use client";

import Image from "next/image";

export default function PhotoFrame({ frame, onOpenLightbox, variant = "default" }) {
  const hasImage = Boolean(frame.src);

  const handleActivate = () => {
    if (hasImage && onOpenLightbox) {
      onOpenLightbox(frame);
    }
  };

  return (
    <div
      className={`photo-frame-card variant-${variant} ${
        hasImage ? "has-image" : "is-placeholder"
      }`}
      data-frame-reveal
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
          ? `View photograph: ${frame.title}`
          : `Reserved exhibition frame ${frame.index}`
      }
      data-cursor={hasImage ? "interactive" : undefined}
    >
      {/* FRAME TOP HUD */}
      <div className="frame-meta-header">
        <div className="meta-header-left">
          <span className="frame-index-tag">{frame.index}</span>
          <span className="frame-ratio-tag">{frame.ratioLabel}</span>
        </div>
        <div className="meta-header-right">
          <span className="frame-status-tag">
            <span className={`status-dot ${hasImage ? "active" : "dormant"}`} />
            {hasImage ? "ACTIVE" : "RESERVED"}
          </span>
        </div>
      </div>

      {/* DISPLAY CANVAS WITH PROPORTIONAL RATIO */}
      <div
        className="frame-canvas-stage"
        style={{ aspectRatio: frame.aspectRatio.replace(" / ", "/") }}
      >
        {/* CORNER BLUEPRINT REGISTRATION TICKS */}
        <div className="blueprint-tick tick-tl">+</div>
        <div className="blueprint-tick tick-tr">+</div>
        <div className="blueprint-tick tick-bl">+</div>
        <div className="blueprint-tick tick-br">+</div>

        {hasImage ? (
          <div className="frame-image-wrapper">
            <Image
              src={frame.src}
              alt={frame.title || "Exhibition Photograph"}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="frame-actual-image"
            />
            <div className="image-hover-scrim">
              <span>EXPAND IN DARKROOM ↗</span>
            </div>
          </div>
        ) : (
          <div className="frame-placeholder-blueprint">
            <div className="blueprint-reticle-minimal">
              <span className="reticle-line-h" />
              <span className="reticle-line-v" />
              <div className="reticle-center-box" />
            </div>

            <div className="blueprint-info-center">
              <span className="blueprint-tag">AWAITING PHOTOGRAPH</span>
              <span className="blueprint-sub">{frame.ratioLabel}</span>
            </div>

            <div className="blueprint-hud-corners">
              <span>GRID // {frame.id}</span>
              <span>UNALLOCATED</span>
            </div>
          </div>
        )}
      </div>

      {/* CAPTION & EXIF FOOTER */}
      <div className="frame-meta-footer">
        <div className="footer-title-block">
          <h3 className="frame-caption-title">{frame.title}</h3>
          <p className="frame-caption-text">{frame.caption}</p>
        </div>

        <div className="footer-exif-row">
          <span>
            FOCAL: {frame.exif?.focalLength ? `${frame.exif.focalLength}mm` : "[ -- ]"}
          </span>
          <span>•</span>
          <span>
            APERTURE: {frame.exif?.aperture ? `f/${frame.exif.aperture}` : "[ -- ]"}
          </span>
          <span>•</span>
          <span>
            SHUTTER: {frame.exif?.shutterSpeed || "[ -- ]"}
          </span>
          <span>•</span>
          <span>
            ISO: {frame.exif?.iso || "[ -- ]"}
          </span>
        </div>
      </div>
    </div>
  );
}
