"use client";

export default function ReservedSlotCard({ slot, variant = "default" }) {
  return (
    <div
      className={`archive-card-reserved variant-${variant}`}
      data-archive-item
      role="region"
      aria-label={`Reserved Archival Slot ${slot.index}`}
    >
      {/* CORNER BLUEPRINT TICKS */}
      <div className="blueprint-tick tick-tl">+</div>
      <div className="blueprint-tick tick-tr">+</div>
      <div className="blueprint-tick tick-bl">+</div>
      <div className="blueprint-tick tick-br">+</div>

      {/* HEADER TELEMETRY */}
      <div className="reserved-header">
        <div className="reserved-index-wrap">
          <span className="reserved-slot-tag">{slot.index}</span>
          <span className="reserved-domain">TAG: {slot.intendedDomain}</span>
        </div>
        <div className="reserved-status-badge">
          <span className="reserved-pulse" />
          <span>AWAITING INGESTION</span>
        </div>
      </div>

      {/* BLUEPRINT SCHEMATIC BODY */}
      <div className="reserved-body">
        <div className="blueprint-grid-canvas">
          <div className="blueprint-crosshair-center">
            <span className="crosshair-axis-x" />
            <span className="crosshair-axis-y" />
            <div className="blueprint-bounding-box" />
          </div>
          <div className="blueprint-coordinates">
            <span>BAY {"//"} {slot.id}</span>
            <span>GRID: LATENT</span>
          </div>
        </div>

        <div className="reserved-content">
          <h3 className="reserved-title">{slot.title}</h3>
          <p className="reserved-desc">{slot.summary}</p>
        </div>
      </div>

      {/* FOOTER NOTICE */}
      <div className="reserved-footer">
        <span className="reserved-notice">
          STATUS: RESERVED ARCHIVAL BAY · ZERO FABRICATED DATA
        </span>
        <span className="reserved-action-disclaimer">UNAVAILABLE</span>
      </div>
    </div>
  );
}
