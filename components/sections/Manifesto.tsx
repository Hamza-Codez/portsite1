"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { canHoverPointer } from "@/lib/useMediaQuery";
import {
  DomainModels3D,
  StateMachine3D,
  ProductionPortal3D,
} from "@/components/sections/ManifestoArtifacts";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ManifestoPillar {
  coordinate: string;
  title: string;
  thesis: string;
  stack: string;
  artifact: "domain" | "state" | "portal";
}

const PILLARS: readonly ManifestoPillar[] = [
  {
    coordinate: "01 · SPECIFICATION",
    title: "Domain Models First",
    thesis:
      "Formal data invariants and edge failure paths mapped before framework selection.",
    stack: "Zod · OpenAPI · TypeScript · SQL",
    artifact: "domain",
  },
  {
    coordinate: "02 · DETERMINISM",
    title: "Bounded State Machines",
    thesis:
      "Probabilistic model outputs and async queues gated by explicit validation schemas.",
    stack: "State Graphs · Idempotency · MCP · Evals",
    artifact: "state",
  },
  {
    coordinate: "03 · EXECUTION",
    title: "Production Soundness",
    thesis:
      "Sub-second streaming interfaces paired with type-safe, zero-leak server topologies.",
    stack: "Next.js 16 · React 19 · FastAPI · Docker",
    artifact: "portal",
  },
] as const;

