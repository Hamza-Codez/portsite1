"use client";

import * as React from "react";
import gsap from "gsap";
import { profile } from "@/lib/profile";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const CATEGORIES = [
  "AI Systems",
  "Full-Stack",
  "UI Systems",
  "Systems Audit",
] as const;

export type ScopeCategory = (typeof CATEGORIES)[number];
type DispatchStatus = "idle" | "transmitting" | "success" | "error";
type DeliveryMode = "delivered" | "mailto_fallback";

export type ConciergeFormEvent =
  | { type: "scope"; category: ScopeCategory }
  | { type: "focus"; field: "name" | "email" | "brief" }
  | { type: "typing" }
  | { type: "error"; code: "empty" | "missing-name" | "invalid-email" | "short-brief" | "network"; detail?: string }
  | { type: "transmitting" }
  | { type: "success"; mode: DeliveryMode; name: string }
  | { type: "reset" };

interface TransmissionConsoleProps {
  onConciergeEvent?: (event: ConciergeFormEvent) => void;
}

export function TransmissionConsole({
  onConciergeEvent,
}: TransmissionConsoleProps) {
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
  const hasSpokenTypingRef = React.useRef(false);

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

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName && !trimmedEmail && !trimmedMessage) {
      setStatus("error");
      setErrorMessage("All fields are empty.");
      onConciergeEvent?.({ type: "error", code: "empty" });
      return;
    }

    if (!trimmedName) {
      setStatus("error");
      setErrorMessage("Enter your name before transmitting.");
      onConciergeEvent?.({ type: "error", code: "missing-name" });
      return;
    }

    if (!trimmedEmail || !trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setStatus("error");
      setErrorMessage("Provide a valid return email address.");
      onConciergeEvent?.({ type: "error", code: "invalid-email" });
      return;
    }

    if (!trimmedMessage || trimmedMessage.length < 8) {
      setStatus("error");
      setErrorMessage("Brief must contain at least 8 characters.");
      onConciergeEvent?.({ type: "error", code: "short-brief" });
      return;
    }

    setStatus("transmitting");
    setErrorMessage("");
    onConciergeEvent?.({ type: "transmitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: selectedCategory,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        mode?: DeliveryMode;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        const msg = data?.error || "Transmission failed. Please email directly.";
        setStatus("error");
        setErrorMessage(msg);
        onConciergeEvent?.({ type: "error", code: "network", detail: msg });
        return;
      }

      const mode: DeliveryMode = data.mode ?? "delivered";
      setDeliveryMode(mode);

      if (mode === "mailto_fallback") {
        const subject = encodeURIComponent(
          `[${selectedCategory}] Inquiry from ${trimmedName}`
        );
        const body = encodeURIComponent(
          `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nScope: ${selectedCategory}\n\nBrief:\n${trimmedMessage}`
        );
        const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;

        if (mailtoAnchorRef.current) {
          mailtoAnchorRef.current.href = mailtoUrl;
          mailtoAnchorRef.current.click();
        }
      }

      setStatus("success");
      onConciergeEvent?.({ type: "success", mode, name: trimmedName });
    } catch {
      const msg = "Network error. Please try again or email directly.";
      setStatus("error");
      setErrorMessage(msg);
      onConciergeEvent?.({ type: "error", code: "network", detail: msg });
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
    hasSpokenTypingRef.current = false;
    onConciergeEvent?.({ type: "reset" });
  };

  return (
    <div className="relative w-full bg-[#0A0A0B] text-[#FFFFFF] rounded-none shadow-[0_24px_54px_rgba(10,10,11,0.34)]">
      {/* Ticket Header Stub */}
      <div className="relative px-3.5 sm:px-6 pt-2.5 sm:pt-3.5 pb-2 sm:pb-2.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#FFFFFF]">
          TICKET N° 0001
          <span className="hidden sm:inline"> · DIRECT INQUIRY</span>
        </span>
        <span className="font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E63216]">
          NOW SERVING
        </span>
      </div>

      {/* Perforated Ticket Tear-Line with Semicircular Metallic-Red Side Notches */}
      <div className="relative flex items-center" aria-hidden="true">
        <span className="w-2 h-4 sm:w-3 sm:h-6 -ml-[1px] bg-[#9E1708] rounded-r-full shrink-0" />
        <div className="flex-1 border-t border-dashed border-[rgba(255,255,255,0.22)] mx-1.5 sm:mx-2" />
        <span className="w-2 h-4 sm:w-3 sm:h-6 -mr-[1px] bg-[#8C1406] rounded-l-full shrink-0" />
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

      <div className="relative z-10 px-3.5 sm:px-6 pt-2.5 sm:pt-3 pb-3.5 sm:pb-4">
        {status === "success" ? (
          <div ref={confirmRef} className="py-6 space-y-6 rounded-none">
            <div
              data-confirm-item
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]"
            >
              {deliveryMode === "delivered"
                ? `TICKET DISPATCHED · ${selectedCategory.toUpperCase()}`
                : `DRAFT PREPARED · ${selectedCategory.toUpperCase()}`}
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
                  . Copy the address from the footer bar if no desktop handler
                  launched.
                </>
              )}
            </p>

            <div
              data-confirm-item
              className="border-t border-[rgba(255,255,255,0.14)] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                {deliveryMode === "delivered"
                  ? "STATUS · DELIVERED"
                  : "STATUS · READY"}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-2.5 border border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer"
              >
                <span>NEW TICKET</span>
                <DirectionalArrow direction="right" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-2 sm:space-y-2.5">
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

            {/* Scope Matrix */}
            <div>
              <span className="sr-only">SCOPE</span>
              <div
                role="radiogroup"
                aria-label="Engagement Scope"
                className="grid grid-cols-4 gap-[1px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.16)] rounded-none"
              >
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setSelectedCategory(category);
                        onConciergeEvent?.({ type: "scope", category });
                      }}
                      className={`min-h-[32px] sm:min-h-[34px] px-1 py-1 sm:px-2 sm:py-1.5 font-mono text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.02em] sm:tracking-[0.06em] rounded-none transition-colors cursor-pointer text-center truncate ${
                        isSelected
                          ? "bg-[#E63216] text-[#FFFFFF]"
                          : "bg-[#121316] text-[#FFFFFF] hover:bg-[#1A1C22]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sender Credentials — Compact Side-by-Side 2-Col */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <div>
                <label htmlFor="inquiry-name" className="sr-only">
                  NAME
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onFocus={() => onConciergeEvent?.({ type: "focus", field: "name" })}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Your Name"
                  className="w-full min-h-[34px] sm:min-h-[36px] bg-[#121316] border border-[rgba(255,255,255,0.18)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-2.5 sm:px-3 py-1 sm:py-1.5 font-sans text-[13.5px] sm:text-[14px] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inquiry-email" className="sr-only">
                  EMAIL
                </label>
                <input
                  id="inquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onFocus={() => onConciergeEvent?.({ type: "focus", field: "email" })}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Email Address"
                  className="w-full min-h-[34px] sm:min-h-[36px] bg-[#121316] border border-[rgba(255,255,255,0.18)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-2.5 sm:px-3 py-1 sm:py-1.5 font-sans text-[13.5px] sm:text-[14px] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors"
                />
              </div>
            </div>

            {/* Technical Brief */}
            <div>
              <label htmlFor="inquiry-brief" className="sr-only">
                BRIEF
              </label>
              <textarea
                id="inquiry-brief"
                name="message"
                rows={2}
                value={message}
                onFocus={() => onConciergeEvent?.({ type: "focus", field: "brief" })}
                onChange={(e) => {
                  const val = e.target.value;
                  setMessage(val);
                  if (status === "error") setStatus("idle");
                  if (!hasSpokenTypingRef.current && val.trim().length >= 20) {
                    hasSpokenTypingRef.current = true;
                    onConciergeEvent?.({ type: "typing" });
                  }
                }}
                placeholder="Brief: project goals, stack, or timeline..."
                className="w-full sm:min-h-[58px] bg-[#121316] border border-[rgba(255,255,255,0.18)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-2.5 sm:px-3 py-1.5 font-sans text-[13.5px] sm:text-[14px] leading-[1.4] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors resize-none"
              />
            </div>

            {/* Accessible inline screen-reader / mobile error fallback */}
            {status === "error" && errorMessage ? (
              <div
                role="alert"
                className="border-l-2 border-[#E63216] bg-[#121316] px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] rounded-none"
              >
                CHECK · {errorMessage}
              </div>
            ) : null}

            {/* Ticket Footer Submit Row */}
            <div className="flex items-center justify-end sm:justify-between gap-3 pt-0.5">
              <span className="hidden sm:inline font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF]/65">
                REPLY · UNDER 24H
              </span>

              <button
                type="submit"
                disabled={status === "transmitting"}
                className="w-full sm:w-auto min-h-[38px] inline-flex items-center justify-center gap-2 px-5 py-2 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-semibold uppercase tracking-[0.1em] rounded-none transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {status === "transmitting" ? (
                  "DISPATCHING..."
                ) : (
                  <>
                    <span>SEND INQUIRY</span>
                    <DirectionalArrow direction="right" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
