"use client";

import * as React from "react";
import gsap from "gsap";
import { Container } from "@/components/Container";
import { canHoverPointer } from "@/lib/useMediaQuery";

const PRINCIPLES = [
  {
    id: "architecture",
    label: "Architecture",
    line: "Design for year two, not the demo.",
    description:
      "The goal is never code that merely runs once—it is a system that remains legible, typed, and resilient when scaled or extended.",
    tokens: ["Maintainable", "Scalable", "Observable"],
  },
  {
    id: "ai",
    label: "AI-Native",
    line: "Models are primary actors.",
    description:
      "LLMs belong inside explicit state boundaries where retrieval, deterministic schema validation, and eval suites govern every action.",
    tokens: ["Retrieve", "Reason", "Evaluate"],
  },
  {
    id: "craft",
    label: "Craftsmanship",
    line: "Surprise is a defect.",
    description:
      "Predictability wins over clever abstractions. Every service enforces strict schemas, verified edge recovery, and clear documentation.",
    tokens: ["Strict Types", "Zero-Leak State", "Documented"],
  },
] as const;

export function About() {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLElement | null>>({});
  const seamRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const fumeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});

  // Initialize GSAP-owned resting states cleanly (zero Tailwind v4 scale/opacity conflicts)
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      PRINCIPLES.forEach((p) => {
        const seamEl = seamRefs.current[p.id];
        const fumeEl = fumeRefs.current[p.id];

        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.55,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Orchestrate smooth hover spotlight, top Vermilion scan-rule, and corner fume bloom
  React.useEffect(() => {
    PRINCIPLES.forEach((p) => {
      const cardEl = cardRefs.current[p.id];
      const seamEl = seamRefs.current[p.id];
      const fumeEl = fumeRefs.current[p.id];
      const isTarget = activeId === p.id;

      if (cardEl) {
        gsap.to(cardEl, {
          opacity: activeId === null || isTarget ? 1 : 0.58,
          duration: 0.42,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }

      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isTarget ? 1 : 0,
          duration: isTarget ? 0.48 : 0.42,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }

      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isTarget ? 1 : 0.55,
          scale: isTarget ? 1 : 0.94,
          duration: isTarget ? 0.55 : 0.48,
          ease: isTarget ? "sine.out" : "sine.inOut",
          overwrite: "auto",
        });
      }
    });
  }, [activeId]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="Engineering Principles"
      className="w-full scroll-mt-20 bg-[#F4F3EF] text-[#0A0A0B] py-16 sm:py-24 border-b border-[rgba(10,10,11,0.14)] rounded-none"
    >
      <Container className="max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12">
          <div>
            <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] mb-2">
              01 / ARCHITECTURE PRINCIPLES
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[clamp(2.25rem,5vw,4.5rem)] text-[#0A0A0B]">
              Engineering for the Long Term.
            </h2>
          </div>

          <p className="font-sans text-[15px] sm:text-base leading-[1.55] text-[#0A0A0B] max-w-[38ch]">
            A disciplined, empirical approach to software systems where
            predictability, strict schemas, and maintainability outlast
            short-term shortcuts.
          </p>
        </div>

        {/* 3-Column Carbon Obsidian Principle Ledger with GSAP Spotlight */}
        <div
          onMouseLeave={() => {
            if (canHoverPointer()) setActiveId(null);
          }}
          className="grid grid-cols-1 md:grid-cols-3 border border-[rgba(10,10,11,0.2)] bg-[#0A0A0B] text-[#F4F3EF] divide-y md:divide-y-0 md:divide-x divide-[rgba(244,243,239,0.14)] rounded-none"
        >
          {PRINCIPLES.map((p, i) => (
            <article
              key={p.id}
              ref={(el) => {
                cardRefs.current[p.id] = el;
              }}
              onMouseEnter={() => {
                if (canHoverPointer()) setActiveId(p.id);
              }}
              className="relative p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden"
            >
              {/* GSAP-Owned 1px Vermilion Top Scan-Rule */}
              <span
                ref={(el) => {
                  seamRefs.current[p.id] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-[#E63216] z-20"
              />

              {/* Grounded Bottom-Right Vermilion Corner Fume (Anchored at 100% 100%) */}
              <div
                ref={(el) => {
                  fumeRefs.current[p.id] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 240px 110px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)",
                }}
              />

              <div className="relative z-10 space-y-2.5">
                <div className="flex items-center gap-2">
                  {/* 1px Swiss Drafting Reticle Circle + Vermilion Datum Dot */}
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
                  >
                    <span className="w-1 h-1 bg-[#E63216]" />
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                    0{i + 1} / {p.label.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] text-xl sm:text-2xl text-[#FFFFFF]">
                  {p.line}
                </h3>
                <p className="font-sans text-sm leading-[1.55] text-[#FFFFFF] max-w-[36ch]">
                  {p.description}
                </p>
              </div>

              <div className="relative z-10 pt-2">
                {/* Pure-CSS 1px Segmented Architectural Datum Rule */}
                <div
                  aria-hidden="true"
                  className="mb-3 flex items-center gap-1.5"
                >
                  <span className="h-px w-8 bg-[#E63216]" />
                  <span className="h-px w-4 bg-[rgba(244,243,239,0.28)]" />
                  <span className="h-px flex-1 bg-[rgba(244,243,239,0.12)]" />
                </div>
                <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF]">
                  {p.tokens.join(" · ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
