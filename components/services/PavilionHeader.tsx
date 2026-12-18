"use client";

import * as React from "react";
import { Container } from "@/components/Container";
import { ParametricScaleField } from "@/components/projects/ParametricScaleField";

const ANCHORS = [
  { href: "#ai-systems", label: "01 AI SYSTEMS" },
  { href: "#full-stack", label: "02 FULL-STACK" },
  { href: "#ui-ux", label: "03 UI & UX CRAFT" },
  { href: "#consulting", label: "04 CODE AUDIT" },
  { href: "#scope-estimator", label: "05 ESTIMATOR" },
  { href: "#standards", label: "06 STANDARDS" },
  { href: "#faq", label: "07 FAQ" },
] as const;

export function PavilionHeader() {
  const headerRef = React.useRef<HTMLElement | null>(null);

  return (
    <header
      ref={headerRef}
      className="relative w-full border-b border-[rgba(244,243,239,0.14)] pt-28 sm:pt-32 lg:pt-36 pb-0 bg-[#0A0A0B] text-[#FFFFFF] rounded-none overflow-hidden"
    >
      {/* Red Corner Fume Shadow Radiating from Bottom-Left Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[300px] sm:h-[440px] lg:h-[540px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.42) 0%, rgba(230, 50, 22, 0.16) 40%, rgba(230, 50, 22, 0.04) 65%, transparent 75%)",
        }}
      />

      {/* Softened Top-Right Red Ambient Fume (Preserves Crisp Metallic Zinc Contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[300px] sm:h-[440px] lg:h-[540px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.28) 0%, rgba(230, 50, 22, 0.11) 40%, rgba(230, 50, 22, 0.03) 65%, transparent 75%)",
        }}
      />

      {/* Molded Perspective Anodized Black & Dark Zinc Scale Relief */}
      <ParametricScaleField containerRef={headerRef} />

      <Container className="max-w-7xl relative z-10">
        {/* Display Headline & Concise Summary */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[#FFFFFF]">
            Architectural Engineering Services.
          </h1>
          <p className="mt-4 font-sans text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF] max-w-[46ch]">
            Production-grade AI agentic workflows, scalable full-stack web
            platforms, high-craft design systems, and rigorous code audits built
            for durability.
          </p>
        </div>

        {/* Flush Bottom Jump Navigation */}
        <nav
          aria-label="Services Domain Navigation"
          className="border-t border-[rgba(244,243,239,0.14)] py-3 overflow-x-auto no-scrollbar"
        >
          <div className="flex items-center gap-5 sm:gap-7 min-w-max">
            {ANCHORS.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="min-h-[40px] inline-flex items-center py-2 border-b-2 border-transparent hover:border-[#E63216] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/80 hover:text-[#FFFFFF] transition-colors"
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
