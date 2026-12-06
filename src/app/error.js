"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Optionally log error for diagnostics
    console.error("Evolution Archive Runtime Exception:", error);
  }, [error]);

  return (
    <div className="fault-page-root">
      <section className="fault-container">
        {/* TELEMETRY BAR */}
        <div className="fault-meta-bar">
          <span className="meta-catalog-id">EXCEPTION // RUNTIME</span>
          <span className="meta-system-status">
            <span className="status-dot dormant" />
            SYSTEM FAULT DETECTED
          </span>
        </div>

        {/* HEADLINE */}
        <div className="fault-title-wrap">
          <div className="fault-eyebrow">RUNTIME INTERRUPTION</div>
          <h1 className="fault-title">
            <span>RUNTIME</span>
            <span className="outline">EXCEPTION.</span>
          </h1>
        </div>

        {/* ATMOSPHERIC EDITORIAL STATEMENT */}
        <div className="fault-lead-statement">
          <p>
            An unexpected interruption occurred during the execution of the
            client runtime environment. Archival coordinates and system state
            remain protected.
          </p>
        </div>

        {/* ARCHITECTURAL DIAGNOSTIC CARD */}
        <div className="fault-diagnostic-card">
          <div className="blueprint-tick tick-tl" aria-hidden="true">+</div>
          <div className="blueprint-tick tick-tr" aria-hidden="true">+</div>
          <div className="blueprint-tick tick-bl" aria-hidden="true">+</div>
          <div className="blueprint-tick tick-br" aria-hidden="true">+</div>

          <div className="diagnostic-header">
            <span className="diagnostic-tag">FAULT // 0x500_RUNTIME</span>
            <span className="diagnostic-badge">STATE: RECOVERABLE</span>
          </div>

          <div className="diagnostic-grid">
            <div className="diagnostic-item">
              <span className="diagnostic-label">ENVIRONMENT</span>
              <span className="diagnostic-val">CLIENT RUNTIME ECOSYSTEM</span>
            </div>
            <div className="diagnostic-item">
              <span className="diagnostic-label">INCIDENT ID</span>
              <span className="diagnostic-val">
                {error?.digest ? `DIGEST // ${error.digest}` : "LOCAL_INSTANCE_FAULT"}
              </span>
            </div>
            <div className="diagnostic-item">
              <span className="diagnostic-label">RECOVERY ACTION</span>
              <span className="diagnostic-val">REINITIALIZE APPLICATION STATE</span>
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="fault-actions-bar">
          <button
            type="button"
            onClick={() => reset()}
            className="fault-cta-primary"
          >
            <span>REINITIALIZE RUNTIME [RETRY]</span>
            <span className="cta-arrow">↺</span>
          </button>

          <Link href="/" className="fault-cta-secondary">
            <span>RETURN TO ORIGIN [HOME]</span>
            <span className="cta-arrow">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
