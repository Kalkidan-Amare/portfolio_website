import { ImageResponse } from "next/og";
import { getProject, projects } from "@/lib/data/projects";
import { site } from "@/lib/data/site";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const name = project?.name ?? site.name;
  const tagline = project?.tagline ?? site.tagline;
  const stack = project?.stack.slice(0, 5).join("  ·  ") ?? "";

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
          background: "radial-gradient(1000px circle at 15% 0%, #16213e 0%, #080a10 55%)",
          color: "#e6e9ef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 11,
              background: "linear-gradient(135deg,#3b82f6,#a855f7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            K
          </div>
          <div style={{ fontSize: 22, color: "#8b93a7" }}>
            {`${site.name} · Case Study`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.05 }}>
            {name}
          </div>
          <div style={{ fontSize: 27, color: "#9aa3b2", maxWidth: 940, lineHeight: 1.3 }}>
            {tagline}
          </div>
        </div>

        <div style={{ fontSize: 21, color: "#6b7280" }}>{stack}</div>
      </div>
    ),
    size
  );
}
