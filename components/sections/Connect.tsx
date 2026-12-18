"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, socials } from "@/lib/profile";
import { canHoverPointer } from "@/lib/useMediaQuery";
import { TransmissionConsole } from "@/components/sections/TransmissionConsole";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
      className="w-5 h-5 shrink-0"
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
      className="w-5 h-5 shrink-0"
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
      className="w-7 h-[18px] shrink-0 border border-[rgba(255,255,255,0.6)]"
    >
      {/* White Hoist Band (25%) */}
      <rect x="0" y="0" width="7.5" height="20" fill="#FFFFFF" />
      {/* Pakistan Green Field (75%) */}
      <rect x="7.5" y="0" width="22.5" height="20" fill="#01411C" />
      {/* White Crescent */}
      <circle cx="18.5" cy="10" r="5.4" fill="#FFFFFF" />
      <circle cx="20.2" cy="8.9" r="4.6" fill="#01411C" />
      {/* White 5-Pointed Star */}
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
      className="w-5 h-5 shrink-0"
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
      className="w-5 h-5 shrink-0"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function Connect() {
  const [copied, setCopied] = React.useState(false);
  const [hoveredRow, setHoveredRow] = React.useState<number | null>(null);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const overlapRef = React.useRef<HTMLDivElement | null>(null);
  const leftPlaneRef = React.useRef<HTMLDivElement | null>(null);
  const rightPlaneRef = React.useRef<HTMLDivElement | null>(null);
  const rowBarRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const rowInnerRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      [0, 1, 2, 3].forEach((idx) => {
        const barEl = rowBarRefs.current[idx];
        const innerEl = rowInnerRefs.current[idx];
        if (barEl) {
          gsap.set(barEl, { scaleY: 0, transformOrigin: "top center" });
        }
        if (innerEl) {
          gsap.set(innerEl, { x: 0 });
        }
      });

      if (overlapRef.current && leftPlaneRef.current) {
        gsap.fromTo(
          leftPlaneRef.current,
          { x: -16, opacity: 0.001 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: overlapRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      if (overlapRef.current && rightPlaneRef.current) {
        gsap.fromTo(
          rightPlaneRef.current,
          { x: 16, y: 12, opacity: 0.001 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: overlapRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    [0, 1, 2, 3].forEach((idx) => {
      const isHovered = hoveredRow === idx;
      const barEl = rowBarRefs.current[idx];
      const innerEl = rowInnerRefs.current[idx];

      if (barEl) {
        gsap.to(barEl, {
          scaleY: isHovered ? 1 : 0,
          duration: 0.32,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }
      if (innerEl) {
        gsap.to(innerEl, {
          x: isHovered ? 5 : 0,
          duration: 0.3,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredRow]);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const whatsappHref = `https://wa.me/${profile.phoneHref}?text=${encodeURIComponent(
    "Hi Hamza, I'm reaching out to discuss a project commission."
  )}`;

  const primarySocials = socials.filter(
    (item) => item.icon === "github" || item.icon === "linkedin"
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact & Direct Inquiry"
      className="relative w-full min-h-[100dvh] bg-[#0A0A0B] text-[#F4F3EF] pt-20 sm:pt-24 lg:pt-28 pb-10 flex flex-col justify-between rounded-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-between">
        {/* Top Perimeter Coordinate */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            07 · CONTACT
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF]">
            AVAILABILITY · OPEN
          </span>
        </div>

        {/* Reference 2 Non-Blur Planar Overlap */}
        <div
          ref={overlapRef}
          className="grid grid-cols-1 lg:grid-cols-12 items-start relative"
        >
          {/* Left / Back Coordinate Plane (#E63216 Vermilion) */}
          <div
            ref={leftPlaneRef}
            className="lg:col-start-1 lg:col-end-7 lg:row-start-1 bg-[#E63216] text-[#F4F3EF] p-6 sm:p-10 lg:p-12 lg:pr-28 lg:pb-16 z-10 rounded-none"
          >
            <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.28)] pb-3 mb-8">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF]">
                DIRECT CHANNELS
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
                UTC+5
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.25rem,4.5vw,3.75rem)] text-[#F4F3EF] mb-6">
              Initiate a Build or Audit.
            </h2>

            <p className="font-sans font-normal text-[15px] leading-[1.55] text-[#F4F3EF] max-w-[36ch] mb-10">
              Available for full-stack product builds, applied AI pipelines,
              and frontend architecture audits. Response target is under 24
              hours.
            </p>

            {/* 4-Row 1px-Divided Coordinate Ledger with GSAP Micro-Shifts */}
            <dl
              onMouseLeave={() => {
                if (canHoverPointer()) setHoveredRow(null);
              }}
              className="divide-y divide-[rgba(244,243,239,0.28)] border-t border-b border-[rgba(244,243,239,0.28)]"
            >
              <div
                onMouseEnter={() => {
                  if (canHoverPointer()) setHoveredRow(0);
                }}
                className="relative py-4 pl-3"
              >
                <span
                  ref={(el) => {
                    rowBarRefs.current[0] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#0A0A0B]"
                />
                <div
                  ref={(el) => {
                    rowInnerRefs.current[0] = el;
                  }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <dt className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
                    <MailMark />
                    <span>EMAIL</span>
                  </dt>
                  <dd className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="min-h-[36px] inline-flex items-center font-mono text-[12px] font-medium tracking-[0.04em] text-[#FFFFFF] hover:text-[#0A0A0B] transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="min-h-[36px] px-3 py-1.5 bg-[#0A0A0B] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer"
                    >
                      {copied ? "COPIED" : "COPY"}
                    </button>
                  </dd>
                </div>
              </div>

              <div
                onMouseEnter={() => {
                  if (canHoverPointer()) setHoveredRow(1);
                }}
                className="relative py-4 pl-3"
              >
                <span
                  ref={(el) => {
                    rowBarRefs.current[1] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#0A0A0B]"
                />
                <div
                  ref={(el) => {
                    rowInnerRefs.current[1] = el;
                  }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <dt className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
                    <WhatsAppMark />
                    <span>WHATSAPP</span>
                  </dt>
                  <dd>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#0A0A0B] transition-colors"
                    >
                      <span>{profile.phone}</span>
                      <DirectionalArrow direction="up-right" />
                    </a>
                  </dd>
                </div>
              </div>

              <div
                onMouseEnter={() => {
                  if (canHoverPointer()) setHoveredRow(2);
                }}
                className="relative py-4 pl-3"
              >
                <span
                  ref={(el) => {
                    rowBarRefs.current[2] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#0A0A0B]"
                />
                <div
                  ref={(el) => {
                    rowInnerRefs.current[2] = el;
                  }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <dt className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
                    <PakistanFlagMark />
                    <span>LOCATION</span>
                  </dt>
                  <dd className="inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                    <span>{profile.location}</span>
                  </dd>
                </div>
              </div>

              <div
                onMouseEnter={() => {
                  if (canHoverPointer()) setHoveredRow(3);
                }}
                className="relative py-4 pl-3"
              >
                <span
                  ref={(el) => {
                    rowBarRefs.current[3] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#0A0A0B]"
                />
                <div
                  ref={(el) => {
                    rowInnerRefs.current[3] = el;
                  }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
                    PROFILES
                  </dt>
                  <dd className="flex flex-wrap items-center gap-4 sm:gap-6">
                    {primarySocials.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#0A0A0B] transition-colors"
                      >
                        {social.icon === "github" && <GitHubMark />}
                        {social.icon === "linkedin" && <LinkedInMark />}
                        <span>{social.name}</span>
                        <DirectionalArrow direction="up-right" />
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right / Front Overlapping Inquiry Plane (#121316 Slate) */}
          <div
            ref={rightPlaneRef}
            className="lg:col-start-6 lg:col-end-13 lg:row-start-1 mt-6 lg:mt-16 z-20 w-full"
          >
            <TransmissionConsole />
          </div>
        </div>

        {/* Closing Colophon Datum */}
        <footer className="border-t border-[rgba(244,243,239,0.14)] pt-6 mt-14 sm:mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] tabular-nums">
            {profile.fullName} / {new Date().getFullYear()}
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            SYSTEMS ARCHITECT · FULL-STACK ENGINEER
          </span>
        </footer>
      </div>
    </section>
  );
}
