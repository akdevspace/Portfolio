"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";

export default function PhotoLightbox({
  activePhoto,
  photos,
  onClose,
  onNavigate,
}) {
  // Filter only actual photos that have src
  const availablePhotos = photos.filter((p) => p.src !== null);
  const currentIndex = availablePhotos.findIndex(
    (p) => p.id === activePhoto?.id
  );

  const handleNext = useCallback(() => {
    if (availablePhotos.length <= 1) return;
    const nextIdx = (currentIndex + 1) % availablePhotos.length;
    onNavigate(availablePhotos[nextIdx]);
  }, [availablePhotos, currentIndex, onNavigate]);

  const handlePrev = useCallback(() => {
    if (availablePhotos.length <= 1) return;
    const prevIdx =
      (currentIndex - 1 + availablePhotos.length) % availablePhotos.length;
    onNavigate(availablePhotos[prevIdx]);
  }, [availablePhotos, currentIndex, onNavigate]);

  useEffect(() => {
    if (!activePhoto) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePhoto, handleNext, handlePrev, onClose]);

  if (!activePhoto || !activePhoto.src) return null;

  return (
    <div
      className="darkroom-lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Visual exhibition viewer: ${activePhoto.title}`}
    >
      <div
        className="darkroom-lightbox-stage"
        onClick={(e) => e.stopPropagation()}
      >
        {/* LIGHTBOX HEADER HUD */}
        <div className="lightbox-hud-bar">
          <div className="lightbox-hud-left">
            <span className="lightbox-frame-index">{activePhoto.index}</span>
            <span className="lightbox-hud-divider" />
            <span className="lightbox-ratio-tag">{activePhoto.ratioLabel}</span>
          </div>

          <div className="lightbox-hud-right">
            <span className="lightbox-counter">
              {currentIndex + 1} / {availablePhotos.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="lightbox-close-btn"
              aria-label="Close visual exhibition viewer"
            >
              <span>[ESC // CLOSE]</span>
            </button>
          </div>
        </div>

        {/* IMAGE DISPLAY CONTAINER */}
        <div className="lightbox-image-container">
          {availablePhotos.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className="lightbox-nav-btn btn-prev"
              aria-label="Previous photograph"
            >
              <span>←</span>
            </button>
          )}

          <div className="lightbox-image-frame">
            <Image
              src={activePhoto.src}
              alt={activePhoto.title || activePhoto.caption || "Photograph"}
              fill
              sizes="90vw"
              className="lightbox-img"
              priority
            />
          </div>

          {availablePhotos.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="lightbox-nav-btn btn-next"
              aria-label="Next photograph"
            >
              <span>→</span>
            </button>
          )}
        </div>

        {/* LIGHTBOX FOOTER CAPTION & EXIF */}
        <div className="lightbox-footer-hud">
          <div className="lightbox-caption-block">
            <h3 className="lightbox-title">{activePhoto.title}</h3>
            {activePhoto.caption && (
              <p className="lightbox-caption">{activePhoto.caption}</p>
            )}
          </div>

          <div className="lightbox-exif-block">
            <div className="exif-unit">
              <span className="exif-label">FOCAL</span>
              <span className="exif-val">
                {activePhoto.exif?.focalLength || "[ -- ]"}
              </span>
            </div>
            <div className="exif-unit">
              <span className="exif-label">APERTURE</span>
              <span className="exif-val">
                {activePhoto.exif?.aperture || "[ -- ]"}
              </span>
            </div>
            <div className="exif-unit">
              <span className="exif-label">SHUTTER</span>
              <span className="exif-val">
                {activePhoto.exif?.shutterSpeed || "[ -- ]"}
              </span>
            </div>
            <div className="exif-unit">
              <span className="exif-label">ISO</span>
              <span className="exif-val">
                {activePhoto.exif?.iso || "[ -- ]"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
