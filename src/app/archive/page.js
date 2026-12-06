import ArchiveMotion from "@/components/motion/ArchiveMotion";
import ArchiveGallery from "@/components/archive/ArchiveGallery";
import { ARCHIVE_TELEMETRY } from "@/data/projects";

export const metadata = {
  title: "The Archive",
  description:
    "A curated record of experimental architecture, generative spatial systems, and creative technology artifacts.",
  alternates: {
    canonical: "/archive",
  },
  openGraph: {
    title: "The Archive — Evolution Archive",
    description:
      "A curated record of experimental architecture, generative spatial systems, and creative technology artifacts.",
    url: "/archive",
  },
  twitter: {
    title: "The Archive — Evolution Archive",
    description:
      "A curated record of experimental architecture, generative spatial systems, and creative technology artifacts.",
  },
};

export default function ArchivePage() {
  return (
    <ArchiveMotion className="archive-page-root">
      {/* EDITORIAL INTRO HEADER */}
      <header className="archive-header">
        <div className="archive-meta-bar" data-archive-meta>
          <span className="meta-catalog-id">CATALOG / 003</span>
          <span className="meta-system-status">
            <span className="status-dot" />
            CATALOG STATUS: ACTIVE
          </span>
        </div>

        <div className="archive-title-wrap">
          <div className="archive-eyebrow" data-archive-meta>
            A LIVING RECORD OF WORK
          </div>
          <h1 className="archive-title" data-archive-title>
            <span>THE</span>
            <span className="outline">ARCHIVE.</span>
          </h1>
        </div>

        <div className="archive-lead-statement" data-archive-lead>
          <p>
            An ongoing exhibition of software architectures, experimental
            canvases, and generative spatial studies. Every artifact documents a
            moment in technical and creative progression.
          </p>
        </div>

        {/* FACTUAL TELEMETRY HUD */}
        <div className="archive-telemetry-hud" data-archive-hud>
          <div className="telemetry-block active-block">
            <span className="hud-metric-label">RECORDED ARTIFACTS</span>
            <span className="hud-metric-number">
              {String(ARCHIVE_TELEMETRY.recordedCount).padStart(2, "0")}
            </span>
            <span className="hud-metric-sub">VERIFIED & LIVE</span>
          </div>

          <div className="telemetry-divider" />

          <div className="telemetry-block reserved-block">
            <span className="hud-metric-label">RESERVED SLOTS</span>
            <span className="hud-metric-number">
              {String(ARCHIVE_TELEMETRY.reservedCount).padStart(2, "0")}
            </span>
            <span className="hud-metric-sub">AWAITING INGESTION</span>
          </div>

          <div className="telemetry-divider" />

          <div className="telemetry-block">
            <span className="hud-metric-label">TOTAL CAPACITY</span>
            <span className="hud-metric-number">
              {String(ARCHIVE_TELEMETRY.totalCapacity).padStart(2, "0")}
            </span>
            <span className="hud-metric-sub">
              CATALOG {ARCHIVE_TELEMETRY.catalogVersion}
            </span>
          </div>
        </div>
      </header>

      {/* EXHIBITION GALLERY */}
      <main className="archive-main-exhibition">
        <ArchiveGallery />
      </main>
    </ArchiveMotion>
  );
}
