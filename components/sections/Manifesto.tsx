"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { canHoverPointer } from "@/lib/useMediaQuery";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ManifestoPillar {
  coordinate: string;
  title: string;
  thesis: string;
  stack: string;
}

const PILLARS: readonly ManifestoPillar[] = [
  {
    coordinate: "01 / SPECIFICATION",
    title: "Domain Models First",
    thesis:
      "Formal data invariants and edge failure paths mapped before framework selection.",
    stack: "Zod · OpenAPI · TypeScript · SQL",
  },
  {
    coordinate: "02 / DETERMINISM",
    title: "Bounded State Machines",
    thesis:
      "Probabilistic model outputs and async queues gated by explicit validation schemas.",
    stack: "State Graphs · Idempotency · MCP · Evals",
  },
  {
    coordinate: "03 / EXECUTION",
    title: "Production Soundness",
    thesis:
      "Sub-second streaming interfaces paired with type-safe, zero-leak server topologies.",
    stack: "Next.js 16 · React 19 · FastAPI · Docker",
  },
] as const;

const PERIMETER_ANCHORS = [
  "SPECIFICATION",
  "DETERMINISM",
  "ARCHITECTURE",
  "EXECUTION",
] as const;

export function Manifesto() {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const hasInteractedRef = React.useRef(false);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const ledgerRef = React.useRef<HTMLDivElement | null>(null);
  const seamRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const fumeRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const crosshairRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const dashRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const anchorRefs = React.useRef<(HTMLSpanElement | null)[]>([]);

  // Initialize GPU-owned transforms & staggered ScrollTrigger entrance (Tailwind v4-safe)
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      PILLARS.forEach((_, idx) => {
        const seamEl = seamRefs.current[idx];
        const fumeEl = fumeRefs.current[idx];
        const crosshairEl = crosshairRefs.current[idx];
        const contentEl = contentRefs.current[idx];
        const dashEl = dashRefs.current[idx];

        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.42,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
        if (crosshairEl) {
          gsap.set(crosshairEl, { opacity: 0.35, rotation: 0 });
        }
        if (contentEl) {
          gsap.set(contentEl, { y: 0, opacity: 1 });
        }
        if (dashEl) {
          gsap.set(dashEl, { scaleX: 1, transformOrigin: "left center" });
        }
      });

      const validContents = contentRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );
      const validAnchors = anchorRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );

      if (ledgerRef.current && validContents.length > 0) {
        gsap.fromTo(
          validContents,
          { y: 18, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ledgerRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      if (ledgerRef.current && validAnchors.length > 0) {
        gsap.fromTo(
          validAnchors,
          { y: 8, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            delay: 0.18,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ledgerRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Interactive 5-layer GSAP spotlight + sibling focus attenuation
  React.useEffect(() => {
    if (!hasInteractedRef.current) return;

    PILLARS.forEach((_, idx) => {
      const isHovered = hoveredIdx === idx;
      const hasOtherHover = hoveredIdx !== null && hoveredIdx !== idx;

      const seamEl = seamRefs.current[idx];
      const fumeEl = fumeRefs.current[idx];
      const crosshairEl = crosshairRefs.current[idx];
      const contentEl = contentRefs.current[idx];
      const dashEl = dashRefs.current[idx];

      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: 0.45,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }

      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : hasOtherHover ? 0.24 : 0.42,
          scale: isHovered ? 1.02 : hasOtherHover ? 0.92 : 0.94,
          duration: 0.5,
          ease: "sine.out",
          overwrite: "auto",
        });
      }

      if (crosshairEl) {
        gsap.to(crosshairEl, {
          opacity: isHovered ? 0.95 : hasOtherHover ? 0.2 : 0.35,
          rotation: isHovered ? 90 : 0,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (contentEl) {
        gsap.to(contentEl, {
          y: isHovered ? -3 : 0,
          opacity: hasOtherHover ? 0.72 : 1,
          duration: 0.38,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (dashEl) {
        gsap.to(dashEl, {
          scaleX: isHovered ? 1.75 : 1,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredIdx]);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      aria-label="Engineering Principles"
      className="relative w-full bg-[#F4F3EF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-14 sm:pb-20 rounded-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Perimeter Coordinates */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(10,10,11,0.14)] pb-3 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
            02 / PRINCIPLES
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
            SYSTEMS PHILOSOPHY
          </span>
        </div>

        {/* Stepped Display Statement (Reference 2 Indentation) */}
        <h2 className="stepped-title font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(2.25rem,5vw,4.5rem)] text-[#0A0A0B] mb-8 sm:mb-12">
          Engineering built to survive{" "}
          <span className="text-[#E63216]">year two</span> without
          architectural debt or silent state failures.
        </h2>

        {/* Narrow Offset Hanging Prose Column (Cols 7-11) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 mb-12 sm:mb-16">
          <div className="lg:col-start-7 lg:col-span-5">
            <p className="font-sans text-[15px] sm:text-base leading-[1.55] text-[#0A0A0B] max-w-[38ch]">
              Good software is not the code shipped on day one. It is the
              boundaries, schemas, and invariants you can rely on long after
              launch.
            </p>
          </div>
        </div>

        {/* 3-Column Carbon Obsidian Pillar Ledger with 5-Layer GSAP Spotlight */}
        <div
          ref={ledgerRef}
          onMouseLeave={() => {
            if (!canHoverPointer()) return;
            hasInteractedRef.current = true;
            setHoveredIdx(null);
          }}
          className="grid grid-cols-1 md:grid-cols-3 border border-[rgba(10,10,11,0.2)] bg-[#0A0A0B] text-[#F4F3EF] divide-y md:divide-y-0 md:divide-x divide-[rgba(244,243,239,0.14)] rounded-none"
        >
          {PILLARS.map((pillar, idx) => (
            <article
              key={pillar.coordinate}
              onMouseEnter={() => {
                if (!canHoverPointer()) return;
                hasInteractedRef.current = true;
                setHoveredIdx(idx);
              }}
              className="relative p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
            >
              {/* Layer 1: Top 2px Vermilion Scan-Rule */}
              <span
                ref={(el) => {
                  seamRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-20"
              />

              {/* Layer 2: Grounded Bottom-Right Vermilion Corner Fume */}
              <div
                ref={(el) => {
                  fumeRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 240px 110px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)",
                }}
              />

              {/* Layer 3: Pure-CSS Top-Right Architectural Registration Crosshair */}
              <div
                ref={(el) => {
                  crosshairRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10"
              >
                <span className="absolute top-1/2 left-0 w-full h-px bg-[#FFFFFF] -translate-y-1/2" />
                <span className="absolute left-1/2 top-0 h-full w-px bg-[#FFFFFF] -translate-x-1/2" />
              </div>

              {/* Layer 4: Inner Content Block (Isolated Lift Preserves Unified Grid) */}
              <div
                ref={(el) => {
                  contentRefs.current[idx] = el;
                }}
                className="relative z-10 flex flex-col justify-between gap-6 h-full"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    {/* 1px Swiss Drafting Reticle Circle + Vermilion Datum Dot */}
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
                    >
                      <span className="w-1 h-1 bg-[#E63216]" />
                    </span>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                      {pillar.coordinate}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] text-xl sm:text-2xl text-[#FFFFFF]">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-sm leading-[1.55] text-[#FFFFFF] max-w-[34ch]">
                    {pillar.thesis}
                  </p>
                </div>

                <div className="pt-2">
                  {/* Layer 5: Pure-CSS 1px Segmented Architectural Datum Rule */}
                  <div
                    aria-hidden="true"
                    className="mb-3 flex items-center gap-1.5"
                  >
                    <span
                      ref={(el) => {
                        dashRefs.current[idx] = el;
                      }}
                      className="h-px w-8 bg-[#E63216] inline-block"
                    />
                    <span className="h-px w-4 bg-[rgba(244,243,239,0.28)]" />
                    <span className="h-px flex-1 bg-[rgba(244,243,239,0.12)]" />
                  </div>
                  <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF]">
                    {pillar.stack}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Perimeter Anchors */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4 pt-5">
          {PERIMETER_ANCHORS.map((anchor, idx) => (
            <span
              key={anchor}
              ref={(el) => {
                anchorRefs.current[idx] = el;
              }}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]"
            >
              {anchor}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
