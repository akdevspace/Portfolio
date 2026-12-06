"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ContactMotion({ children, className }) {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // SECTION 001: INTRO TIMELINE
        const introTimeline = gsap.timeline({
          defaults: {
            ease: "power4.out",
          },
        });

        introTimeline
          .from("[data-contact-meta]", {
            opacity: 0,
            y: -15,
            duration: 0.9,
          })
          .from(
            "[data-contact-title] span",
            {
              opacity: 0,
              y: 70,
              duration: 1.1,
              stagger: 0.15,
            },
            "-=0.4"
          )
          .from(
            "[data-contact-lead]",
            {
              opacity: 0,
              y: 25,
              duration: 0.9,
            },
            "-=0.5"
          )
          .from(
            "[data-contact-hud]",
            {
              opacity: 0,
              y: 20,
              duration: 0.8,
            },
            "-=0.4"
          );

        // SECTION 002: TRANSMISSION BAY REVEAL
        gsap.from("[data-transmission-reveal]", {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-transmission-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 003: SOCIAL COORDINATES REVEAL
        gsap.from("[data-social-reveal]", {
          opacity: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-social-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 004: AVAILABILITY REVEAL
        gsap.from("[data-availability-reveal]", {
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-availability-section",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        // SECTION 005: CLOSING & ARCHIVAL CONTINUUM REVEAL
        gsap.from("[data-closing-reveal]", {
          opacity: 0,
          y: 40,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-closing-section",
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
