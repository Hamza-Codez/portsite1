"use client";

import * as React from "react";
import { Container } from "@/components/Container";

const ANCHORS = [
  { href: "#ai-systems", label: "01 AI SYSTEMS" },
  { href: "#full-stack", label: "02 FULL-STACK" },
  { href: "#ui-ux", label: "03 UI/UX CRAFT" },
  { href: "#consulting", label: "04 CODE AUDIT" },
  { href: "#scope-estimator", label: "05 ESTIMATOR" },
  { href: "#standards", label: "06 STANDARDS" },
  { href: "#faq", label: "07 FAQ" },
] as const;

export function PavilionHeader() {
  return (
    <header className="relative w-full border-b border-[rgba(244,243,239,0.14)] pt-18 sm:pt-20 lg:pt-24 pb-0 bg-[#0A0A0B] text-[#F4F3EF] overflow-hidden">
      {/* Red Corner Fume Shadow Radiating from Bottom-Left Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[320px] sm:h-[480px] lg:h-[600px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.20) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      {/* Red Corner Fume Shadow Radiating from Top-Right Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[320px] sm:h-[480px] lg:h-[600px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.20) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      <Container className="max-w-7xl relative z-10">
        {/* Perimeter Coordinates */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3 mb-8 sm:mb-10">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            06 / SERVICES
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
            SOLUTIONS MATRIX // 2026
          </span>
        </div>

        {/* Stepped Monumental Title */}
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2.25rem,6vw,5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[#F4F3EF] mb-5">
          Architectural Engineering Services.
        </h1>

        {/* Executive Thesis */}
        <p className="font-sans text-[16px] sm:text-[18px] leading-[1.55] text-[#FFFFFF] max-w-[50ch] mb-8 sm:mb-10">
          Production-grade AI agentic workflows, scalable full-stack web
          platforms, high-craft design systems, and rigorous code audits built
          for durability.
        </p>

        {/* Horizontal Jump Datum Navigation */}
        <nav
          aria-label="Services Domain Navigation"
          className="border-t border-[rgba(244,243,239,0.14)] py-2 overflow-x-auto no-scrollbar"
        >
          <div className="flex items-center gap-6 sm:gap-8 min-w-max">
            {ANCHORS.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="min-h-[40px] inline-flex items-center font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] transition-colors"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </nav>
      </Container>
    </header>
  );
}
