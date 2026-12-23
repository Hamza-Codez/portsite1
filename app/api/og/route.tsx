import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const title = (searchParams.get("title") || "Muhammad Hamza Ahmad").slice(
      0,
      72
    );
    const track = (
      searchParams.get("track") || "FULL-STACK & AI SYSTEMS"
    ).slice(0, 48);

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#0A0A0B",
            color: "#FFFFFF",
            fontFamily: "sans-serif",
            position: "relative",
          }}
        >
          {/* Top 6px Vermilion Architectural Datum Bar */}
          <div
            style={{
              width: "100%",
              height: "6px",
              backgroundColor: "#E63216",
              display: "flex",
            }}
          />

          {/* Main Framed Architectural Plate */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "56px 76px 60px 76px",
            }}
          >
            {/* Top Perimeter Coordinate Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid rgba(244, 243, 239, 0.16)",
                paddingBottom: "20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    backgroundColor: "#E63216",
                    display: "flex",
                  }}
                />
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: "18px",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  MUHAMMAD HAMZA AHMAD
                </span>
              </div>

              <span
                style={{
                  color: "#E63216",
                  fontSize: "18px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {track}
              </span>
            </div>

            {/* Center Monumental Display Title */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                marginTop: "20px",
                marginBottom: "20px",
              }}
            >
              <span
                style={{
                  fontSize: title.length > 34 ? "54px" : "68px",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                }}
              >
                {title}
              </span>

              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 400,
                  color: "rgba(244, 243, 239, 0.72)",
                  lineHeight: 1.4,
                }}
              >
                Full-Stack Engineer &amp; AI Systems Architect — Deterministic
                Agentic Workflows &amp; Production Web Platforms.
              </span>
            </div>

            {/* Bottom Architectural Datum Strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(244, 243, 239, 0.16)",
                paddingTop: "20px",
              }}
            >
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgba(244, 243, 239, 0.6)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                NEXT.JS · TYPESCRIPT · PYTHON · AI AGENTS
              </span>

              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#E63216",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                HAMZAAHMAD.DEV
              </span>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch {
    return new Response("Failed to generate OG image", { status: 500 });
  }
}
