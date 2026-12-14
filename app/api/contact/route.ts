import { NextRequest, NextResponse } from "next/server";
import { profile } from "@/lib/profile";

const ALLOWED_CATEGORIES = new Set([
  "AI Systems",
  "Full-Stack",
  "UI Systems",
  "Systems Audit",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight per-instance rate limiter (max 5 submissions per 10 min per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many transmissions. Please wait a few minutes or email directly.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Silent honeypot trap for automated spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "delivered" }, { status: 200 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const rawCategory =
      typeof body.category === "string" ? body.category.trim() : "Full-Stack";
    const category = ALLOWED_CATEGORIES.has(rawCategory)
      ? rawCategory
      : "Full-Stack";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { ok: false, error: "Provide a valid return email address." },
        { status: 400 }
      );
    }

    if (message.length < 8 || message.length > 3000) {
      return NextResponse.json(
        { ok: false, error: "Brief must be between 8 and 3,000 characters." },
        { status: 400 }
      );
    }

    const recipient = process.env.CONTACT_TO_EMAIL || profile.email;
    const resendApiKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    // Transport 1: Resend REST API (Zero-dependency native fetch)
    if (resendApiKey) {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL || "Portfolio Inquiry <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: email,
          subject: `[${category}] Inquiry from ${name}`,
          text: [
            `New Portfolio Inquiry`,
            `---------------------`,
            `Scope: ${category}`,
            `Name: ${name}`,
            `Email: ${email}`,
            ``,
            `Brief:`,
            message,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Mail relay rejected the transmission. Please email directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "delivered" }, { status: 200 });
    }

    // Transport 2: Webhook / Formspree endpoint
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          category,
          name,
          email,
          message,
          source: "portsite1",
          timestamp: new Date().toISOString(),
        }),
      });

      if (!hookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Webhook delivery failed. Please try again or email directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "delivered" }, { status: 200 });
    }

    // Transport 3: Graceful client-side mailto fallback when no relay env var is configured
    return NextResponse.json(
      { ok: true, mode: "mailto_fallback" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected server error. Please email directly." },
      { status: 500 }
    );
  }
}
