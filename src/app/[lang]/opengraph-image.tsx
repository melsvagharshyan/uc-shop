import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { findImage } from "@/lib/images";
import { LOCALES } from "@/i18n/config";
import { TELEGRAM_USERNAME } from "@/lib/shop";

// The preview picture shown when the site is shared on Telegram, WhatsApp,
// Facebook, X and so on. The text is in English because the image font only
// covers Latin letters; the title and description next to it are translated.
export const alt = "UC Shop: buy PUBG Mobile UC by Player ID";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map(({ code }) => ({ lang: code }));
}

// The UC stack picture as a data URL.
async function ucDataUrl() {
  const file = await readFile(path.join(process.cwd(), "public/images/uc.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}

// The hero artwork (public/images/hero.*) as a data URL, if there is one.
async function heroDataUrl() {
  const url = findImage("hero");
  if (!url || url.endsWith(".avif") || url.endsWith(".webp")) return null; // not supported here
  const file = await readFile(path.join(process.cwd(), "public", url));
  const type = url.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${file.toString("base64")}`;
}

export default async function OpenGraphImage() {
  const [hero, uc] = await Promise.all([heroDataUrl(), ucDataUrl()]);
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: hero ? "flex-end" : "space-between",
          padding: hero ? "0 56px" : "0 80px",
          color: "white",
          background: "linear-gradient(120deg, #0b0f17 0%, #1a1408 45%, #5a3a0c 75%, #c47a12 100%)",
        }}
      >
        {hero && (
          <img
            src={hero}
            alt=""
            width={1200}
            height={630}
            style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }}
          />
        )}
        {hero && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1200,
              height: 630,
              background: "linear-gradient(to left, rgba(0,0,0,.94) 0%, rgba(0,0,0,.8) 38%, rgba(0,0,0,.25) 58%, rgba(0,0,0,0) 75%)",
            }}
          />
        )}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: hero ? 500 : 680 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, fontWeight: 800, letterSpacing: 2 }}>
            <img src={uc} alt="" width={84} height={71} />
            <span>UC</span>
            <span style={{ color: "#fbbf24", marginLeft: -14 }}>SHOP</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 24, fontSize: hero ? 76 : 84, fontWeight: 900, lineHeight: 1 }}>
            <span>BUY PUBG</span>
            <span style={{ color: "#fbbf24" }}>MOBILE UC</span>
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 32, color: "rgba(255,255,255,.8)" }}>
            Fast & safe top-up by Player ID · 17 languages
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 40,
              alignSelf: "flex-start",
              padding: "14px 28px",
              borderRadius: 18,
              background: "#229ED9",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            Telegram: @{TELEGRAM_USERNAME}
          </div>
        </div>
        {!hero && <img src={uc} alt="" width={420} height={357} />}
      </div>
    ),
    size,
  );
}
