import { ImageResponse } from "next/og";
import { site } from "@/lib/data/site";

export const runtime = "edge";
export const alt = `${site.name} — Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
            "radial-gradient(1000px circle at 15% 0%, #16213e 0%, #080a10 55%)",
          color: "#e6e9ef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "linear-gradient(135deg,#3b82f6,#a855f7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            K
          </div>
          <div style={{ fontSize: 26, color: "#8b93a7" }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              maxWidth: 900,
            }}
          >
            Building scalable software systems from idea to production.
          </div>
          <div style={{ fontSize: 28, color: "#8b93a7" }}>
            Backend Engineer · Distributed Systems · AI & Research
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, fontSize: 22, color: "#6b7280" }}>
          <span>Addis Ababa, Ethiopia</span>
          <span>·</span>
          <span>kalkidan.dev</span>
        </div>
      </div>
    ),
    size
  );
}
