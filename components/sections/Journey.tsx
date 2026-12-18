"use client";

import * as React from "react";
import { journey } from "@/lib/profile";

export function Journey() {
  return (
    <section
      id="journey"
      aria-label="Career & Academic Chronology"
      className="relative w-full bg-[#121316] text-[#F4F3EF] border-b border-[rgba(244,243,239,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 rounded-none overflow-hidden"
    >
      {/* Red Corner Fume Shadow Radiating from Bottom-Left Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[320px] sm:w-[480px] lg:w-[640px] h-[280px] sm:h-[420px] lg:h-[520px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.18) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      {/* Red Corner Fume Shadow Radiating from Top-Right Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[320px] sm:w-[480px] lg:w-[640px] h-[280px] sm:h-[420px] lg:h-[520px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.18) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Perimeter Coordinates */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
            05 · TRAJECTORY
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            2017 — 2026
          </span>
        </div>

        {/* Reference 3 Vertical Axis + Chronology Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Vertical Axis Label */}
          <div className="hidden lg:flex lg:col-span-2 lg:flex-col items-start justify-between lg:pt-2">
            <span className="vertical-axis-label inline-block font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FFFFFF] select-none">
              CHRONOLOGY · 2017—2026
            </span>
          </div>

          {/* Right Chronology Table */}
          <div className="lg:col-span-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10">
              <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[clamp(2.25rem,5vw,4.5rem)] text-[#F4F3EF]">
                Evolution &amp; Foundations.
              </h2>
              <p className="font-sans text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF] max-w-[38ch]">
                A deliberate progression from empirical biological sciences into
                distributed computer systems and agentic artificial intelligence.
              </p>
            </div>

            <div className="border-t border-[rgba(244,243,239,0.14)]">
              {journey.map((item, idx) => (
                <div
                  key={item.period}
                  className="border-b border-[rgba(244,243,239,0.14)] py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                >
                  <div className="md:col-span-3">
                    <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                      0{idx + 1} / {item.period}
                    </span>
                    <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#FFFFFF] mt-1">
                      {item.place}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] text-xl sm:text-2xl text-[#F4F3EF]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="md:col-span-5">
                    <p className="font-sans text-sm sm:text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[42ch]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
