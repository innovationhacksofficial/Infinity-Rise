import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Infinity Rise — Infinite Possibilities. Limitless Growth.";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #050E26 0%, #081B45 58%, #163C8C 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "20px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#93C5FD",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "999px",
              background: "#2563EB",
            }}
          />
          <span>Infinity Rise &bull; Rise Without Limits.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Infinite Possibilities. Limitless Growth.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#CBD5E1",
              maxWidth: "880px",
            }}
          >
            Intelligent AI Automation, SaaS Platforms, Web &amp; Mobile
            Engineering, and Cloud Solutions.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#93C5FD",
          }}
        >
          <span>AI &bull; SaaS &bull; Web &bull; Cloud &bull; Enterprise</span>
          <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
            Infinity Rise
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
