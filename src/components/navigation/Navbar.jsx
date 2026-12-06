"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { number: "01", label: "HOME", href: "/" },
  { number: "02", label: "PROJECTS", href: "/archive" },
  { number: "03", label: "PHOTOGRAPHY", href: "/photography" },
  { number: "04", label: "ABOUT", href: "/about" },
  { number: "05", label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const detailsRef = useRef(null);

  // Automatically collapse mobile navigation on route change
  useEffect(() => {
    if (detailsRef.current && detailsRef.current.open) {
      detailsRef.current.removeAttribute("open");
    }
  }, [pathname]);

  const handleMobileLinkClick = () => {
    if (detailsRef.current && detailsRef.current.open) {
      detailsRef.current.removeAttribute("open");
    }
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="navbar">
      <Link href="/" className="brand">
        <span className="brand-mark">EA.</span>
        <span className="brand-name">EVOLUTION ARCHIVE</span>
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.number}
              href={item.href}
              className={`nav-link ${active ? "active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="nav-number">{item.number}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <span className="nav-status">
        <span className="status-dot" />
        AVAILABLE FOR EXPLORATION
      </span>

      <details ref={detailsRef} className="mobile-nav">
        <summary aria-label="Open navigation menu">
          <span />
          <span />
        </summary>

        <nav aria-label="Mobile navigation">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.number}
                href={item.href}
                className={active ? "active" : ""}
                aria-current={active ? "page" : undefined}
                onClick={handleMobileLinkClick}
              >
                <span>{item.number}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </details>
    </header>
  );
}
