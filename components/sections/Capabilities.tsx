"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { canHoverPointer } from "@/lib/useMediaQuery";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

interface DisciplineRow {
  index: "01" | "02" | "03" | "04";
  coordinate: string;
  title: string;
  summary: string;
  tools: readonly string[];
  architectureFocus: string;
  verificationStandard: string;
  proofLabel: string;
  href: string;
}

const DISCIPLINES: readonly DisciplineRow[] = [
  {
    index: "01",
    coordinate: "FRONTEND SYSTEMS",
    title: "Application Engineering",
    summary:
      "Server-first React 19 and Next.js 16 interfaces built with streaming Suspense boundaries and zero client bundle bloat.",
    tools: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS"],
    architectureFocus:
      "Server Component boundaries, URL state retention, accessible focus primitives.",
    verificationStandard:
      "Zero hydration mismatches, strict TypeScript soundness, responsive viewport lock.",
    proofLabel: "JoyCart",
    href: "/projects/joycart",
  },
  {
    index: "02",
    coordinate: "DISTRIBUTED BACKENDS",
    title: "Backend & Data Systems",
    summary:
      "Fault-tolerant relational APIs, transactional inventory ledgers, and low-latency caching pipelines engineered for data consistency.",
    tools: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    architectureFocus:
      "Idempotent write mutations, normalized relational constraints, indexed query plans.",
    verificationStandard:
      "ACID transaction integrity, schema contract validation, deterministic error states.",
    proofLabel: "StockEase",
    href: "/projects/stockease",
  },
  {
    index: "03",
    coordinate: "AGENTIC INFRASTRUCTURE",
    title: "Intelligent Systems & AI",
    summary:
      "Bounded multi-agent workflows connecting LLMs to SQL and storefront tools through typed Model Context Protocol gates.",
    tools: ["OpenAI SDK", "Claude", "ChromaDB", "MCP"],
    architectureFocus:
      "Typed state machines, Zod/Pydantic mutation guards, rollback-safe tool execution.",
    verificationStandard:
      "Automated eval suites, schema-validated tool responses, zero unguarded side-effects.",
    proofLabel: "Aperture",
    href: "/projects/aperture",
  },
  {
    index: "04",
    coordinate: "SYSTEMS & DELIVERY",
    title: "Product Craft & Architecture",
    summary:
      "Cohesive token design systems, technical architecture decision records, and automated CI/CD production workflows.",
    tools: ["Design Systems", "Git", "Docker", "CI/CD"],
    architectureFocus:
      "Reusable layout invariants, deterministic token contracts, clean modular handoffs.",
    verificationStandard:
      "Static bundle auditing, reproducible builds, documented system specs.",
    proofLabel: "Services",
    href: "/services",
  },
] as const;

