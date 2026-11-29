import { ImageResponse } from "next/og";

export const alt = "Manuvantar Technologies: Technology, Engineering & Digital Experiences. Connected.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const dynamic = "force-static";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#f3f1ec", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#131313" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
          <div style={{ width: 44, height: 44, background: "#131313", borderRadius: 4, display: "flex" }} />
          Manuvantar Technologies
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 0.95, letterSpacing: -3 }}>
          <span>Technology, Engineering</span>
          <span>& Digital Experiences.</span>
          <span style={{ color: "#2b3fe0" }}>Connected.</span>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#6d6b65" }}>Communicate · Visualise · Engineer · Build · Construct</div>
      </div>
    ),
    size,
  );
}
