import ContactMotion from "@/components/contact/ContactMotion";
import TransmissionBay from "@/components/contact/TransmissionBay";
import SocialSlotCard from "@/components/contact/SocialSlotCard";
import MagneticLink from "@/components/interface/MagneticLink";
import { CONTACT_TELEMETRY, contactConfig } from "@/data/contact";

export const metadata = {
  title: "Contact & Communication",
  description:
    "Direct electronic communication interface, social coordinates, and archival continuum for Evolution Archive.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Communication — Evolution Archive",
    description:
      "Direct electronic communication interface, social coordinates, and archival continuum for Evolution Archive.",
    url: "/contact",
  },
  twitter: {
    title: "Contact & Communication — Evolution Archive",
    description:
      "Direct electronic communication interface, social coordinates, and archival continuum for Evolution Archive.",
  },
};

export default function ContactPage() {
  return (
    <ContactMotion className="contact-page-root">
      {/* SECTION 001: INTRODUCTION & TELEMETRY */}
      <header className="contact-header-section">
        <div className="contact-meta-bar" data-contact-meta>
          <span className="meta-catalog-id">{CONTACT_TELEMETRY.catalogId}</span>
          <span className="meta-system-status">
            <span className="status-dot dormant" />
            STATUS: {CONTACT_TELEMETRY.status}
          </span>
        </div>

        <div className="contact-title-wrap">
          <div className="contact-eyebrow" data-contact-meta>
            COMMUNICATION INTERFACE & DIRECT NODES
          </div>
          <h1 className="contact-title" data-contact-title>
            <span>LET&apos;S</span>
            <span className="outline">CONNECT.</span>
          </h1>
        </div>

        <div className="contact-lead-statement" data-contact-lead>
          <p>
            An open channel for architectural discourse, technical inquiries,
            creative dialogue, and constructive critique. Communications are
            received directly without intermediate algorithmic routing.
          </p>
        </div>

        {/* FACTUAL TELEMETRY HUD */}
        <div className="contact-telemetry-hud" data-contact-hud>
          <div className="contact-hud-item">
            <span className="hud-label">CHANNEL PROTOCOL</span>
            <span className="hud-val">{CONTACT_TELEMETRY.channelProtocol}</span>
            <span className="hud-sub">SECURE DIRECT LINE</span>
          </div>

          <div className="contact-hud-divider" />

          <div className="contact-hud-item">
            <span className="hud-label">FORMAT SPECIFICATION</span>
            <span className="hud-val">{CONTACT_TELEMETRY.formatSpec}</span>
            <span className="hud-sub">STANDARD ENCODING</span>
          </div>

          <div className="contact-hud-divider" />

          <div className="contact-hud-item">
            <span className="hud-label">INTERFACE STATE</span>
            <span className="hud-val">AWAITING INGESTION</span>
            <span className="hud-sub">{CONTACT_TELEMETRY.catalogId}</span>
          </div>
        </div>
      </header>

      {/* SECTION 002: PRIMARY COMMUNICATION (TRANSMISSION BAY) */}
      <section className="contact-transmission-section">
        <div className="contact-section-header" data-transmission-reveal>
          <span className="section-index">[ 001 — PRIMARY TRANSMISSION BAY ]</span>
          <span className="section-sub">DIRECT ELECTRONIC MAIL</span>
        </div>

        <TransmissionBay config={contactConfig} />
      </section>

      {/* SECTION 003: SOCIAL COORDINATES */}
      <section className="contact-social-section">
        <div className="contact-section-header" data-social-reveal>
          <span className="section-index">[ 002 — SOCIAL COORDINATES ]</span>
          <span className="section-sub">
            PUBLIC NETWORK NODES · 04 RESERVED SLOTS
          </span>
        </div>

        <div className="social-slots-grid">
          {contactConfig.socialCoordinates.map((slot) => (
            <SocialSlotCard key={slot.id} slot={slot} />
          ))}
        </div>
      </section>

      {/* SECTION 004: CURRENT AVAILABILITY & CAPACITY */}
      <section className="contact-availability-section">
        <div className="contact-section-header" data-availability-reveal>
          <span className="section-index">[ 003 — CAPACITY TELEMETRY ]</span>
          <span className="section-sub">STATUS SPECIFICATION</span>
        </div>

        <div className="availability-card" data-availability-reveal>
          <div className="blueprint-tick tick-tl">+</div>
          <div className="blueprint-tick tick-tr">+</div>
          <div className="blueprint-tick tick-bl">+</div>
          <div className="blueprint-tick tick-br">+</div>

          <div className="availability-header">
            <span className="availability-tag">
              <span className="status-dot dormant" />
              {contactConfig.availability.label}
            </span>
            <span className="availability-system">SPECIFICATION // LATENT</span>
          </div>

          <div className="availability-body">
            <h3 className="availability-headline">
              Engagement Capacity: Unconfirmed
            </h3>
            <p className="availability-desc">
              {contactConfig.availability.description}
            </p>
          </div>

          <div className="availability-footer">
            <span>TERMS: SELECTIVE ADVISORY</span>
            <span>ZERO COMMITMENT ASSUMPTIONS</span>
          </div>
        </div>
      </section>

      {/* SECTION 005: ARCHIVAL CONTINUUM & CROSS-NAVIGATION */}
      <section className="contact-closing-section">
        <div className="contact-section-header" data-closing-reveal>
          <span className="section-index">[ 004 — ARCHIVAL CONTINUUM ]</span>
          <span className="section-sub">RETURN COORDINATES</span>
        </div>

        <div className="closing-content-body" data-closing-reveal>
          <h2 className="closing-statement-heading">
            The archive is connected across all dimensions.
            <span> Explore the work, perspectives, and creator profile.</span>
          </h2>

          <p className="closing-statement-desc">
            Return to any curated exhibition within Evolution Archive to inspect
            the living record of experiments and visual studies.
          </p>

          {/* THREE CROSS-NAVIGATION CARDS */}
          <div className="contact-continuum-grid">
            <MagneticLink href="/photography" className="continuum-nav-card">
              <div className="nav-card-hud">
                <span>CATALOG 002</span>
                <span>VISUAL EXHIBITION</span>
              </div>
              <h3 className="nav-card-title">PHOTOGRAPHY</h3>
              <p className="nav-card-sub">
                Explore architectural perspectives, light studies, and reserved
                exhibition plates.
              </p>
              <span className="nav-card-link">ENTER EXHIBITION ↗</span>
            </MagneticLink>

            <MagneticLink href="/archive" className="continuum-nav-card">
              <div className="nav-card-hud">
                <span>CATALOG 003</span>
                <span>PROJECT ARCHIVE</span>
              </div>
              <h3 className="nav-card-title">PROJECT ARCHIVE</h3>
              <p className="nav-card-sub">
                Inspect software architectures, WebGL experiments, and reserved
                curation slots.
              </p>
              <span className="nav-card-link">EXPLORE ARCHIVE ↗</span>
            </MagneticLink>

            <MagneticLink href="/about" className="continuum-nav-card">
              <div className="nav-card-hud">
                <span>CATALOG 004</span>
                <span>IDENTITY DOSSIER</span>
              </div>
              <h3 className="nav-card-title">THE CREATOR</h3>
              <p className="nav-card-sub">
                Read the architectural manifesto, creative evolution phases,
                and technical matrix.
              </p>
              <span className="nav-card-link">VIEW PROFILE ↗</span>
            </MagneticLink>
          </div>

          <div className="contact-footer-stamp">
            <span>EVOLUTION ARCHIVE © 2026</span>
            <span className="stamp-divider">•</span>
            <span>A LIVING RECORD OF BECOMING</span>
          </div>
        </div>
      </section>
    </ContactMotion>
  );
}
