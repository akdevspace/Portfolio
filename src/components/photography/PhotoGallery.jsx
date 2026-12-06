"use client";

import { useState } from "react";
import FeaturedFrame from "./FeaturedFrame";
import PhotoFrame from "./PhotoFrame";
import PhotoLightbox from "./PhotoLightbox";

export default function PhotoGallery({ frames }) {
  const [activeLightboxPhoto, setActiveLightboxPhoto] = useState(null);

  const featured = frames.find((f) => f.isFeatured) || frames[0];
  const galleryFrames = frames.filter((f) => !f.isFeatured);

  return (
    <>
      {/* SECTION 002: FEATURED CINEMATIC COMPOSITION */}
      <section className="photo-featured-section">
        <FeaturedFrame
          frame={featured}
          onOpenLightbox={setActiveLightboxPhoto}
        />
      </section>

      {/* SECTION 003: ASYMMETRIC PHOTOGRAPHIC ARCHIVE */}
      <section className="photo-gallery-section">
        <div className="photo-section-header" data-frame-reveal>
          <span className="section-index">[ 002 — EXHIBITION GALLERY ]</span>
          <span className="section-sub">
            ASYMMETRIC PROPORTIONAL FRAMES · 05 RESERVED BAYS
          </span>
        </div>

        <div className="photo-asymmetric-grid">
          {/* PAIR 1: VERTICAL 3:4 & SQUARE 1:1 */}
          {galleryFrames.length >= 2 && (
            <div className="photo-grid-row row-staggered">
              <div className="col-vertical">
                <PhotoFrame
                  frame={galleryFrames[0]}
                  onOpenLightbox={setActiveLightboxPhoto}
                  variant="tall"
                />
              </div>
              <div className="col-square">
                <PhotoFrame
                  frame={galleryFrames[1]}
                  onOpenLightbox={setActiveLightboxPhoto}
                  variant="square"
                />
              </div>
            </div>
          )}

          {/* PAIR 2: LANDSCAPE 4:3 & PANORAMA 16:9 */}
          {galleryFrames.length >= 4 && (
            <div className="photo-grid-row row-offset">
              <div className="col-landscape">
                <PhotoFrame
                  frame={galleryFrames[2]}
                  onOpenLightbox={setActiveLightboxPhoto}
                  variant="landscape"
                />
              </div>
              <div className="col-panorama">
                <PhotoFrame
                  frame={galleryFrames[3]}
                  onOpenLightbox={setActiveLightboxPhoto}
                  variant="panorama"
                />
              </div>
            </div>
          )}

          {/* SINGLE GROUNDING PLATE: 3:2 CLASSIC */}
          {galleryFrames.length >= 5 && (
            <div className="photo-grid-row row-grounding">
              <div className="col-full">
                <PhotoFrame
                  frame={galleryFrames[4]}
                  onOpenLightbox={setActiveLightboxPhoto}
                  variant="wide"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* RESTRAINED LIGHTBOX MODAL */}
      <PhotoLightbox
        activePhoto={activeLightboxPhoto}
        photos={frames}
        onClose={() => setActiveLightboxPhoto(null)}
        onNavigate={setActiveLightboxPhoto}
      />
    </>
  );
}
