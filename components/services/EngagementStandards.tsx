"use client";

import * as React from "react";
import { Container } from "@/components/Container";
import { engagementProtocols } from "@/lib/services-pavilion";

export function EngagementStandards() {
  return (
    <section
      id="standards"
      aria-label="Institutional Hygiene & Engagement Standards"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] py-14 sm:py-24 rounded-none"
    >
      <Container className="max-w-7xl">
        {/* Perimeter Coordinate */}
        <div className="flex items-center justify-between border-b border-[rgba(10,10,11,0.14)] pb-3 mb-10 sm:mb-12">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#B81D0A]">
            03 · STANDARDS
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]/70 tabular-nums">
            0{engagementProtocols.length} BINDING PROTOCOLS
          </span>
        </div>

        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12 sm:mb-14">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[#0A0A0B]">
              Engagement Standards.
            </h2>
          </div>
          <p className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-[#0A0A0B]/80 max-w-[45ch]">
            Guaranteed operational invariants governing intellectual property, code
            handover, SLA responsiveness, and deterministic delivery.
          </p>
        </div>

        {/* Minimalist Machined Gallery Suspension Rail (Desktop) */}
        <div
          aria-hidden="true"
          className="relative hidden lg:flex items-center w-full h-7 select-none"
        >
          {/* Left Wall-Mount Standoff Bracket */}
          <div className="relative z-20 flex items-center shrink-0">
            <div
              className="w-2.5 h-7 rounded-none flex flex-col items-center justify-between py-1"
              style={{
                background:
                  "linear-gradient(90deg, #8E94A0 0%, #D8DCE3 45%, #7A808D 100%)",
                border: "1px solid rgba(10,10,11,0.28)",
                boxShadow: "0 4px 8px rgba(10,10,11,0.14)",
              }}
            >
              <span className="w-1 h-1 bg-[#0A0A0B]/65" />
              <span className="w-1 h-1 bg-[#0A0A0B]/65" />
            </div>
            {/* Standoff Neck Collar */}
            <div
              className="w-1.5 h-3.5"
              style={{
                background:
                  "linear-gradient(180deg, #B8BEC9 0%, #7C828F 100%)",
                borderTop: "1px solid rgba(10,10,11,0.25)",
                borderBottom: "1px solid rgba(10,10,11,0.25)",
              }}
            />
          </div>

          {/* Slender Extruded Brushed-Aluminum T-Track Beam */}
          <div className="relative flex-1 h-[12px] flex items-center">
            {/* Soft Realistic Cast Wall Shadow Under Rail */}
            <div
              className="absolute inset-x-0 top-[11px] h-3 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,10,11,0.14) 0%, rgba(10,10,11,0.03) 55%, rgba(10,10,11,0) 100%)",
              }}
            />

            {/* Main Extruded Metallic Bar */}
            <div
              className="relative w-full h-full flex items-center"
              style={{
                background:
                  "linear-gradient(180deg, #F5F6F8 0%, #D7DBE2 24%, #A9AFBC 62%, #7D8390 100%)",
                borderTop: "1px solid rgba(255,255,255,0.95)",
                borderBottom: "1px solid rgba(10,10,11,0.34)",
              }}
            >
              {/* Recessed Machined Center T-Slot Track Groove */}
              <div
                className="w-full h-[3px]"
                style={{
                  background:
                    "linear-gradient(180deg, #1E2025 0%, #3E424C 60%, #9CA2AF 100%)",
                }}
              />

              {/* Subtle Micro-Etched Center Datum Pin */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-[1px] flex items-center gap-1 px-1.5 h-[13px] bg-[#0A0A0B] border border-[rgba(255,255,255,0.22)]">
                <span className="w-1.5 h-1.5 bg-[#B81D0A]" />
              </div>
            </div>
          </div>

          {/* Right Wall-Mount Standoff Bracket */}
          <div className="relative z-20 flex items-center shrink-0">
            <div
              className="w-1.5 h-3.5"
              style={{
                background:
                  "linear-gradient(180deg, #B8BEC9 0%, #7C828F 100%)",
                borderTop: "1px solid rgba(10,10,11,0.25)",
                borderBottom: "1px solid rgba(10,10,11,0.25)",
              }}
            />
            <div
              className="w-2.5 h-7 rounded-none flex flex-col items-center justify-between py-1"
              style={{
                background:
                  "linear-gradient(90deg, #7A808D 0%, #D8DCE3 55%, #8E94A0 100%)",
                border: "1px solid rgba(10,10,11,0.28)",
                boxShadow: "0 4px 8px rgba(10,10,11,0.14)",
              }}
            >
              <span className="w-1 h-1 bg-[#0A0A0B]/65" />
              <span className="w-1 h-1 bg-[#0A0A0B]/65" />
            </div>
          </div>
        </div>

        {/* 4 Suspended Tactile Spec Plates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:pt-8">
          {engagementProtocols.map((protocol, i) => {
            const num = `0${i + 1}`;
            return (
              <div key={protocol.title} className="group relative flex flex-col">
                {/* Realistic Sliding Rail Carriage + Twin Tension Wires (Desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex flex-col items-center absolute -top-[42px] left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                >
                  {/* Machined Anodized Rail Glider Riding Inside T-Slot */}
                  <div
                    className="w-11 h-[14px] flex items-center justify-between px-1.5 rounded-none"
                    style={{
                      background:
                        "linear-gradient(180deg, #2C2F36 0%, #141519 65%, #0A0A0B 100%)",
                      border: "1px solid rgba(10,10,11,0.85)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.28), 0 3px 6px rgba(10,10,11,0.22)",
                    }}
                  >
                    <span className="w-1 h-1 bg-[#C6CBD4]" />
                    <span className="w-1.5 h-1.5 bg-[#6E7380] group-hover:bg-[#B81D0A] group-focus-within:bg-[#B81D0A] transition-colors duration-200" />
                    <span className="w-1 h-1 bg-[#C6CBD4]" />
                  </div>

                  {/* Twin Stainless-Steel Suspension Rods Descending to Plate Clamp */}
                  <div className="w-8 flex items-stretch justify-between h-[28px]">
                    <span
                      className="w-[1.5px] h-full"
                      style={{
                        background:
                          "linear-gradient(90deg, #6E7480 0%, #E6E9EF 50%, #5A606B 100%)",
                        boxShadow: "2px 0 3px rgba(10,10,11,0.12)",
                      }}
                    />
                    <span
                      className="w-[1.5px] h-full"
                      style={{
                        background:
                          "linear-gradient(90deg, #6E7480 0%, #E6E9EF 50%, #5A606B 100%)",
                        boxShadow: "2px 0 3px rgba(10,10,11,0.12)",
                      }}
                    />
                  </div>
                </div>

                {/* Hanging Dark Black Metallic-Coated Spec Plate */}
                <article
                  tabIndex={0}
                  className="relative flex-1 flex flex-col metallic-black-surface text-[#FFFFFF] border border-[rgba(255,255,255,0.18)] rounded-none transition-all duration-300 ease-out hover:-translate-y-1.5 focus-visible:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E63216]"
                  style={{
                    boxShadow:
                      "0 20px 42px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
                  }}
                >
                  {/* Mobile-Only Flush Brushed-Aluminum Top Mounting Strip (replaces protruding clamp when rail is hidden) */}
                  <div
                    aria-hidden="true"
                    className="lg:hidden h-[3px] w-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #8F96A3 0%, #E8EBF0 50%, #8F96A3 100%)",
                    }}
                  />

                  {/* Slim Machined Brushed-Steel Top Jaw-Clamp Gripping Plate Edge (Desktop Rail) */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -top-[5px] left-1/2 -translate-x-1/2 w-14 h-[9px] items-center justify-between px-2 rounded-none z-10"
                    style={{
                      background:
                        "linear-gradient(180deg, #F2F4F7 0%, #C8CDD6 52%, #8F96A3 100%)",
                      border: "1px solid rgba(10,10,11,0.45)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.95), 0 2px 5px rgba(0,0,0,0.45)",
                    }}
                  >
                    <span className="w-[3px] h-[3px] bg-[#0A0A0B]/60" />
                    <span className="w-4 h-[1px] bg-[#0A0A0B]/30" />
                    <span className="w-[3px] h-[3px] bg-[#0A0A0B]/60" />
                  </div>

                  {/* Subtle Top Plate Coordinate Strip */}
                  <div className="flex items-center justify-between px-5 pt-4 pb-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/55 tabular-nums">
                      CLAUSE {num}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-[#FFFFFF]/25 group-hover:bg-[#E63216] group-focus-within:bg-[#E63216] transition-colors duration-200"
                    />
                  </div>

                  {/* Spec Plate Body */}
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Compact Baseline-Clipped Numeral + Centered Textured Crimson SLA Stamp */}
                      <div className="flex items-end justify-between gap-2.5 border-b border-[rgba(255,255,255,0.14)] pb-0 mb-4">
                        <div className="shrink-0 overflow-hidden leading-none pr-1">
                          <span className="block font-mono font-bold tabular-nums text-[clamp(1.75rem,2.2vw,2.2rem)] leading-[0.82] translate-y-[10%] text-[#FFFFFF] select-none">
                            {num}
                          </span>
                        </div>

                        <span
                          className="mb-1.5 inline-flex items-center justify-center px-2.5 py-1 border border-[#C9220C]/85 font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#FF6B54] text-center leading-none whitespace-nowrap"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(180deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px), linear-gradient(145deg, rgba(184,29,10,0.34) 0%, rgba(110,16,6,0.22) 55%, rgba(184,29,10,0.28) 100%)",
                            boxShadow:
                              "inset 0 1px 0 rgba(255,140,120,0.22), 0 2px 6px rgba(0,0,0,0.35)",
                          }}
                        >
                          {protocol.sla}
                        </span>
                      </div>

                      {/* Protocol Title */}
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-[1.08rem] sm:text-[1.15rem] font-bold uppercase tracking-[-0.025em] leading-[1.14] text-[#FFFFFF] mb-2">
                        {protocol.title}
                      </h3>

                      {/* Concise Editorial Body */}
                      <p className="font-sans text-[13.5px] leading-[1.5] text-[#F4F3EF]/76">
                        {protocol.description}
                      </p>
                    </div>
                  </div>

                  {/* Recessed Pledge Footer Bar (matching TransmissionConsole lower shelf) */}
                  <div className="bg-[#000000]/40 text-[#FFFFFF] px-5 py-3.5 border-t border-[rgba(255,255,255,0.14)] rounded-none">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216]">
                        BINDING PLEDGE
                      </span>
                      <span className="w-1.5 h-1.5 bg-[#E63216]" aria-hidden="true" />
                    </div>
                    <p className="font-mono text-[11px] font-medium leading-[1.45] tracking-[0.04em] text-[#F4F3EF]/85">
                      {protocol.pledge}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
