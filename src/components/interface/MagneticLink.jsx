"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function MagneticLink({
  href,
  className,
  children,
  ...restProps
}) {
  const linkRef = useRef(null);

  useGSAP(
    () => {
      const element = linkRef.current;

      if (!element) return;

      const handleMove = (event) => {
        if (event.pointerType !== "mouse") return;

        const rect = element.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        gsap.to(element, {
          x: x * 0.08,
          y: y * 0.08,
          duration: 0.4,
          ease: "power3.out",
        });
      };

      const handleLeave = () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "elastic.out(1, 0.4)",
        });
      };

      element.addEventListener("pointermove", handleMove);
      element.addEventListener("pointerleave", handleLeave);

      return () => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", handleLeave);
        gsap.killTweensOf(element);
      };
    },
    { scope: linkRef },
  );

  return (
    <Link ref={linkRef} href={href} className={className} {...restProps}>
      {children}
    </Link>
  );
}
