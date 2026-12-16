"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { credentials, issuers } from "@/lib/profile";
import { canHoverPointer } from "@/lib/useMediaQuery";

export function Credentials() {
  const [activeIdx, setActiveIdx] = React.useState<number>(1);
  const activeCred = credentials[activeIdx] || credentials[0];
  const skillTokens = activeCred.skills.split("·").map((s) => s.trim());

  const isFirstRenderRef = React.useRef(true);
  const plateInnerRef = React.useRef<HTMLDivElement | null>(null);
  const plateSeamRef = React.useRef<HTMLSpanElement | null>(null);
  const plateFumeRef = React.useRef<HTMLDivElement | null>(null);
  const plateCrosshairRef = React.useRef<HTMLDivElement | null>(null);

  // Initialize inner plate GPU refs (zero transform on sticky parent!)
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      if (plateSeamRef.current) {
        gsap.set(plateSeamRef.current, {
          scaleX: 1,
          transformOrigin: "left center",
        });
      }
      if (plateFumeRef.current) {
        gsap.set(plateFumeRef.current, {
          opacity: 0.9,
          scale: 1,
          transformOrigin: "bottom right",
        });
      }
      if (plateCrosshairRef.current) {
        gsap.set(plateCrosshairRef.current, { rotation: 0, opacity: 0.45 });
      }
    });

    return () => ctx.revert();
  }, []);

  // Crisp GSAP specimen cross-reveal on credential switch
  React.useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    if (plateSeamRef.current) {
      gsap.fromTo(
        plateSeamRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.38,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    }

    if (plateInnerRef.current) {
      const items = plateInnerRef.current.querySelectorAll("[data-cred-swap]");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 8, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.32,
            stagger: 0.04,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      }
    }

    if (plateFumeRef.current) {
      gsap.fromTo(
        plateFumeRef.current,
        { opacity: 0.55, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          ease: "sine.out",
          overwrite: "auto",
        }
      );
    }

    if (plateCrosshairRef.current) {
      gsap.to(plateCrosshairRef.current, {
        rotation: "+=90",
        opacity: 0.85,
        duration: 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }, [activeIdx]);

  return (
    <section
      id="credentials"
      aria-label="Certifications & Accreditations"
      className="relative w-full bg-[#F4F3EF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 rounded-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12">
          <div>
            <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] mb-2">
              06 / CREDENTIALS
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[clamp(2.25rem,5vw,4.5rem)] text-[#0A0A0B]">
              Audited Accreditations.
            </h2>
          </div>

          <p className="font-sans text-[15px] sm:text-base leading-[1.55] text-[#0A0A0B] max-w-[38ch]">
            Eleven institutional specializations and competitive engineering
            honors verified across AI, systems architecture, and product
            delivery.
          </p>
        </div>

        {/* 12-Column Interactive Split: 11-Row Ledger + Sticky 0px Specimen Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-t border-[rgba(10,10,11,0.14)] pt-8">
          {/* Left: 11-Row Selectable Ledger */}
          <div className="lg:col-span-7 border-t border-[rgba(10,10,11,0.14)]">
            {credentials.map((c, idx) => {
              const isSelected = activeIdx === idx;
              const shortIssuer = c.issuer
                .replace("Govt. of ", "")
                .replace(" & iCode Guru", "");

              return (
                <button
                  key={c.title}
                  type="button"
                  onMouseEnter={() => {
                    if (canHoverPointer()) setActiveIdx(idx);
                  }}
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`w-full min-h-[52px] text-left py-3.5 px-4 border-b border-l-2 border-[rgba(10,10,11,0.14)] flex flex-col gap-1 sm:grid sm:grid-cols-12 sm:items-center sm:gap-3 transition-colors rounded-none cursor-pointer ${
                    isSelected
                      ? "bg-[#0A0A0B] text-[#FFFFFF] border-l-[#E63216]"
                      : "bg-transparent text-[#0A0A0B] border-l-transparent hover:bg-[#EAE9E4]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 sm:contents">
                    <span
                      className={`sm:col-span-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] ${
                        isSelected ? "text-[#E63216]" : "text-[#0A0A0B]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`sm:hidden font-mono text-[11px] uppercase tracking-[0.06em] truncate ${
                        isSelected ? "text-[#FFFFFF]" : "text-[#0A0A0B]"
                      }`}
                    >
                      {shortIssuer} · {c.date}
                    </span>
                  </div>

                  <span className="sm:col-span-6 font-[family-name:var(--font-space-grotesk)] font-bold text-sm sm:text-base sm:truncate">
                    {c.title}
                  </span>

                  <span
                    className={`hidden sm:block sm:col-span-4 text-right font-mono text-[11px] uppercase tracking-[0.06em] truncate ${
                      isSelected ? "text-[#FFFFFF]" : "text-[#0A0A0B]"
                    }`}
                  >
                    {shortIssuer} · {c.date}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky 0px Specimen Inspection Plate (Top on Mobile, No transform on sticky wrapper) */}
          <div className="order-first lg:order-none relative lg:col-span-5 lg:sticky lg:top-20 bg-[#0A0A0B] text-[#FFFFFF] border border-[#0A0A0B] p-6 sm:p-8 rounded-none overflow-hidden">
            {/* Top 2px Vermilion Specimen Scan-Rule */}
            <span
              ref={plateSeamRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-20"
            />

            {/* Red Corner Fume Shadow Sticking Firmly to Bottom Border & Corner */}
            <div
              ref={plateFumeRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none z-0"
              style={{
                background:
                  "radial-gradient(ellipse 340px 140px at 100% 100%, rgba(230, 50, 22, 0.50) 0%, rgba(230, 50, 22, 0.20) 35%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)",
              }}
            />

            {/* Pure-CSS Top-Right Architectural Registration Crosshair */}
            <div
              ref={plateCrosshairRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10"
            >
              <span className="absolute top-1/2 left-0 w-full h-px bg-[#FFFFFF] -translate-y-1/2" />
              <span className="absolute left-1/2 top-0 h-full w-px bg-[#FFFFFF] -translate-x-1/2" />
            </div>

            <div ref={plateInnerRef} className="relative z-10">
              <div
                data-cred-swap
                className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-3 pr-5"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                  CREDENTIAL {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(credentials.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                  {activeCred.date}
                </span>
              </div>

              <div
                data-cred-swap
                className="my-6 p-5 bg-[#121316] border border-[rgba(244,243,239,0.14)] flex items-center gap-5 rounded-none"
              >
                {activeCred.badge && (
                  <div className="relative w-16 h-16 shrink-0">
                    <Image
                      src={activeCred.badge}
                      alt={activeCred.title}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                <div className="min-w-0">
                  <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                    {activeCred.issuer}
                  </span>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] text-xl text-[#FFFFFF] mt-1">
                    {activeCred.title}
                  </h3>
                </div>
              </div>

              <p
                data-cred-swap
                className="font-sans text-sm sm:text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[38ch] mb-6"
              >
                {activeCred.description}
              </p>

              <div
                data-cred-swap
                className="pt-4 border-t border-[rgba(244,243,239,0.14)]"
              >
                <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF]">
                  {skillTokens.slice(0, 4).join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Issuing Authorities Coordinate Bar */}
        <div className="mt-10 pt-4 border-t border-[rgba(10,10,11,0.14)] flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
            ISSUING AUTHORITIES
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
            {issuers.join(" · ")}
          </span>
        </div>
      </div>
    </section>
  );
}
