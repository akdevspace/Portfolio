"use client";

import { useState, useRef, useTransition } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CATEGORIES, projects } from "@/data/projects";
import ProjectCardFeatured from "./ProjectCardFeatured";
import ReservedSlotCard from "./ReservedSlotCard";

export default function ArchiveGallery() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [isPending, startTransition] = useTransition();
  const galleryRef = useRef(null);

  // Filter items based on active category
  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "ALL") return true;
    if (activeCategory === "3D / INTERACTIVE") return !project.isReserved && project.category === "3D / INTERACTIVE";
    if (activeCategory === "RESERVED") return project.isReserved;
    return true;
  });

  const featuredProject = filteredProjects.find((p) => !p.isReserved);
  const reservedSlots = filteredProjects.filter((p) => p.isReserved);

  // Animate grid elements on mount and category switch
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-archive-item]",
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          }
        );
      });

      return () => mm.revert();
    },
    { dependencies: [activeCategory], scope: galleryRef }
  );

  const handleFilterChange = (categoryId) => {
    if (categoryId === activeCategory) return;
    startTransition(() => {
      setActiveCategory(categoryId);
    });
  };

  return (
    <div ref={galleryRef} className="archive-gallery-container">
      {/* CATEGORY FILTER BAR */}
      <nav className="archive-filter-bar" aria-label="Archive category filters">
        <span className="filter-lead-label">FILTER BY CLASSIFICATION:</span>
        <div className="filter-pill-group">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleFilterChange(cat.id)}
                className={`filter-pill ${isActive ? "active" : ""}`}
                aria-pressed={isActive}
              >
                <span className="pill-bracket">{isActive ? "[" : ""}</span>
                <span className="pill-label">{cat.label}</span>
                <span className="pill-count">({cat.count})</span>
                <span className="pill-bracket">{isActive ? "]" : ""}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ASYMMETRIC EDITORIAL EXHIBITION GRID */}
      <div className="archive-asymmetric-grid">
        {/* 1. MARQUEE FEATURED CENTERPIECE (GENESIS OBJECT) */}
        {featuredProject && (
          <div className="grid-span-full">
            <ProjectCardFeatured project={featuredProject} />
          </div>
        )}

        {/* 2. ASYMMETRIC STAGGERED BAYS (RESERVED SLOTS 002 & 003) */}
        {reservedSlots.length >= 2 && (
          <div className="grid-asymmetric-split">
            <div className="split-column-primary">
              <ReservedSlotCard slot={reservedSlots[0]} variant="tall" />
            </div>
            <div className="split-column-secondary">
              <ReservedSlotCard slot={reservedSlots[1]} variant="compact" />
            </div>
          </div>
        )}

        {/* 3. WIDE HORIZONTAL BLUEPRINT BAY (RESERVED SLOT 004) */}
        {reservedSlots.length >= 3 && (
          <div className="grid-span-full">
            <ReservedSlotCard slot={reservedSlots[2]} variant="wide" />
          </div>
        )}

        {/* SINGLE RESERVED SLOT FALLBACK IF ONLY 1 MATCHES */}
        {reservedSlots.length === 1 && (
          <div className="grid-span-full">
            <ReservedSlotCard slot={reservedSlots[0]} variant="wide" />
          </div>
        )}
      </div>
    </div>
  );
}
