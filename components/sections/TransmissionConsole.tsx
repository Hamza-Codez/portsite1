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
type DeliveryMode = "delivered" | "mailto_fallback" | "whatsapp";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 shrink-0"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export type ConciergeFormEvent =
  | { type: "scope"; category: ScopeCategory }
  | { type: "focus"; field: "name" | "email" | "brief" }
  | { type: "typing" }
  | { type: "error"; code: "empty" | "missing-name" | "invalid-email" | "short-brief" | "network"; detail?: string }
  | { type: "transmitting" }
  | { type: "success"; mode: DeliveryMode; name: string }
  | { type: "reset" };

interface TransmissionConsoleProps {
  variant?: "desktop" | "mobile";
  onConciergeEvent?: (event: ConciergeFormEvent) => void;
}

export function TransmissionConsole({
  variant = "desktop",
  onConciergeEvent,
}: TransmissionConsoleProps) {
  const isMobile = variant === "mobile";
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

    // Mobile Express WhatsApp Dispatch (Scope + Name -> Pre-written WhatsApp message)
    if (isMobile) {
      if (!trimmedName) {
        setStatus("error");
        setErrorMessage("Enter your name first.");
        onConciergeEvent?.({ type: "error", code: "missing-name" });
        return;
      }

      setErrorMessage("");
      const prewritten = `Hi Hamza, I'm ${trimmedName} — interested in ${selectedCategory}.`;
      const waUrl = `https://wa.me/${profile.phoneHref}?text=${encodeURIComponent(prewritten)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      setDeliveryMode("whatsapp");
      setStatus("success");
      onConciergeEvent?.({ type: "success", mode: "whatsapp", name: trimmedName });
      return;
    }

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
    <div
      className="relative w-full metallic-black-surface text-[#FFFFFF] border border-[rgba(255,255,255,0.18)] rounded-none shadow-[0_24px_54px_rgba(0,0,0,0.62)]"
      style={{
        boxShadow:
          "0 24px 54px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
      }}
    >
      {/* Inquiry Header Stub */}
      <div className="relative px-3.5 sm:px-6 pt-2.5 sm:pt-3.5 pb-2 sm:pb-2.5 flex items-center justify-between gap-2 border-b border-[rgba(255,255,255,0.14)]">
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#FFFFFF]">
          PROJECT INQUIRY
          <span className="hidden sm:inline"> · DIRECT</span>
        </span>
        <span className="font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E63216]">
          OPEN
        </span>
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
          isMobile && deliveryMode === "whatsapp" ? (
            <div ref={confirmRef} className="py-2.5 space-y-3 rounded-none">
              <div
                data-confirm-item
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E63216]"
              >
                WHATSAPP READY · {selectedCategory.toUpperCase()}
              </div>
              <p
                data-confirm-item
                className="font-sans text-[14px] leading-[1.45] text-[#FFFFFF]"
              >
                Message ready in WhatsApp. Hit send to connect.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 px-4 py-2 border border-[#FFFFFF]/80 hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-semibold uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer"
              >
                <span>NEW INQUIRY</span>
                <DirectionalArrow direction="right" />
              </button>
            </div>
          ) : (
          <div ref={confirmRef} className="py-6 space-y-6 rounded-none">
            <div
              data-confirm-item
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]"
            >
              {deliveryMode === "whatsapp"
                ? `WHATSAPP READY · ${selectedCategory.toUpperCase()}`
                : deliveryMode === "delivered"
                  ? `INQUIRY SENT · ${selectedCategory.toUpperCase()}`
                  : `DRAFT PREPARED · ${selectedCategory.toUpperCase()}`}
            </div>

            <h3
              data-confirm-item
              className="font-[family-name:var(--font-space-grotesk)] font-bold uppercase tracking-[-0.035em] leading-[1.0] text-[1.5rem] sm:text-[1.75rem] text-[#FFFFFF]"
            >
              {deliveryMode === "whatsapp"
                ? "WhatsApp opened."
                : deliveryMode === "delivered"
                  ? "Inquiry delivered."
                  : "Mail draft handed off."}
            </h3>

            <p
              data-confirm-item
              className="font-sans font-normal text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[42ch]"
            >
              {deliveryMode === "whatsapp" ? (
                <>
                  Your pre-written{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    {selectedCategory}
                  </span>{" "}
                  message is ready in WhatsApp. Hit send to connect directly with Hamza.
                </>
              ) : deliveryMode === "delivered" ? (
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
                <span>NEW INQUIRY</span>
                <DirectionalArrow direction="right" />
              </button>
            </div>
          </div>
          )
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

            {/* Scope Matrix (Spacious 2x2 Grid on Mobile, 4-Col Bar on Desktop) */}
            <div>
              <span className="sr-only">SCOPE</span>
              <div
                role="radiogroup"
                aria-label="Engagement Scope"
                className={`grid gap-[1px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.16)] rounded-none ${
                  isMobile ? "grid-cols-2" : "grid-cols-4"
                }`}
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
                      className={`${
                        isMobile
                          ? "min-h-[38px] px-2 py-2 text-[11px] tracking-[0.05em]"
                          : "min-h-[34px] px-2 py-1.5 text-[11px] tracking-[0.06em]"
                      } font-mono font-semibold uppercase rounded-none transition-colors cursor-pointer text-center whitespace-nowrap ${
                        isSelected
                          ? "bg-[#E63216] text-[#FFFFFF]"
                          : "bg-[#050506] text-[#FFFFFF]/85 hover:bg-[#0E0E10] hover:text-[#FFFFFF]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sender Credentials (Name-Only on Mobile, Name + Email on Desktop) */}
            <div className={isMobile ? "grid grid-cols-1" : "grid grid-cols-2 gap-2.5"}>
              <div>
                <label htmlFor={`inquiry-name-${variant}`} className="sr-only">
                  NAME
                </label>
                <input
                  id={`inquiry-name-${variant}`}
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
                  className="w-full min-h-[38px] sm:min-h-[36px] bg-[#050506] border border-[rgba(255,255,255,0.16)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-3 py-1.5 font-sans text-[14px] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors"
                />
              </div>

              {!isMobile && (
                <div>
                  <label htmlFor={`inquiry-email-${variant}`} className="sr-only">
                    EMAIL
                  </label>
                  <input
                    id={`inquiry-email-${variant}`}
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
                    className="w-full min-h-[36px] bg-[#050506] border border-[rgba(255,255,255,0.16)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-3 py-1.5 font-sans text-[14px] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors"
                  />
                </div>
              )}
            </div>

            {/* Technical Brief (Desktop Only) */}
            {!isMobile && (
              <div>
                <label htmlFor={`inquiry-brief-${variant}`} className="sr-only">
                  BRIEF
                </label>
                <textarea
                  id={`inquiry-brief-${variant}`}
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
                  className="w-full sm:min-h-[58px] bg-[#050506] border border-[rgba(255,255,255,0.16)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] px-3 py-1.5 font-sans text-[14px] leading-[1.4] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 outline-none rounded-none transition-colors resize-none"
                />
              </div>
            )}

            {/* Form errors are surfaced directly in the Assistant card with warning icon */}
            {status === "error" && errorMessage ? (
              <span role="alert" className="sr-only">
                {errorMessage}
              </span>
            ) : null}

            {/* Ticket Footer Submit Row (WhatsApp Dispatch on Mobile, Standard Email Inquiry on Desktop) */}
            <div className="flex items-center justify-end sm:justify-between gap-3 pt-0.5">
              {!isMobile && (
                <span className="hidden sm:inline font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF]/65">
                  REPLY · UNDER 24H
                </span>
              )}

              <button
                type="submit"
                disabled={status === "transmitting"}
                className={`${
                  isMobile ? "w-full min-h-[40px]" : "w-full sm:w-auto min-h-[38px]"
                } inline-flex items-center justify-center gap-2 px-5 py-2 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-semibold uppercase tracking-[0.1em] rounded-none transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap`}
              >
                {status === "transmitting" ? (
                  "DISPATCHING..."
                ) : isMobile ? (
                  <>
                    <WhatsAppIcon />
                    <span>SEND VIA WHATSAPP</span>
                    <DirectionalArrow direction="right" />
                  </>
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
