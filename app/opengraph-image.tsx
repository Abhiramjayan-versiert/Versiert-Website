import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Versiert Solutions: Branding, Marketing, Automations & Custom AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card: the primary logo in Paper White on Film Black, with corner metadata as in the brand book. */
export default async function OpengraphImage() {
  const svg = (await readFile(path.join(process.cwd(), "public/brand/logo-primary.svg"), "utf8")).replace('fill="currentColor"', 'fill="#f3f1ec"');
  const logo = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  const meta = { fontSize: 18, letterSpacing: 4, color: "#a6a8aa", fontFamily: "monospace" } as const;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e0e0e", padding: "56px 64px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", ...meta }}>
          <span>VERSIERT SOLUTIONS LLP</span>
          <span>VERSIERT.IN</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={640} height={188} alt="" />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", ...meta }}>
          <span>BRANDING · MARKETING · AUTOMATIONS · CUSTOM AI</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 10, height: 10, background: "#c8341e" }} />
            INDIA
          </span>
        </div>
      </div>
    ),
    size
  );
}
