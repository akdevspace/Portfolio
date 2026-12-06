import { ImageResponse } from "next/og";

export const alt = "Evolution Archive — A Living Record of Becoming";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#080808",
          color: "#F5F5F5",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* ARCHITECTURAL OUTER BORDER FRAME */}
        <div
          style={{
            position: "absolute",
            top: "28px",
            left: "28px",
            right: "28px",
            bottom: "28px",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            display: "flex",
          }}
        />

        {/* SUBTLE VERTICAL ARCHITECTURAL GRID AXIS */}
        <div
          style={{
            position: "absolute",
            top: "28px",
            bottom: "28px",
            left: "360px",
            width: "1px",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            display: "flex",
          }}
        />

        {/* SUBTLE HORIZONTAL ARCHITECTURAL GRID AXIS */}
        <div
          style={{
            position: "absolute",
            left: "28px",
            right: "28px",
            top: "430px",
            height: "1px",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            display: "flex",
          }}
        />

        {/* TOP TELEMETRY BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: "14px",
            letterSpacing: "3px",
            color: "#929292",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ color: "#F5F5F5", fontWeight: 700, fontSize: "20px", letterSpacing: "-1px" }}>
              EA.
            </span>
            <span>EVOLUTION ARCHIVE</span>
          </div>
          <span>CATALOG // DIGITAL EXHIBITION</span>
        </div>

        {/* CENTER WORDMARK & TAGLINE */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "monospace",
              fontSize: "13px",
              letterSpacing: "3px",
              color: "#929292",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "1px",
                backgroundColor: "#F5F5F5",
                display: "flex",
              }}
            />
            <span>PERSONAL DIGITAL ARCHIVE</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "88px",
              fontWeight: 600,
              lineHeight: 0.92,
              letterSpacing: "-4px",
              textTransform: "uppercase",
            }}
          >
            <span style={{ color: "#F5F5F5" }}>EVOLUTION</span>
            <span style={{ color: "#929292", paddingLeft: "96px" }}>ARCHIVE.</span>
          </div>
        </div>

        {/* BOTTOM POSITIONING & METADATA BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontFamily: "monospace",
            fontSize: "14px",
            letterSpacing: "2px",
            color: "#929292",
            paddingTop: "24px",
          }}
        >
          <span style={{ color: "#F5F5F5", letterSpacing: "2.5px" }}>
            A LIVING RECORD OF BECOMING.
          </span>
          <span>EXPERIMENTS · 3D SYSTEMS · ARCHIVE</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
