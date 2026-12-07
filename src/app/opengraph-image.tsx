import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// The preview card shown when a link to the site is shared (LINE, LinkedIn,
// Facebook, X). Generated once at build time.
export const alt = `${site.name} (${site.nickname}), ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 88px",
          background: "#08090d",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(255,138,61,0.2), transparent 55%)",
          color: "#f3f1ec",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
          Meemana<span style={{ color: "#ff8a3d" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
            {`${site.name} (${site.nickname})`}
          </div>
          <div style={{ marginTop: 20, fontSize: 40, color: "#ff8a3d" }}>{site.role}</div>
          <div style={{ marginTop: 14, fontSize: 30, color: "#9d9ba6" }}>{site.school}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9d9ba6" }}>
          {site.url.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}
