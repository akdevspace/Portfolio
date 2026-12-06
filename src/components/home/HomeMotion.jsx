"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HomeMotion({ children, className }) {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // HERO ENTRANCE TIMELINE

        const heroTimeline = gsap.timeline({
          defaults: {
            ease: "power4.out",
          },
        });

        heroTimeline
          .from("[data-hero-meta]", {
            opacity: 0,
            y: -15,
            duration: 1,
          })
          .from(
            "[data-hero-eyebrow]",
            {
              opacity: 0,
              x: -30,
              duration: 0.8,
            },
            "-=0.5"
          )
          .from(
            "[data-hero-title] span",
            {
              opacity: 0,
              y: 100,
              duration: 1.2,
              stagger: 0.2,
            },
            "-=0.3"
          )
          .from(
            "[data-hero-description]",
            {
              opacity: 0,
              y: 25,
              duration: 1,
            },
            "-=0.5"
          )
          .from(
            "[data-hero-bottom]",
            {
              opacity: 0,
              y: 15,
              duration: 0.8,
            },
            "-=0.4"
          );

        // SCROLL REVEALS

        gsap.from("[data-intro-reveal]", {
          opacity: 0,
          y: 60,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".intro-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from("[data-lab-reveal]", {
          opacity: 0,
          y: 55,
          duration: 1.1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".lab-teaser-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from("[data-archive-reveal]", {
          opacity: 0,
          y: 50,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".archive-preview",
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