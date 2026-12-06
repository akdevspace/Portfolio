"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function PhotoMotion({ children, className }) {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // SECTION 001: EXHIBITION INTRO
        const introTimeline = gsap.timeline({
          defaults: {
            ease: "power4.out",
          },
        });

        introTimeline
          .from("[data-photo-meta]", {
            opacity: 0,
            y: -15,
            duration: 0.9,
          })
          .from(
            "[data-photo-title] span",
            {
              opacity: 0,
              y: 70,
              duration: 1.1,
              stagger: 0.15,
            },
            "-=0.4"
          )
          .from(
            "[data-photo-lead]",
            {
              opacity: 0,
              y: 25,
              duration: 0.9,
            },
            "-=0.5"
          )
          .from(
            "[data-photo-hud]",
            {
              opacity: 0,
              y: 20,
              duration: 0.8,
            },
            "-=0.4"
          );

        // SECTION 002: FEATURED CINEMATIC COMPOSITION
        gsap.from("[data-featured-reveal]", {
          opacity: 0,
          y: 45,
          duration: 1.1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".photo-featured-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 003: ASYMMETRIC GALLERY GRID
        gsap.from("[data-frame-reveal]", {
          opacity: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".photo-gallery-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 004: THEMES SECTION
        gsap.from("[data-themes-reveal]", {
          opacity: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".photo-themes-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 005: CLOSING SECTION
        gsap.from("[data-closing-reveal]", {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".photo-closing-section",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      return () => mm.revert();
    },
    { scope: container }
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
