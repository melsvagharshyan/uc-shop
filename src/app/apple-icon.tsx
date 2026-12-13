import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iPhone / iPad
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0f17",
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #fff3b0, #f6c443 45%, #b9770e)",
          }}
        >
          <div
            style={{
              width: 116,
              height: 116,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(45deg, #c98a12, #ffe17a)",
              color: "#6b4100",
              fontSize: 56,
              fontWeight: 900,
            }}
          >
            UC
          </div>
        </div>
      </div>
    ),
    size,
  );
}