export function Capabilities() {
  const [expandedIndex, setExpandedIndex] = React.useState<string | null>(null);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const rowRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const leftBarRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const indexRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const panelRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const seamRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const fumeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const timelinesRef = React.useRef<Record<string, gsap.core.Timeline>>({});
  const hoverTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHoverTimer = React.useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  // Build persistent 4-Act GSAP timelines inside a cleanup-safe gsap.context
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      DISCIPLINES.forEach((item) => {
        const idx = item.index;
        const panelEl = panelRefs.current[idx];
        const leftBarEl = leftBarRefs.current[idx];
        const indexEl = indexRefs.current[idx];
        const seamEl = seamRefs.current[idx];
        const fumeEl = fumeRefs.current[idx];
        if (!panelEl) return;

        const dividers = panelEl.querySelectorAll("[data-spec-divider]");
        const labels = panelEl.querySelectorAll("[data-spec-label]");
        const prose = panelEl.querySelectorAll("[data-spec-prose]");
        const proofTitle = panelEl.querySelector("[data-spec-proof-title]");
        const cta = panelEl.querySelector("[data-spec-cta]");

        gsap.set(panelEl, { height: 0 });
        if (leftBarEl) {
          gsap.set(leftBarEl, { scaleY: 0, transformOrigin: "top center" });
        }
        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
        if (dividers.length) {
          gsap.set(dividers, { scaleY: 0, transformOrigin: "top center" });
        }
        if (labels.length) {
          gsap.set(labels, { x: -10, opacity: 0 });
        }
        if (prose.length) {
          gsap.set(prose, { y: 12, opacity: 0 });
        }
        if (proofTitle) {
          gsap.set(proofTitle, { y: 10, opacity: 0 });
        }
        if (cta) {
          gsap.set(cta, { y: 12, opacity: 0, scale: 0.96 });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0,
            scale: 0.9,
            transformOrigin: "bottom right",
          });
        }

        const tl = gsap.timeline({ paused: true });

        // 1. Left 2px Vermilion Datum Lock + Numeral Shift
        if (leftBarEl) {
          tl.to(
            leftBarEl,
            { scaleY: 1, duration: 0.36, ease: "power2.inOut" },
            0
          );
        }
        if (indexEl) {
          tl.to(indexEl, { x: 6, duration: 0.36, ease: "power2.out" }, 0);
        }

        // 2. Smooth Carbon Curtain Unfold + Top 1px Vermilion Scan-Rule
        tl.to(
          panelEl,
          {
            height: () => panelEl.scrollHeight,
            duration: 0.68,
            ease: "power2.inOut",
          },
          0.04
        );
        if (seamEl) {
          tl.to(
            seamEl,
            { scaleX: 1, duration: 0.48, ease: "power2.inOut" },
            0.06
          );
        }

        // 3. Internal Vertical Hairline Dividers Draw Downward
        if (dividers.length) {
          tl.to(
            dividers,
            {
              scaleY: 1,
              duration: 0.4,
              stagger: 0.08,
              ease: "power2.out",
            },
            0.18
          );
        }

        // 4. Staggered Coordinate Labels Encounter (01 //, 02 //, 03 //)
        if (labels.length) { 
          tl.to(
            labels,
            {
              x: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.22
          );
        }

        // 5. Delayed Prose Paragraphs Encounter
        if (prose.length) {
          tl.to(
            prose,
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.09,
              ease: "power3.out",
            },
            0.32
          );
        }

        // 6. Primary Proof Title Encounter
        if (proofTitle) {
          tl.to(
            proofTitle,
            { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
            0.42
          );
        }

        // 7. Inspect Case CTA Delayed Arrival
        if (cta) {
          tl.to(
            cta,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.44,
              ease: "power3.out",
            },
            0.5
          );
        }

        // 8. Grounded Bottom-Right Vermilion Fume Smooth Bloom
        if (fumeEl) {
          tl.to(
            fumeEl,
            { opacity: 1, scale: 1, duration: 0.6, ease: "sine.out" },
            0.3
          );
        }

        timelinesRef.current[idx] = tl;
      });
    }, sectionRef);

    return () => {
      clearHoverTimer();
      ctx.revert();
    };
  }, [clearHoverTimer]);

  // Orchestrate forward/reverse playback and sibling spotlight dimming
  React.useEffect(() => {
    DISCIPLINES.forEach((item) => {
      const idx = item.index;
      const tl = timelinesRef.current[idx];
      const rowEl = rowRefs.current[idx];
      const isTarget = expandedIndex === idx;

      if (tl) {
        if (isTarget) {
          tl.timeScale(1).play();
        } else {
          // Smooth, crisp reverse glide — never an instant shut
          tl.timeScale(1.05).reverse();
        }
      }

      if (rowEl) {
        const targetOpacity = expandedIndex === null || isTarget ? 1 : 0.52;
        gsap.to(rowEl, {
          opacity: targetOpacity,
          duration: 0.42,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }
    });
  }, [expandedIndex]);

  const handleRowEnter = (idx: string) => {
    if (!canHoverPointer()) return;
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      setExpandedIndex(idx);
    }, 70);
  };

  const handleListLeave = () => {
    if (!canHoverPointer()) return;
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      setExpandedIndex(null);
    }, 150);
  };

  const toggleRow = (idx: string) => {
    clearHoverTimer();
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      aria-label="Core Systems & Stack"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 rounded-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12">
          <div>
            <span className="block font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-[#E63216] mb-2.5">
              04 · CAPABILITIES
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.25rem,5vw,4.5rem)] text-[#0A0A0B]">
              Core Systems &amp; Stack.
            </h2>
          </div>

          <p className="font-sans text-[16px] font-medium leading-[1.6] text-[#27272A] max-w-[40ch]">
            Four production engineering disciplines structured around explicit
            contracts, verifiable throughput, and clean maintainability.
          </p>
        </div>

        {/* Full-Width 01-04 Choreographed GSAP Accordion Showcase */}
        <div
          onMouseLeave={handleListLeave}
          className="border-t border-[rgba(10,10,11,0.14)]"
        >
          {DISCIPLINES.map((item) => {
            const isExpanded = expandedIndex === item.index;

            return (
              <div
                key={item.index}
                ref={(el) => {
                  rowRefs.current[item.index] = el;
                }}
                onMouseEnter={() => handleRowEnter(item.index)}
                className="group relative border-b border-[rgba(10,10,11,0.14)]"
              >
                {/* Act I Layer: Animated 2px Vermilion Left Datum Bar (GSAP-owned scaleY) */}
                <span
                  ref={(el) => {
                    leftBarRefs.current[item.index] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#E63216] z-20"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center py-6 sm:py-8 px-3 sm:px-5">
                  {/* Monumental Bold Index — Full Uncropped Glyphs */}
                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-start">
                    <span
                      ref={(el) => {
                        indexRefs.current[item.index] = el;
                      }}
                      className={`inline-block font-mono tabular-nums font-bold leading-none tracking-[-0.04em] text-[clamp(2.5rem,5.5vw,5rem)] transition-colors duration-300 select-none ${isExpanded
                        ? "text-[#E63216]"
                        : "text-[#0A0A0B] group-hover:text-[#E63216]"
                        }`}
                    >
                      {item.index}
                    </span>

                    {/* Mobile Quick-Toggle Trigger (inline with index for fast scanning) */}
                    <button
                      type="button"
                      onClick={() => toggleRow(item.index)}
                      aria-expanded={isExpanded}
                      aria-controls={`capability-spec-${item.index}`}
                      className={`lg:hidden min-h-[42px] px-3.5 inline-flex items-center border font-mono text-[13px] font-bold uppercase tracking-[0.06em] transition-colors duration-300 rounded-none cursor-pointer ${
                        isExpanded
                          ? "border-[#E63216] bg-[#E63216] text-[#FFFFFF]"
                          : "border-[rgba(10,10,11,0.28)] text-[#0A0A0B]"
                      }`}
                    >
                      {isExpanded ? "SPEC −" : "SPEC +"}
                    </button>
                  </div>

                  {/* Coordinate + Primary Discipline Title */}
                  <div className="lg:col-span-4 space-y-1.5">
                    <span className="block font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-[#E63216]">
                      {item.coordinate}
                    </span>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.025em] leading-[1.15] text-[22px] sm:text-[26px] text-[#0A0A0B]">
                      {item.title}
                    </h3>
                  </div>

                  {/* Summary Prose + Readable Technical Stack */}
                  <div className="lg:col-span-4 space-y-2.5">
                    <p className="font-sans text-[16px] font-medium leading-[1.55] text-[#27272A] max-w-[40ch]">
                      {item.summary}
                    </p>
                    <p className="font-mono text-[13px] font-semibold tracking-[0.03em] text-[#0A0A0B]">
                      {item.tools.slice(0, 4).join(" · ")}
                    </p>
                  </div>

                  {/* Expand Trigger & Direct Proof Link */}
                  <div className="lg:col-span-2 flex items-center lg:justify-end gap-5">
                    <button
                      type="button"
                      onClick={() => toggleRow(item.index)}
                      aria-expanded={isExpanded}
                      aria-controls={`capability-spec-${item.index}`}
                      className={`hidden lg:inline-flex min-h-[44px] items-center font-mono text-[13px] font-bold uppercase tracking-[0.06em] transition-colors duration-300 rounded-none cursor-pointer ${
                        isExpanded
                          ? "text-[#E63216]"
                          : "text-[#0A0A0B] hover:text-[#E63216]"
                      }`}
                    >
                      {isExpanded ? "SPEC −" : "SPEC +"}
                    </button>

                    <Link
                      href={item.href}
                      className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-[#0A0A0B] hover:text-[#E63216] transition-colors rounded-none"
                    >
                      <span>{item.proofLabel}</span>
                      <DirectionalArrow direction="right" />
                    </Link>
                  </div>
                </div>

                {/* Act II–IV Persistent GSAP Carbon Obsidian Specimen Chamber */}
                <div
                  ref={(el) => {
                    panelRefs.current[item.index] = el;
                  }}
                  id={`capability-spec-${item.index}`}
                  role="region"
                  aria-label={`${item.title} specification`}
                  aria-hidden={!isExpanded}
                  style={{ height: 0 }}
                  className={`overflow-hidden ${isExpanded ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                >
                  <div className="relative bg-[#0A0A0B] text-[#FFFFFF] border-t border-[rgba(10,10,11,0.14)] overflow-hidden rounded-none">
                    {/* Act II Layer: Animated 1px Vermilion Top Scan-Rule (GSAP-owned scaleX) */}
                    <span
                      ref={(el) => {
                        seamRefs.current[item.index] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-[#E63216] z-20"
                    />

                    {/* Act IV Layer: Grounded Red Corner Fume Bloom (Anchored at 100% 100%) */}
                    <div
                      ref={(el) => {
                        fumeRefs.current[item.index] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 select-none z-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 300px 110px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
                      }}
                    />

                    {/* Choreographed Multi-Element 3-Column Spec Grid */}
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 divide-[rgba(244,243,239,0.14)]">
                      <div className="relative p-6 sm:p-7 space-y-2.5">
                        <span
                          data-spec-label
                          className="block font-mono text-[13px] font-bold uppercase tracking-[0.07em] text-[#E63216]"
                        >
                          01 · ARCHITECTURE FOCUS
                        </span>
                        <p
                          data-spec-prose
                          className="font-sans text-[16px] font-normal leading-[1.6] text-[#FFFFFF] max-w-[36ch]"
                        >
                          {item.architectureFocus}
                        </p>
                      </div>

                      <div className="relative p-6 sm:p-7 space-y-2.5">
                        {/* Animated 1px Vertical Divider (Col 1 -> Col 2, GSAP-owned scaleY) */}
                        <span
                          data-spec-divider
                          aria-hidden="true"
                          className="hidden md:block pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-[rgba(244,243,239,0.14)]"
                        />
                        <span
                          data-spec-label
                          className="block font-mono text-[13px] font-bold uppercase tracking-[0.07em] text-[#FFFFFF]/80"
                        >
                          02 · VERIFICATION STANDARD
                        </span>
                        <p
                          data-spec-prose
                          className="font-sans text-[16px] font-normal leading-[1.6] text-[#FFFFFF] max-w-[36ch]"
                        >
                          {item.verificationStandard}
                        </p>
                      </div>

                      <div className="relative p-6 sm:p-7 flex flex-col justify-between gap-5">
                        {/* Animated 1px Vertical Divider (Col 2 -> Col 3, GSAP-owned scaleY) */}
                        <span
                          data-spec-divider
                          aria-hidden="true"
                          className="hidden md:block pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-[rgba(244,243,239,0.14)]"
                        />
                        <div className="space-y-1.5">
                          <span
                            data-spec-label
                            className="block font-mono text-[13px] font-bold uppercase tracking-[0.07em] text-[#FFFFFF]/80"
                          >
                            03 · PRIMARY PROOF
                          </span>
                          <p
                            data-spec-proof-title
                            className="font-[family-name:var(--font-space-grotesk)] text-[22px] font-bold tracking-[-0.025em] leading-[1.15] text-[#FFFFFF]"
                          >
                            {item.proofLabel}
                          </p>
                        </div>

                        <div data-spec-cta>
                          <Link
                            href={item.href}
                            tabIndex={isExpanded ? 0 : -1}
                            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#FFFFFF] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] font-mono text-[13px] font-bold uppercase tracking-[0.06em] transition-colors rounded-none"
                          >
                            <span>Inspect Case</span>
                            <DirectionalArrow direction="up-right" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
