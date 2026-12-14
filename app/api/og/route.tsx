import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const title = searchParams.get("title") || "Muhammad Hamza Ahmad";
    const track = searchParams.get("track") || "Systems Architect & Full-Stack Engineer";

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#0B0C0E",
            padding: "60px 80px",
            fontFamily: "sans-serif",
            position: "relative",
          }}
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            style={{
              position: "absolute",
              top: "-20%",
              right: "-10%",
              width: "600px",
              height: "600px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(52, 211, 153, 0.15) 0%, transparent 70%)",
            }}
          />

          {/* Top Brand Pill */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 20px",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "#34D399",
                }}
              />
              <span
                style={{
                  color: "#E4E4E7",
                  fontSize: "18px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                }}
              >
                HAMZA AHMAD &bull; DIGITAL HEADQUARTERS
              </span>
            </div>

            <div
              style={{
                padding: "8px 20px",
                borderRadius: "9999px",
                backgroundColor: "rgba(52, 211, 153, 0.12)",
                border: "1px solid rgba(52, 211, 153, 0.3)",
                color: "#34D399",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              {track}
            </div>
          </div>

          {/* Center Title */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h1
              style={{
                fontSize: "56px",
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                margin: 0,
                maxWidth: "1000px",
              }}
            >
              {title}
            </h1>
          </div>

          {/* Bottom Footer Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255, 255, 255, 0.12)",
              paddingTop: "24px",
            }}
          >
            <span style={{ color: "#9CA3AF", fontSize: "20px" }}>
              Next.js 16 &bull; Strict TypeScript &bull; Agentic Systems
            </span>
            <span style={{ color: "#E4E4E7", fontSize: "20px", fontWeight: 700 }}>
              hamzacodes.dev
            </span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch {
    return new Response("Failed to generate OpenGraph image", { status: 500 });
  }
}
