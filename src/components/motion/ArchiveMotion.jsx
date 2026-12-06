"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function ArchiveMotion({ children, className }) {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // EDITORIAL HEADER ENTRANCE TIMELINE
        const headerTimeline = gsap.timeline({
          defaults: {
            ease: "power4.out",
          },
        });

        headerTimeline
          .from("[data-archive-meta]", {
            opacity: 0,
            y: -15,
            duration: 0.9,
          })
          .from(
            "[data-archive-title] span",
            {
              opacity: 0,
              y: 70,
              duration: 1.1,
              stagger: 0.15,
            },
            "-=0.4"
          )
          .from(
            "[data-archive-lead]",
            {
              opacity: 0,
              y: 25,
              duration: 0.9,
            },
            "-=0.5"
          )
          .from(
            "[data-archive-hud]",
            {
              opacity: 0,
              y: 20,
              duration: 0.8,
            },
            "-=0.4"
          );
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
