"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AboutMotion({ children, className }) {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // SECTION 001: IDENTITY ENTRANCE TIMELINE
        const identityTimeline = gsap.timeline({
          defaults: {
            ease: "power4.out",
          },
        });

        identityTimeline
          .from("[data-identity-meta]", {
            opacity: 0,
            y: -15,
            duration: 0.9,
          })
          .from(
            "[data-identity-title] span",
            {
              opacity: 0,
              y: 70,
              duration: 1.1,
              stagger: 0.15,
            },
            "-=0.4"
          )
          .from(
            "[data-identity-lead]",
            {
              opacity: 0,
              y: 25,
              duration: 0.9,
            },
            "-=0.5"
          )
          .from(
            "[data-identity-hud]",
            {
              opacity: 0,
              y: 20,
              duration: 0.8,
            },
            "-=0.4"
          );

        // SECTION 002: MANIFESTO SCROLL REVEAL
        gsap.from("[data-manifesto-reveal]", {
          opacity: 0,
          y: 45,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-manifesto-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 003: JOURNEY TIMELINE REVEAL
        gsap.from("[data-journey-reveal]", {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-journey-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 004: DISCIPLINES MATRIX REVEAL
        gsap.from("[data-disciplines-reveal]", {
          opacity: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-disciplines-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 005: CURRENT STATE REVEAL
        gsap.from("[data-current-reveal]", {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-current-section",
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
