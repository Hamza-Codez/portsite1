"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, socials } from "@/lib/profile";
import { canHoverPointer, useMediaQuery } from "@/lib/useMediaQuery";
import {
  TransmissionConsole,
  type ConciergeFormEvent,
} from "@/components/sections/TransmissionConsole";
import {
  HelpDeskBot,
  type BotZone,
  type ConciergeMood,
  type ConciergeState,
} from "@/components/sections/HelpDeskBot";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const CONTINUOUS_RING_BANTER: ReadonlyArray<{ text: string; mood: ConciergeMood }> = [
  {
    text: "Easy on the bell — I'm standing right in front of you!",
    mood: "alert",
  },
  {
    text: "Testing the acoustics, or aiming for a world record?",
    mood: "nod",
  },
  {
    text: "One more ding and I'm invoicing you for brass maintenance.",
    mood: "alert",
  },
  {
    text: "Alright, maestro. Keep ringing — I'll just check my watch.",
    mood: "watch",
  },
];

function MailMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className="w-4 h-4 shrink-0"
    >
      <rect x="2" y="4" width="20" height="16" />
      <path d="M2.5 5.5L12 13L21.5 5.5" />
    </svg>
  );
}

function WhatsAppMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4 shrink-0"
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.97.57 3.81 1.56 5.36L2 22l4.78-1.53A9.95 9.95 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.87.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z" />
    </svg>
  );
}

