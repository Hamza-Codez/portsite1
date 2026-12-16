"use client";

import * as React from "react";
import gsap from "gsap";
import { profile } from "@/lib/profile";

const CATEGORIES = [
  "AI Systems",
  "Full-Stack",
  "UI Systems",
  "Systems Audit",
] as const;

type ScopeCategory = (typeof CATEGORIES)[number];
type DispatchStatus = "idle" | "transmitting" | "success" | "error";
type DeliveryMode = "delivered" | "mailto_fallback";

export function TransmissionConsole() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<ScopeCategory>("Full-Stack");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [status, setStatus] = React.useState<DispatchStatus>("idle");
  const [deliveryMode, setDeliveryMode] =
    React.useState<DeliveryMode>("delivered");
  const [errorMessage, setErrorMessage] = React.useState("");
  const mailtoAnchorRef = React.useRef<HTMLAnchorElement | null>(null);
  const confirmRef = React.useRef<HTMLDivElement | null>(null);

  // Smooth GSAP staggered entrance for dispatch confirmation view
  React.useEffect(() => {
    if (status !== "success" || !confirmRef.current) return;
    const ctx = gsap.context(() => {
      const items = confirmRef.current?.querySelectorAll("[data-confirm-item]");
      if (items && items.length) {
        gsap.fromTo(
          items,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }
    }, confirmRef);

    return () => ctx.revert();
  }, [status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setStatus("error");
      setErrorMessage("Enter your name before transmitting.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Provide a valid return email address.");
      return;
    }

    if (!message.trim() || message.trim().length < 8) {
      setStatus("error");
      setErrorMessage("Brief must contain at least 8 characters.");
      return;
    }

    setStatus("transmitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: selectedCategory,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        mode?: DeliveryMode;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setErrorMessage(
          data?.error || "Transmission failed. Please email directly."
        );
        return;
      }

      const mode: DeliveryMode = data.mode ?? "delivered";
      setDeliveryMode(mode);

      if (mode === "mailto_fallback") {
        const subject = encodeURIComponent(
          `[${selectedCategory}] Inquiry from ${name.trim()}`
        );
        const body = encodeURIComponent(
          `Name: ${name.trim()}\nEmail: ${email.trim()}\nScope: ${selectedCategory}\n\nBrief:\n${message.trim()}`
        );
        const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;

        if (mailtoAnchorRef.current) {
          mailtoAnchorRef.current.href = mailtoUrl;
          mailtoAnchorRef.current.click();
        }
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or email directly.");
    }
  };

  const handleReset = () => {
    setSelectedCategory("Full-Stack");
    setName("");
    setEmail("");
    setMessage("");
    setWebsite("");
    setErrorMessage("");
    setStatus("idle");
  };

  return (
    <div className="relative w-full bg-[#0A0A0B] border border-[#E63216] p-6 sm:p-8 lg:p-10 text-[#FFFFFF] rounded-none overflow-hidden">
      {/* Grounded Bottom-Right Vermilion Corner Fume */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 340px 140px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
        }}
      />

      {/* Pure-CSS Top-Right Architectural Registration Crosshair */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10 opacity-35"
      >
        <span className="absolute top-1/2 left-0 w-full h-px bg-[#FFFFFF] -translate-y-1/2" />
        <span className="absolute left-1/2 top-0 h-full w-px bg-[#FFFFFF] -translate-x-1/2" />
      </div>

      <a
        ref={mailtoAnchorRef}
        href={`mailto:${profile.email}`}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      >
        Email Dispatch
      </a>

      <div className="relative z-10">
        {/* Console Top Header */}
        <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-4 mb-6">
          <div className="flex items-center gap-2">
            {/* 1px Swiss Drafting Reticle Circle + Vermilion Datum Dot */}
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
            >
              <span className="w-1 h-1 bg-[#E63216]" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
              DIRECT INQUIRY
            </span>
          </div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            24H WINDOW
          </span>
        </div>

        {status === "success" ? (
          <div ref={confirmRef} className="py-6 space-y-6 rounded-none">
            <div
              data-confirm-item
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]"
            >
              {deliveryMode === "delivered"
                ? `TRANSMISSION CONFIRMED // ${selectedCategory.toUpperCase()}`
                : `DISPATCH PREPARED // ${selectedCategory.toUpperCase()}`}
            </div>

            <h3
              data-confirm-item
              className="font-[family-name:var(--font-space-grotesk)] font-bold uppercase tracking-[-0.035em] leading-[1.0] text-[1.5rem] sm:text-[1.75rem] text-[#FFFFFF]"
            >
              {deliveryMode === "delivered"
                ? "Inquiry delivered."
                : "Mail draft handed off."}
            </h3>

            <p
              data-confirm-item
              className="font-sans font-normal text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[42ch]"
            >
              {deliveryMode === "delivered" ? (
                <>
                  Your brief has been routed directly to{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    {profile.email}
                  </span>
                  . Expect a direct reply within 24 hours.
                </>
              ) : (
                <>
                  Your mail client was opened with a structured draft addressed
                  to{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    {profile.email}
                  </span>
                  . Copy the address from the left panel if no desktop handler
                  launched.
                </>
              )}
            </p>

            <div
              data-confirm-item
              className="border-t border-[rgba(244,243,239,0.14)] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                {deliveryMode === "delivered"
                  ? "STATUS // DELIVERED"
                  : "STATUS // READY"}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 border border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer"
              >
                RESET CONSOLE →
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Hidden Anti-Spam Honeypot */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            {/* 01 / Scope Matrix */}
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-3">
                01 / SCOPE
              </span>
              <div
                role="radiogroup"
                aria-label="Engagement Scope"
                className="grid grid-cols-2 sm:grid-cols-4 gap-[1px] bg-[rgba(244,243,239,0.14)] border border-[rgba(244,243,239,0.14)] rounded-none"
              >
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[44px] px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer text-center ${
                        isSelected
                          ? "bg-[#E63216] text-[#FFFFFF]"
                          : "bg-[#121316] text-[#FFFFFF] hover:bg-[#0A0A0B]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02 & 03 / Sender Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-2"
                >
                  02 / NAME
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full min-h-[44px] bg-[#121316] border border-[rgba(244,243,239,0.16)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-3.5 py-2.5 font-sans text-[16px] sm:text-[15px] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-2"
                >
                  03 / EMAIL
                </label>
                <input
                  id="inquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full min-h-[44px] bg-[#121316] border border-[rgba(244,243,239,0.16)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-3.5 py-2.5 font-sans text-[16px] sm:text-[15px] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors"
                />
              </div>
            </div>

            {/* 04 / Technical Brief */}
            <div>
              <label
                htmlFor="inquiry-brief"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-2"
              >
                04 / BRIEF
              </label>
              <textarea
                id="inquiry-brief"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Outline system requirements, target timeline, and architectural constraints."
                className="w-full bg-[#121316] border border-[rgba(244,243,239,0.16)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-3.5 py-2.5 font-sans text-[16px] sm:text-[15px] leading-[1.55] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors resize-none"
              />
            </div>

            {/* Validation Error Readout */}
            {status === "error" && errorMessage ? (
              <div
                role="alert"
                className="border-l-2 border-[#E63216] bg-[#121316] px-3.5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] rounded-none"
              >
                ERROR // {errorMessage}
              </div>
            ) : null}

            {/* Pure-CSS 1px Segmented Architectural Datum Rule */}
            <div aria-hidden="true" className="flex items-center gap-1.5 pt-1">
              <span className="h-px w-8 bg-[#E63216]" />
              <span className="h-px w-4 bg-[rgba(244,243,239,0.28)]" />
              <span className="h-px flex-1 bg-[rgba(244,243,239,0.12)]" />
            </div>

            {/* Submit Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] break-all">
                TARGET // {profile.email}
              </span>
              <button
                type="submit"
                disabled={status === "transmitting"}
                className="w-full sm:w-auto min-h-[44px] px-6 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[12px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {status === "transmitting"
                  ? "PREPARING..."
                  : "TRANSMIT INQUIRY →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
