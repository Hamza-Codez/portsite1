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
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #1E2027 0%, #0E0F13 48%, #050507 100%)",
          border: "4px solid rgba(255, 255, 255, 0.22)",
          position: "relative",
        }}
      >
        <svg
          viewBox="0 0 36 36"
          width="160"
          height="160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="29.5" y="4" width="2.5" height="2.5" fill="#E63216" />
          <rect x="6.5" y="8" width="3.8" height="20" fill="#E8EBF0" />
          <polygon points="16.2,8 20,8 20,28 16.2,28" fill="#FFFFFF" />
          <polygon points="20,8 23.8,8 29.5,28 25.4,28" fill="#E8EBF0" />
          <polygon
            points="10.3,16.2 26.2,16.2 27.3,19.8 10.3,19.8"
            fill="#E63216"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
