import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "GCF Tech — Ideias em Soluções Digitais";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/gcf-tech-logo-full.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse 70% 60% at 50% 40%, #0b1a33 0%, #000000 70%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={720} height={364} alt="" />
        <div style={{ marginTop: 28, fontSize: 30, color: "#C7CCD5", display: "flex" }}>
          Sites · Sistemas · Inteligência Artificial · Automação
        </div>
      </div>
    ),
    size,
  );
}
