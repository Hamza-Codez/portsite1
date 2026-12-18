"use client";

import * as React from "react";
import { Container } from "@/components/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { ParametricScaleField } from "@/components/projects/ParametricScaleField";

const ANCHORS = [
  { href: "#about", label: "01 Philosophy" },
  { href: "#education", label: "02 Education" },
  { href: "#credentials", label: "03 Credentials" },
] as const;

export function AboutHeader() {
  const headerRef = React.useRef<HTMLElement | null>(null);

  return (
    <header
      ref={headerRef}
      className="relative w-full bg-[#0A0A0B] text-[#FFFFFF] pt-28 sm:pt-32 lg:pt-36 pb-0 border-b border-[rgba(244,243,239,0.14)] rounded-none overflow-hidden"
    >
      {/* Bottom-Left Vermilion Corner Fume */}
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
          <h1 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(2.25rem,5.5vw,4.75rem)] text-[#FFFFFF]">
            Architecture &amp; Foundations.
          </h1>
          <p className="mt-4 font-sans text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF] max-w-[42ch]">
            A synthesis of empirical biological reasoning, distributed systems
            engineering, and deliberate full-stack craftsmanship.
          </p>
        </div>

        {/* Flush Bottom Section Anchor Navigation */}
        <nav
          aria-label="About Section Navigation"
          className="border-t border-[rgba(244,243,239,0.14)] py-3 overflow-x-auto no-scrollbar"
        >
          <div className="flex items-center gap-6 sm:gap-8 min-w-max">
            {ANCHORS.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="min-h-[40px] inline-flex items-center gap-1.5 py-2 border-b-2 border-transparent hover:border-[#E63216] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/80 hover:text-[#FFFFFF] transition-colors"
              >
                <span>{anchor.label}</span>
                <DirectionalArrow direction="down" className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </nav>
      </Container>
    </header>
  );
}
