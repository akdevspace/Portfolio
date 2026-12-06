"use client";

import { useState } from "react";
import MagneticLink from "@/components/interface/MagneticLink";

export default function TransmissionBay({ config }) {
  const [copied, setCopied] = useState(false);
  const hasEmail = Boolean(config.primaryEmail);
  const displayAddress = hasEmail
    ? config.primaryEmail
    : config.emailPlaceholder;

  const handleCopy = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(config.primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Graceful fallback
    }
  };

  const mailtoUrl = hasEmail
    ? `mailto:${config.primaryEmail}?subject=${encodeURIComponent(
        config.defaultSubject
      )}`
    : null;

  return (
    <article
      className={`transmission-bay-card ${
        hasEmail ? "is-configured" : "is-latent"
      }`}
      data-transmission-reveal
      aria-label="Direct Electronic Mail Transmission Bay"
    >
      {/* CORNER BLUEPRINT TICKS */}
      <div className="blueprint-tick tick-tl">+</div>
      <div className="blueprint-tick tick-tr">+</div>
      <div className="blueprint-tick tick-bl">+</div>
      <div className="blueprint-tick tick-br">+</div>

      {/* HEADER HUD */}
      <div className="transmission-header-hud">
        <div className="hud-left">
          <span className="bay-badge">PRIMARY TRANSMISSION BAY</span>
          <span className="bay-protocol">PROTOCOL // DIRECT ELECTRONIC MAIL</span>
        </div>
        <div className="hud-right">
          <span className="transmission-status-indicator">
            <span
              className={`status-dot ${hasEmail ? "active" : "dormant"}`}
            />
            {hasEmail ? "ACTIVE CHANNEL" : "CHANNELS LATENT"}
          </span>
          <span className="bay-format">RFC 5322 MIME</span>
        </div>
      </div>

      {/* CENTRAL TRANSMISSION DISPLAY */}
      <div className="transmission-stage">
        <div className="transmission-eyebrow">
          <span>DESTINATION ADDRESS</span>
          <span className="eyebrow-divider" />
          <span>{hasEmail ? "VERIFIED NODE" : "AWAITING INGESTION"}</span>
        </div>

        <div className="transmission-address-display">
          <span
            className={`address-text ${
              hasEmail ? "address-active" : "address-placeholder"
            }`}
          >
            {displayAddress}
          </span>
        </div>

        <p className="transmission-annotation">
          {hasEmail
            ? "Direct electronic mail dispatch. Messages are delivered to the curator inbox."
            : "Direct communication channel awaiting destination address configuration in contact.js."}
        </p>

        {/* INTERACTIVE TRANSMISSION CONTROLS */}
        <div className="transmission-controls-group">
          {hasEmail ? (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="btn-transmission-copy"
                aria-label="Copy email address to clipboard"
                data-cursor="interactive"
              >
                <span>
                  {copied
                    ? "COPIED TO CLIPBOARD ✓"
                    : "COPY EMAIL TO CLIPBOARD"}
                </span>
                <span className="btn-glyph">{copied ? "✓" : "⎘"}</span>
              </button>

              <MagneticLink
                href={mailtoUrl}
                className="btn-transmission-launch"
                data-cursor="interactive"
              >
                <span>LAUNCH MAIL CLIENT</span>
                <span className="btn-arrow">↗</span>
              </MagneticLink>
            </>
          ) : (
            <>
              <div
                className="btn-transmission-disabled"
                aria-disabled="true"
                role="button"
                tabIndex={-1}
              >
                <span>COPY TO CLIPBOARD</span>
                <span className="disabled-tag">[INACTIVE · AWAITING INGESTION]</span>
              </div>

              <div
                className="btn-transmission-disabled"
                aria-disabled="true"
                role="button"
                tabIndex={-1}
              >
                <span>LAUNCH MAIL CLIENT</span>
                <span className="disabled-tag">[INACTIVE · AWAITING INGESTION]</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* FOOTER HUD */}
      <div className="transmission-footer-hud">
        <span>SECURITY: ENCRYPTED IN TRANSIT (TLS)</span>
        <span>NODE: CLIENT RUNTIME</span>
        <span>STATUS: {hasEmail ? "TRANSMISSION READY" : "AWAITING INPUT"}</span>
      </div>
    </article>
  );
}
