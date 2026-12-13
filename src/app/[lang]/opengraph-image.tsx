import { ImageResponse } from "next/og";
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

function Coin({ size: s }: { size: number }) {
  return (
    <div
      style={{
        width: s,
        height: s,
        borderRadius: 999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #fff3b0, #f6c443 45%, #b9770e)",
        boxShadow: "0 30px 80px rgba(251,191,36,.45)",
      }}
    >
      <div
        style={{
          width: s * 0.77,
          height: s * 0.77,
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(45deg, #c98a12, #ffe17a)",
          color: "#6b4100",
          fontSize: s * 0.33,
          fontWeight: 900,
        }}
      >
        UC
      </div>
    </div>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          color: "white",
          background: "linear-gradient(120deg, #0b0f17 0%, #1a1408 45%, #5a3a0c 75%, #c47a12 100%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: 2 }}>
            UC<span style={{ color: "#fbbf24" }}>SHOP</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: 84, fontWeight: 900, lineHeight: 1 }}>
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
        <Coin size={330} />
      </div>
    ),
    size,
  );
}
