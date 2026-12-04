import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_MARK, LOGO_WORDMARK } from "@/content/logo";

export const OG_SIZE = { width: 1200, height: 630 };

const font = (file: string) => readFile(path.join(process.cwd(), "node_modules/geist/dist/fonts", file));

/** Branded 1200×630 share card used for every page (WhatsApp, LinkedIn, X, Slack…). */
export async function renderOg({ title, eyebrow }: { title: string; eyebrow?: string }) {
  const [regular, medium, mono] = await Promise.all([
    font("geist-sans/Geist-Regular.ttf"),
    font("geist-sans/Geist-Medium.ttf"),
    font("geist-mono/GeistMono-Regular.ttf"),
  ]);
  const size = title.length > 60 ? 60 : title.length > 38 ? 72 : 88;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f3ef", fontFamily: "Geist", color: "#0b1220" }}>
        {/* blueprint grid */}
        <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "linear-gradient(#e3e1db 1px, transparent 1px), linear-gradient(90deg, #e3e1db 1px, transparent 1px)", backgroundSize: "48px 48px", opacity: 0.7 }} />
        <div style={{ position: "absolute", right: -140, top: -140, width: 560, height: 560, borderRadius: 999, border: "2px solid #dbe6f6", display: "flex" }} />
        <div style={{ position: "absolute", right: -40, top: -40, width: 360, height: 360, borderRadius: 999, border: "2px solid #9cc2ff", display: "flex" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="64" height="64" viewBox={LOGO_MARK.viewBox}><path d={LOGO_MARK.d} fill="#003b89" fillRule="evenodd" /></svg>
            <svg width="246" height="33" viewBox={LOGO_WORDMARK.viewBox}><path d={LOGO_WORDMARK.d} fill="#003b89" fillRule="evenodd" /></svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 980 }}>
            {eyebrow ? (
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "Geist Mono", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: "#003b89" }}>
                <div style={{ width: 10, height: 10, borderRadius: 99, background: "#003b89", display: "flex" }} />
                {eyebrow}
              </div>
            ) : null}
            <div style={{ display: "flex", fontSize: size, fontWeight: 500, lineHeight: 1.02, letterSpacing: -2.5 }}>{title}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Geist Mono", fontSize: 20, letterSpacing: 1.5, color: "#5b6474", textTransform: "uppercase" }}>
            <span>Communicate · Visualise · Engineer · Build · Construct</span>
            <span style={{ color: "#003b89" }}>manuvantar.com</span>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 10, background: "#003b89", display: "flex" }} />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: medium, weight: 500 },
        { name: "Geist Mono", data: mono, weight: 400 },
      ],
    },
  );
}
