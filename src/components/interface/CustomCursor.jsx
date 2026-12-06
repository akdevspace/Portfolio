"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const cursor = cursorRef.current;
        const dot = dotRef.current;

        if (!cursor || !dot) return;

        document.body.classList.add("custom-cursor-enabled");

        gsap.set([cursor, dot], {
          x: -100,
          y: -100,
        });

        const moveCursorX = gsap.quickTo(cursor, "x", {
          duration: 0.35,
          ease: "power3.out",
        });

        const moveCursorY = gsap.quickTo(cursor, "y", {
          duration: 0.35,
          ease: "power3.out",
        });

        const moveDotX = gsap.quickTo(dot, "x", {
          duration: 0.12,
          ease: "power2.out",
        });

        const moveDotY = gsap.quickTo(dot, "y", {
          duration: 0.12,
          ease: "power2.out",
        });

        const handleMove = (event) => {
          moveCursorX(event.clientX);
          moveCursorY(event.clientY);

          moveDotX(event.clientX);
          moveDotY(event.clientY);
        };

        const handleHover = (event) => {
          const interactive = event.target.closest(
            "a, button, [data-cursor='interactive']",
          );

          gsap.to(cursor, {
            scale: interactive ? 1.6 : 1,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        const handleLeave = () => {
          gsap.to([cursor, dot], {
            opacity: 0,
            duration: 0.2,
          });
        };

        const handleEnter = () => {
          gsap.to([cursor, dot], {
            opacity: 1,
            duration: 0.2,
          });
        };

        window.addEventListener("pointermove", handleMove);
        document.addEventListener("pointerover", handleHover);
        document.addEventListener("pointerdown", handleHover);
        document.documentElement.addEventListener("mouseleave", handleLeave);
        document.documentElement.addEventListener("mouseenter", handleEnter);

        return () => {
          window.removeEventListener("pointermove", handleMove);
          document.removeEventListener("pointerover", handleHover);
          document.removeEventListener("pointerdown", handleHover);
          document.documentElement.removeEventListener(
            "mouseleave",
            handleLeave,
          );
          document.documentElement.removeEventListener(
            "mouseenter",
            handleEnter,
          );

          document.body.classList.remove("custom-cursor-enabled");
        };
      },
    );

    return () => mm.revert();
  });

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </>
  );
}
