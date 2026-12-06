import MagneticLink from "@/components/interface/MagneticLink";

export const metadata = {
  title: "Artifact Not Found (404)",
  description:
    "The requested coordinate or archival dossier does not exist within the Evolution Archive catalog.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="fault-page-root">
      <section className="fault-container">
        {/* TELEMETRY BAR */}
        <div className="fault-meta-bar">
          <span className="meta-catalog-id">ERROR // 404</span>
          <span className="meta-system-status">
            <span className="status-dot dormant" />
            COORDINATES UNRESOLVED
          </span>
        </div>

        {/* HEADLINE */}
        <div className="fault-title-wrap">
          <div className="fault-eyebrow">ARCHIVAL DISCONNECT</div>
          <h1 className="fault-title">
            <span>ARTIFACT</span>
            <span className="outline">NOT FOUND.</span>
          </h1>
        </div>

        {/* ATMOSPHERIC EDITORIAL STATEMENT */}
        <div className="fault-lead-statement">
          <p>
            The requested coordinate, archival dossier, or exhibition bay does
            not exist within this living record. The artifact may have been
            relocated, reclassified, or has yet to emerge into form.
          </p>
        </div>

        {/* ARCHITECTURAL DIAGNOSTIC CARD */}
        <div className="fault-diagnostic-card">
          <div className="blueprint-tick tick-tl" aria-hidden="true">+</div>
          <div className="blueprint-tick tick-tr" aria-hidden="true">+</div>
          <div className="blueprint-tick tick-bl" aria-hidden="true">+</div>
          <div className="blueprint-tick tick-br" aria-hidden="true">+</div>

          <div className="diagnostic-header">
            <span className="diagnostic-tag">DIAGNOSTIC // 0x404</span>
            <span className="diagnostic-badge">STATUS: VOID</span>
          </div>

          <div className="diagnostic-grid">
            <div className="diagnostic-item">
              <span className="diagnostic-label">REQUEST STATE</span>
              <span className="diagnostic-val">TARGET UNINDEXED</span>
            </div>
            <div className="diagnostic-item">
              <span className="diagnostic-label">PROTOCOL</span>
              <span className="diagnostic-val">SECURE ARCHIVAL TRAVERSAL</span>
            </div>
            <div className="diagnostic-item">
              <span className="diagnostic-label">RECOVERY VECTOR</span>
              <span className="diagnostic-val">RETURN TO INDEX</span>
            </div>
          </div>
        </div>

        {/* ACTION LINKS */}
        <div className="fault-actions-bar">
          <MagneticLink href="/archive" className="fault-cta-primary">
            <span>RETURN TO ARCHIVE</span>
            <span className="cta-arrow">↗</span>
          </MagneticLink>

          <MagneticLink href="/" className="fault-cta-secondary">
            <span>RETURN TO ORIGIN [HOME]</span>
            <span className="cta-arrow">↗</span>
          </MagneticLink>
        </div>
      </section>
    </div>
  );
}
