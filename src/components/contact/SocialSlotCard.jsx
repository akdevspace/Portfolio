"use client";

import MagneticLink from "@/components/interface/MagneticLink";

export default function SocialSlotCard({ slot }) {
  const isConfigured = Boolean(slot.url);

  if (isConfigured) {
    return (
      <MagneticLink
        href={slot.url}
        target="_blank"
        rel="noopener noreferrer"
        className="social-slot-card is-active"
        data-social-reveal
      >
        <div className="blueprint-tick tick-tl">+</div>
        <div className="blueprint-tick tick-tr">+</div>
        <div className="blueprint-tick tick-bl">+</div>
        <div className="blueprint-tick tick-br">+</div>

        <div className="slot-header">
          <span className="slot-index">{slot.index}</span>
          <span className="slot-status-active">
            <span className="status-dot active" />
            CONNECTED
          </span>
        </div>

        <div className="slot-body">
          <h3 className="slot-platform">{slot.platform}</h3>
          <p className="slot-domain">{slot.domain}</p>
        </div>

        <div className="slot-footer">
          <span className="slot-action-prompt">VISIT PUBLIC PROFILE ↗</span>
        </div>
      </MagneticLink>
    );
  }

  return (
    <div
      className="social-slot-card is-reserved"
      data-social-reveal
      role="region"
      aria-label={`Reserved Social Coordinate: ${slot.platform}`}
    >
      <div className="blueprint-tick tick-tl">+</div>
      <div className="blueprint-tick tick-tr">+</div>
      <div className="blueprint-tick tick-bl">+</div>
      <div className="blueprint-tick tick-br">+</div>

      <div className="slot-header">
        <span className="slot-index">{slot.index}</span>
        <span className="slot-status-latent">
          <span className="status-dot dormant" />
          AWAITING PROFILE URL
        </span>
      </div>

      <div className="slot-body">
        <h3 className="slot-platform">{slot.platform}</h3>
        <p className="slot-domain">{slot.domain}</p>
        <div className="slot-blueprint-box">
          <div className="blueprint-reticle-minimal">
            <span className="reticle-line-h" />
            <span className="reticle-line-v" />
          </div>
          <span className="slot-reserved-stamp">
            [SLOT RESERVED // UNALLOCATED]
          </span>
        </div>
      </div>

      <div className="slot-footer">
        <span className="slot-notice">NON-CLICKABLE // ZERO FABRICATED DATA</span>
        <span className="slot-status-badge">LATENT</span>
      </div>
    </div>
  );
}
