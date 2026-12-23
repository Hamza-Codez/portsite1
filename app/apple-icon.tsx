import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0A0A0B",
          border: "4px solid rgba(255, 255, 255, 0.16)",
          position: "relative",
        }}
      >
        {/* Top Vermilion Datum Bar */}
        <div
          style={{
            width: "100%",
            height: "16px",
            backgroundColor: "#E63216",
            display: "flex",
          }}
        />

        {/* Centered Bold Geometric HA Monogram */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            fontFamily: "sans-serif",
            fontWeight: 800,
            fontSize: "88px",
            letterSpacing: "-0.06em",
            color: "#FFFFFF",
          }}
        >
          <span>H</span>
          <span style={{ color: "#E63216" }}>A</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