export function Manifesto() {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const [isSectionVisible, setIsSectionVisible] = React.useState<boolean>(true);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const gridRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const backPlaneRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const backFillRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const bottomBorderRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const leftBorderRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const topHeadingRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const topHeadingRuleRefs = React.useRef<(HTMLSpanElement | null)[]>([]);

  // Pause inner 3D artifact timelines automatically when scrolled off-screen
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Sequenced ScrollTrigger reveal: bottom & left red supporting borders draw out,
  // followed by the 3D obsidian specimen plaques elevating into place
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      PILLARS.forEach((_, idx) => {
        const bottomRule = bottomBorderRefs.current[idx];
        const leftRule = leftBorderRefs.current[idx];
        const backPlane = backPlaneRefs.current[idx];
        const backFill = backFillRefs.current[idx];
        const card = cardRefs.current[idx];
        const topRule = topHeadingRuleRefs.current[idx];

        if (bottomRule) {
          gsap.set(bottomRule, { scaleX: 0, transformOrigin: "left center" });
        }
        if (leftRule) {
          gsap.set(leftRule, { scaleY: 0, transformOrigin: "bottom center" });
        }
        if (backPlane) {
          gsap.set(backPlane, { opacity: 0, x: 0, y: 0 });
        }
        if (backFill) {
          gsap.set(backFill, {
            clipPath: "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)",
          });
        }
        if (topRule) {
          gsap.set(topRule, { scaleX: 0, transformOrigin: "left center" });
        }
        if (card) {
          gsap.set(card, { y: 22, opacity: 0.001, rotateX: 0, rotateY: 0 });
        }
      });

      if (!gridRef.current) return;

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 82%",
          once: true,
        },
      });

      PILLARS.forEach((_, idx) => {
        const offset = idx * 0.16;
        const card = cardRefs.current[idx];
        const backPlane = backPlaneRefs.current[idx];
        const backFill = backFillRefs.current[idx];
        const bottomRule = bottomBorderRefs.current[idx];
        const leftRule = leftBorderRefs.current[idx];

        if (card) {
          revealTl.to(
            card,
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              ease: "power3.out",
            },
            offset
          );
        }

        if (backPlane) {
          revealTl.to(
            backPlane,
            {
              opacity: 1,
              x: -6,
              y: 6,
              duration: 0.55,
              ease: "power3.out",
            },
            offset + 0.16
          );
        }

        // Bottom supporting red border draws rightward from bottom-left corner
        if (bottomRule) {
          revealTl.to(
            bottomRule,
            {
              scaleX: 1,
              duration: 0.48,
              ease: "power2.out",
            },
            offset + 0.22
          );
        }

        // Left supporting red border draws upward from bottom-left corner
        if (leftRule) {
          revealTl.to(
            leftRule,
            {
              scaleY: 1,
              duration: 0.48,
              ease: "power2.out",
            },
            offset + 0.28
          );
        }

        // Sequenced corner-to-corner Vermilion flood across the underlapped card
        // (Bottom-Left corner -> Diagonal sweep -> Top-Right corner)
        if (backFill) {
          revealTl
            .to(
              backFill,
              {
                clipPath: "polygon(0% 100%, 100% 100%, 55% 45%, 0% 0%)",
                duration: 0.45,
                ease: "power2.inOut",
              },
              offset + 0.34
            )
            .to(
              backFill,
              {
                clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
                duration: 0.42,
                ease: "power2.out",
              },
              offset + 0.72
            );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Poster-grade bold top card heading reaction + underlapped red sweep boost on hover
  React.useEffect(() => {
    PILLARS.forEach((_, idx) => {
      const isHovered = hoveredIdx === idx;
      const topHeadingEl = topHeadingRefs.current[idx];
      const topRuleEl = topHeadingRuleRefs.current[idx];
      const backFillEl = backFillRefs.current[idx];

      if (topHeadingEl) {
        gsap.to(topHeadingEl, {
          x: isHovered ? 4 : 0,
          scale: isHovered ? 1.09 : 1,
          letterSpacing: isHovered ? "0.14em" : "0.09em",
          transformOrigin: "left center",
          duration: 0.34,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (topRuleEl) {
        gsap.to(topRuleEl, {
          scaleX: isHovered ? 1 : 0,
          duration: 0.38,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (backFillEl && isHovered) {
        gsap.fromTo(
          backFillEl,
          { clipPath: "polygon(0% 100%, 28% 100%, 0% 72%, 0% 100%)" },
          {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
            duration: 0.55,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      }
    });
  }, [hoveredIdx]);

  const handleCardLeave = React.useCallback((idx: number) => {
    if (!canHoverPointer()) return;
    setHoveredIdx((prev) => (prev === idx ? null : prev));
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      data-scroll-reveal="custom"
      aria-label="Engineering Principles"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 rounded-none contain-paint"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Perimeter Coordinates */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-8 sm:mb-10">
          <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0B]">
            02 · PRINCIPLES
          </span>
          <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0B]">
            SYSTEMS PHILOSOPHY
          </span>
        </div>

        {/* Monumental Display Statement */}
        <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(2.1rem,4.6vw,4.15rem)] text-[#0A0A0B] max-w-[26ch] mb-12 sm:mb-16">
          Engineering built to survive{" "}
          <span className="text-[#E63216]">year two</span> without
          architectural debt or silent state failures.
        </h2>

        {/* 3 Independent 3D-Backed Obsidian Specimen Plaques */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9 pl-1.5 pb-1.5"
        >
          {PILLARS.map((pillar, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={pillar.coordinate}
                className="relative"
                style={{ perspective: "1000px" }}
              >
                {/* 3D Extruded Red-Lined Supporting Backing (Sweeps Corner-to-Corner into Vermilion) */}
                <div
                  ref={(el) => {
                    backPlaneRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[#000000] rounded-none overflow-hidden"
                >
                  {/* Sequenced Corner-to-Corner Vermilion Red Fill (Bottom-Left -> Top-Right) */}
                  <span
                    ref={(el) => {
                      backFillRefs.current[idx] = el;
                    }}
                    className="absolute inset-0 bg-[#E63216]"
                  />
                  {/* Bottom Supporting Red Border (Reveals Left -> Right) */}
                  <span
                    ref={(el) => {
                      bottomBorderRefs.current[idx] = el;
                    }}
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FF5B3D]"
                  />
                  {/* Left Supporting Red Border (Reveals Bottom -> Top) */}
                  <span
                    ref={(el) => {
                      leftBorderRefs.current[idx] = el;
                    }}
                    className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#FF5B3D]"
                  />
                </div>

                {/* Foreground 3D Obsidian Specimen Card */}
                <article
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    if (canHoverPointer()) setHoveredIdx(idx);
                  }}
                  onMouseLeave={() => handleCardLeave(idx)}
                  className={`relative z-10 h-full flex flex-col justify-between bg-[#000000] text-[#FFFFFF] border transition-colors duration-300 p-6 sm:p-7 rounded-none overflow-hidden shadow-[0_18px_36px_rgba(0,0,0,0.28)] ${
                    isHovered
                      ? "border-[rgba(230,50,22,0.55)]"
                      : "border-[rgba(255,255,255,0.12)]"
                  }`}
                >
                  {/* Crisp White Studio Spotlight Behind 3D Artifact */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 select-none transition-opacity duration-500"
                    style={{
                      opacity: isHovered ? 1 : 0.78,
                      background:
                        "radial-gradient(ellipse 72% 50% at 50% 38%, rgba(255, 255, 255, 0.19) 0%, rgba(226, 230, 238, 0.07) 44%, transparent 72%)",
                    }}
                  />

                  {/* Top Card Heading — Posters Bold Aesthetics on Hover */}
                  <div className="relative z-10">
                    <div className="inline-block">
                      <span
                        ref={(el) => {
                          topHeadingRefs.current[idx] = el;
                        }}
                        className={`inline-block font-mono text-[12px] uppercase tracking-[0.09em] transition-colors duration-300 ${
                          isHovered
                            ? "font-extrabold text-[#FFFFFF]"
                            : "font-semibold text-[#E63216]"
                        }`}
                      >
                        {pillar.coordinate}
                      </span>
                      <span
                        ref={(el) => {
                          topHeadingRuleRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className="block mt-1.5 h-[2px] w-full bg-[#E63216]"
                      />
                    </div>
                  </div>

                  {/* Center Realistic 3D Sequenced Artifact Stage */}
                  <div className="relative z-10 h-[195px] sm:h-[215px] flex items-center justify-center my-2">
                    {pillar.artifact === "domain" && (
                      <DomainModels3D
                        isHovered={isHovered}
                        isVisible={isSectionVisible}
                      />
                    )}
                    {pillar.artifact === "state" && (
                      <StateMachine3D
                        isHovered={isHovered}
                        isVisible={isSectionVisible}
                      />
                    )}
                    {pillar.artifact === "portal" && (
                      <ProductionPortal3D
                        isHovered={isHovered}
                        isVisible={isSectionVisible}
                      />
                    )}
                  </div>

                  {/* Bottom Editorial Copy + Stack */}
                  <div className="relative z-10 space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.025em] leading-[1.15] text-[21px] sm:text-[23px] text-[#FFFFFF]">
                        {pillar.title}
                      </h3>
                      <p className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[34ch]">
                        {pillar.thesis}
                      </p>
                    </div>

                    <p className="pt-3 border-t border-[rgba(255,255,255,0.14)] font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.04em] text-[#FFFFFF]">
                      {pillar.stack}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
