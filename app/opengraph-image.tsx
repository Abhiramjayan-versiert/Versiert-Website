import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "VERSIERT: Branding, Marketing, Automations & Custom AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const dir = path.join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans");
  const [bold, regular] = await Promise.all([readFile(path.join(dir, "Geist-SemiBold.ttf")), readFile(path.join(dir, "Geist-Regular.ttf"))]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#000", color: "#fff", padding: "64px 72px", fontFamily: "Geist" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#9a9a9a", letterSpacing: 4 }}>
          <span>BRANDING · MARKETING · AUTOMATIONS · CUSTOM AI</span>
          <span>INDIA</span>
        </div>
        <div style={{ fontSize: 230, fontWeight: 600, letterSpacing: -12, lineHeight: 0.9 }}>VERSIERT</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#d0d0d0" }}>
          <span>Creative thinking. Intelligent execution.</span>
          <span style={{ color: "#777" }}>versiert.in</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Geist", data: bold, weight: 600, style: "normal" }, { name: "Geist", data: regular, weight: 400, style: "normal" }] }
  );
}