function PakistanFlagMark() {
  return (
    <svg
      aria-label="Flag of Pakistan"
      role="img"
      viewBox="0 0 30 20"
      className="w-5 h-[13px] shrink-0 border border-[rgba(255,255,255,0.65)]"
    >
      <rect x="0" y="0" width="7.5" height="20" fill="#FFFFFF" />
      <rect x="7.5" y="0" width="22.5" height="20" fill="#01411C" />
      <circle cx="18.5" cy="10" r="5.4" fill="#FFFFFF" />
      <circle cx="20.2" cy="8.9" r="4.6" fill="#01411C" />
      <polygon
        points="22,5.6 22.6,7.3 24.4,7.3 22.95,8.35 23.5,10 22,8.95 20.5,10 21.05,8.35 19.6,7.3 21.4,7.3"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4 shrink-0"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4 shrink-0"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function Connect() {
  const [copied, setCopied] = React.useState(false);
  const [projectorOpen, setProjectorOpen] = React.useState(false);
  const [ringCount, setRingCount] = React.useState(0);
  const [isSectionVisible, setIsSectionVisible] = React.useState(false);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const ringCountRef = React.useRef(0);

  const [concierge, setConcierge] = React.useState<ConciergeState>({
    isPresent: false,
    zone: "hidden",
    message: "",
    mood: "idle",
    nonce: 0,
    speaker: "bell",
  });

  // Pause 3-pose standing loop automatically when off-screen
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const botSpeak = React.useCallback(
    (message: string, mood: ConciergeMood, zone: BotZone = "home") => {
      setConcierge((prev) => ({
        isPresent: true,
        zone,
        message,
        mood,
        nonce: prev.nonce + 1,
        speaker: "bot",
      }));
    },
    []
  );

  // 3-Ring Service Bell Escalation + Continuous Ring Banter
  const handleRingBell = React.useCallback(() => {
    const nextCount = ringCountRef.current + 1;
    ringCountRef.current = nextCount;
    setRingCount(nextCount);

    // If bot hasn't walked in yet, require 3 rings for the grand walk-in entrance
    if (!concierge.isPresent) {
      if (nextCount === 1) {
        setConcierge((prev) => ({
          ...prev,
          message: "Ring once? He's probably grabbing an espresso — ring again.",
          mood: "idle",
          nonce: prev.nonce + 1,
          speaker: "bell",
        }));
        return;
      }

      if (nextCount === 2) {
        setConcierge((prev) => ({
          ...prev,
          message: "Almost there — one more firm ding and he'll walk right out.",
          mood: "idle",
          nonce: prev.nonce + 1,
          speaker: "bell",
        }));
        return;
      }

      // 3rd Ring -> Bot walks smoothly in from off-screen left & waves Hello!
      botSpeak("Hi! Nice meeting you — how can I help?", "wave", "home");
      return;
    }

    // Already on stage -> continuous ring banter (strolls back to home post & responds)
    const banterIdx = Math.max(0, nextCount - 4) % CONTINUOUS_RING_BANTER.length;
    const banter = CONTINUOUS_RING_BANTER[banterIdx];
    botSpeak(banter.text, banter.mood, "home");
  }, [concierge.isPresent, botSpeak]);

  // Form events -> Bot takes a short walk rightward ("form") to peek at what user is doing!
  const handleConciergeEvent = React.useCallback(
    (event: ConciergeFormEvent) => {
      if (event.type === "scope") {
        const scopeCopy: Record<typeof event.category, string> = {
          "AI Systems":
            "Autonomous agents and bounded evals — easily my favorite department.",
          "Full-Stack":
            "End-to-end architecture. Zero duct tape guaranteed.",
          "UI Systems":
            "Strict grids, sharp 0px corners, zero bubbly cards.",
          "Systems Audit":
            "Bring the legacy codebase. Trust me, we have seen worse.",
        };
        botSpeak(scopeCopy[event.category], "look-form", "form");
        return;
      }

      if (event.type === "focus") {
        const focusCopy: Record<typeof event.field, string> = {
          name: "Peeking over — good, now I know who I'm introducing.",
          email: "Promise: zero spam, strictly direct engineering replies.",
          brief: "Let's see what we're building — drop the stack or timeline.",
        };
        botSpeak(focusCopy[event.field], "look-form", "form");
        return;
      }

      if (event.type === "typing") {
        botSpeak(
          "Oh, that reads like a proper engineering brief — keep going!",
          "nod",
          "form"
        );
        return;
      }

      if (event.type === "error") {
        const errorCopy: Record<typeof event.code, string> = {
          empty:
            "An empty brief? Drop your name, email, and project details first.",
          "missing-name":
            "Add your name so Hamza knows who he's replying to.",
          "invalid-email":
            "That email looks suspiciously unreachable. Mind checking the @?",
          "short-brief":
            "Give me at least one sentence so I can brief Hamza properly.",
          network:
            "Hit static on the wire — try WhatsApp or email directly.",
        };
        botSpeak(errorCopy[event.code], "alert", "form");
        return;
      }

      if (event.type === "transmitting") {
        botSpeak("Routing your inquiry straight to Hamza's inbox...", "look-form", "form");
        return;
      }

      if (event.type === "success") {
        botSpeak(
          event.mode === "whatsapp"
            ? `WhatsApp opened, ${event.name} — hit send and Hamza will reply shortly!`
            : event.mode === "delivered"
              ? `Inquiry sent, ${event.name}! Expect a direct reply within 24 hours.`
              : `Mail draft opened for you, ${event.name}. Hit send and we're rolling!`,
          "salute",
          "home"
        );
        return;
      }

      if (event.type === "reset") {
        botSpeak("Fresh form ready. What are we building next?", "wave", "home");
      }
    },
    [botSpeak]
  );

  // Footer hover -> only comments once bot is present on stage (strolls back to home post)
  const handleFooterHover = React.useCallback(
    (line: string, mood: ConciergeMood = "nod") => {
      if (!canHoverPointer() || !concierge.isPresent) return;
      botSpeak(line, mood, "home");
    },
    [concierge.isPresent, botSpeak]
  );

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      botSpeak("Copied to clipboard! Paste responsibly.", "nod", "home");
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const whatsappHref = `https://wa.me/${profile.phoneHref}?text=${encodeURIComponent(
    "Hi Hamza, I'm reaching out to discuss a project commission."
  )}`;

  const githubSocial = socials.find((s) => s.icon === "github");
  const linkedinSocial = socials.find((s) => s.icon === "linkedin");

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-scroll-reveal="custom"
      aria-label="Contact Help Desk & Footer"
      className="relative w-full metallic-red-surface text-[#FFFFFF] pt-16 sm:pt-20 lg:pt-20 pb-6 lg:pb-8 lg:min-h-[100dvh] flex flex-col justify-between rounded-none overflow-x-clip contain-paint"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-between gap-6 lg:gap-7">
        {/* Top Perimeter Coordinates */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF]">
            07 · CONTACT
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
            <span>AVAILABILITY · OPEN</span>
          </span>
        </div>

        {/* Main Help Desk Stage & Perforated Ticket Console */}
        <div className="my-auto">
          {/* === MOBILE UNIFIED CURVED-RUNWAY THEATER (< lg) — Seamless Transparent Background === */}
          <div className="lg:hidden relative">
            {/* Heading Left + Top 2 Direct-Contact Icons Right */}
            <div className="flex items-start justify-between gap-3 mb-2.5">
              <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.93] text-[clamp(2rem,8.5vw,2.6rem)] text-[#FFFFFF] max-w-[12ch]">
                Initiate a Build or Audit.
              </h2>

              <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  title={profile.email}
                  className="w-8 h-8 flex items-center justify-center bg-[#0A0A0B] border border-[rgba(255,255,255,0.24)] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] transition-colors rounded-none"
                >
                  <MailMark />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  title={profile.phone}
                  className="w-8 h-8 flex items-center justify-center bg-[#0A0A0B] border border-[rgba(255,255,255,0.24)] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] transition-colors rounded-none"
                >
                  <WhatsAppMark />
                </a>
              </div>
            </div>

            <p className="font-sans font-normal text-[14px] leading-[1.48] text-[#FFFFFF] max-w-[38ch] mb-3">
              Full-stack builds, applied AI pipelines, and architecture audits.
              Response time is under 24 hours.
            </p>

            {/* Seamless Curved Bot Runway Wrapping Around the Right of the Left-Aligned Ticket Form */}
            <div className="relative pb-12">
              <HelpDeskBot
                variant="mobile"
                concierge={concierge}
                ringCount={ringCount}
                isSectionVisible={isSectionVisible && !isDesktop}
                onRingBell={handleRingBell}
              />

              {/* Left-Aligned Express WhatsApp Ticket Form Beside the Right Glass Lift Shaft */}
              <div className="relative z-20 -mt-[205px] min-[400px]:-mt-[228px] sm:-mt-[268px] w-[79%] max-w-[344px]">
                <TransmissionConsole
                  variant="mobile"
                  onConciergeEvent={handleConciergeEvent}
                />
              </div>

              {/* Social Icons (GitHub & LinkedIn) Stacked Vertically Cleanly Below the Glass Lift */}
              <div className="absolute right-2.5 bottom-0 z-20 flex flex-col items-center gap-1.5">
                {githubSocial && (
                  <a
                    href={githubSocial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub"
                    className="w-8 h-8 flex items-center justify-center bg-[#0A0A0B] border border-[rgba(255,255,255,0.24)] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] transition-colors rounded-none"
                  >
                    <GitHubMark />
                  </a>
                )}
                {linkedinSocial && (
                  <a
                    href={linkedinSocial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                    className="w-8 h-8 flex items-center justify-center bg-[#0A0A0B] border border-[rgba(255,255,255,0.24)] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] transition-colors rounded-none"
                  >
                    <LinkedInMark />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* === DESKTOP 2-COLUMN HELP DESK & TICKET CONSOLE (lg+) === */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.93] text-[clamp(2.15rem,4.2vw,3.55rem)] text-[#FFFFFF] mb-3 max-w-[13ch]">
                  Initiate a Build or Audit.
                </h2>

                <p className="font-sans font-normal text-[15px] leading-[1.5] text-[#FFFFFF] max-w-[38ch] mb-4">
                  Full-stack builds, applied AI pipelines, and architecture
                  audits. Response time is under 24 hours.
                </p>
              </div>

              <HelpDeskBot
                variant="desktop"
                concierge={concierge}
                ringCount={ringCount}
                isSectionVisible={isSectionVisible && isDesktop}
                onRingBell={handleRingBell}
              />
            </div>

            <div className="lg:col-span-6 w-full lg:mt-12">
              <div className="relative">
                <TransmissionConsole onConciergeEvent={handleConciergeEvent} />

                {/* Artistically Hidden Optical Projector Aperture Embedded at Base of Form */}
                <div className="relative bg-[#060608] border-t border-[rgba(255,255,255,0.12)] shadow-[0_18px_36px_rgba(0,0,0,0.45)]">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !projectorOpen;
                      setProjectorOpen(next);
                      if (next && concierge.isPresent) {
                        botSpeak(
                          "Projector optics online — every direct channel, cast live.",
                          "nod",
                          "home"
                        );
                      }
                    }}
                    aria-expanded={projectorOpen}
                    aria-controls="desktop-channel-projector"
                    className="group w-full px-7 py-2.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.03] transition-colors"
                  >
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF]/65 group-hover:text-[#FFFFFF] transition-colors">
                      DIRECT CHANNELS
                    </span>

                    {/* Recessed Optical Projector Lens Slit */}
                    <span className="inline-flex items-center gap-2" aria-hidden="true">
                      <span className="w-8 h-px bg-[rgba(255,255,255,0.16)]" />
                      <span
                        className={`relative w-11 h-2.5 border transition-all duration-300 flex items-center justify-center ${
                          projectorOpen
                            ? "border-[#E63216] bg-[#1A0805] shadow-[0_0_12px_rgba(230,50,22,0.85)]"
                            : "border-[rgba(255,255,255,0.28)] bg-[#0B0C10] group-hover:border-[#E63216]"
                        }`}
                      >
                        <span
                          className={`block h-[3px] transition-all duration-300 ${
                            projectorOpen
                              ? "w-7 bg-[#FFFFFF] shadow-[0_0_8px_#FFFFFF,0_0_14px_#E63216]"
                              : "w-3 bg-[#E63216]/80 group-hover:w-5 group-hover:bg-[#FF5C3D]"
                          }`}
                        />
                      </span>
                      <span className="w-8 h-px bg-[rgba(255,255,255,0.16)]" />
                    </span>

                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E63216] group-hover:text-[#FFFFFF] transition-colors">
                      {projectorOpen ? "RETRACT ▲" : "PROJECT ▼"}
                    </span>
                  </button>
                </div>

                {/* Volumetric Casting Projector Beam & Suspended Channel Matrix */}
                <AnimatePresence initial={false}>
                  {projectorOpen && (
                    <motion.div
                      id="desktop-channel-projector"
                      key="channel-projector"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ opacity: 0, scaleY: 0.72, y: -6 }}
                        animate={{ opacity: 1, scaleY: 1, y: 0 }}
                        exit={{ opacity: 0, scaleY: 0.72, y: -6 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: "top center" }}
                        className="relative pt-7"
                      >
                        {/* Volumetric Trapezoidal Projector Light Cone */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 inset-x-0 h-8"
                          style={{
                            clipPath: "polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)",
                            background:
                              "linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(255,120,90,0.28) 42%, rgba(10,10,11,0.55) 100%)",
                          }}
                        />
                        {/* Crisp Optical Beam Edge Rays */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 100 28"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute top-0 inset-x-0 w-full h-7"
                        >
                          <line
                            x1="44"
                            y1="0"
                            x2="0"
                            y2="28"
                            stroke="rgba(255,255,255,0.42)"
                            strokeWidth="0.4"
                          />
                          <line
                            x1="56"
                            y1="0"
                            x2="100"
                            y2="28"
                            stroke="rgba(255,255,255,0.42)"
                            strokeWidth="0.4"
                          />
                        </svg>

                        {/* Projected Optical Info Plate */}
                        <div
                          className="relative metallic-black-surface border border-[rgba(255,255,255,0.26)] border-t-[#FFFFFF]/65 rounded-none overflow-hidden"
                          style={{
                            boxShadow:
                              "0 -6px 24px rgba(255, 110, 80, 0.22), 0 16px 32px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.38)",
                          }}
                        >
                          {/* Subtle Optical Scanline Overlay */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-[0.06]"
                            style={{
                              backgroundImage:
                                "repeating-linear-gradient(0deg, #FFFFFF 0px, #FFFFFF 1px, transparent 1px, transparent 4px)",
                            }}
                          />

                          {/* Row 1: Email + Copy | WhatsApp */}
                          <div className="relative z-10 grid grid-cols-2 divide-x divide-[rgba(255,255,255,0.12)] border-b border-[rgba(255,255,255,0.12)]">
                            <div
                              onMouseEnter={() =>
                                handleFooterHover(
                                  "Direct inbox — fastest path for technical specs and RFPs."
                                )
                              }
                              className="px-4 py-2.5 flex items-center justify-between gap-2 hover:bg-white/[0.04] transition-colors min-w-0"
                            >
                              <a
                                href={`mailto:${profile.email}`}
                                className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.02em] text-[#FFFFFF] hover:text-[#E63216] transition-colors truncate"
                              >
                                <span className="text-[#E63216] shrink-0">
                                  <MailMark />
                                </span>
                                <span className="truncate">{profile.email}</span>
                              </a>
                              <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="px-1.5 py-0.5 border border-[rgba(255,255,255,0.22)] text-[#FFFFFF]/85 hover:border-[#E63216] hover:text-[#FFFFFF] font-mono text-[11px] font-semibold uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer shrink-0 leading-none"
                              >
                                {copied ? "OK" : "COPY"}
                              </button>
                            </div>

                            <a
                              href={whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              onMouseEnter={() =>
                                handleFooterHover(
                                  "WhatsApp is quickest if your timeline was yesterday."
                                )
                              }
                              className="px-4 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#FFFFFF] hover:text-[#E63216] hover:bg-white/[0.04] transition-colors min-w-0"
                            >
                              <span className="inline-flex items-center gap-2 truncate">
                                <span className="text-[#E63216] shrink-0">
                                  <WhatsAppMark />
                                </span>
                                <span className="truncate">{profile.phone}</span>
                              </span>
                              <DirectionalArrow direction="up-right" className="w-3 h-3 shrink-0 opacity-75" />
                            </a>
                          </div>

                          {/* Row 2: Location | GitHub | LinkedIn */}
                          <div className="relative z-10 grid grid-cols-3 divide-x divide-[rgba(255,255,255,0.12)]">
                            <div
                              onMouseEnter={() =>
                                handleFooterHover(
                                  "Live from Faisalabad, UTC+5 — shipping worldwide."
                                )
                              }
                              className="px-4 py-2.5 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#FFFFFF] hover:bg-white/[0.04] transition-colors min-w-0"
                            >
                              <PakistanFlagMark />
                              <span className="truncate">{profile.location}</span>
                            </div>

                            {githubSocial && (
                              <a
                                href={githubSocial.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onMouseEnter={() =>
                                  handleFooterHover(
                                    "Careful — you might get lost in the commit history."
                                  )
                                }
                                className="px-4 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] hover:bg-white/[0.04] transition-colors"
                              >
                                <span className="inline-flex items-center gap-2">
                                  <span className="text-[#E63216] shrink-0">
                                    <GitHubMark />
                                  </span>
                                  <span>GITHUB</span>
                                </span>
                                <DirectionalArrow direction="up-right" className="w-3 h-3 shrink-0 opacity-75" />
                              </a>
                            )}

                            {linkedinSocial && (
                              <a
                                href={linkedinSocial.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onMouseEnter={() =>
                                  handleFooterHover(
                                    "Open for architecture talks, audits, and product builds."
                                  )
                                }
                                className="px-4 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] hover:bg-white/[0.04] transition-colors"
                              >
                                <span className="inline-flex items-center gap-2">
                                  <span className="text-[#E63216] shrink-0">
                                    <LinkedInMark />
                                  </span>
                                  <span>LINKEDIN</span>
                                </span>
                                <DirectionalArrow direction="up-right" className="w-3 h-3 shrink-0 opacity-75" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Closing Colophon Datum */}
        <footer className="border-t border-[rgba(255,255,255,0.24)] pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/90 tabular-nums">
            {profile.fullName} · {new Date().getFullYear()}
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/90">
            SYSTEMS ARCHITECT · FULL-STACK ENGINEER
          </span>
        </footer>
      </div>
    </section>
  );
}
