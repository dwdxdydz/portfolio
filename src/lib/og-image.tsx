import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Branded 1200×630 card used for both the Open Graph and Twitter share images. */
export function renderShareImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0b1220 0%, #12213f 60%, #0a3d7a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#2997ff",
            }}
          />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#8fc3ff",
            }}
          >
            Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
            Ajit Pal Singh
          </div>
          <div style={{ fontSize: 44, color: "#d6e6ff", lineHeight: 1.25 }}>
            Business &amp; Data Analyst
          </div>
          <div style={{ fontSize: 32, color: "#8fc3ff" }}>
            SQL · Python · Power BI
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            color: "#b8cff0",
          }}
        >
          <div>IIT Bombay</div>
          <div>portfolio-ajit-iitb.vercel.app</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
