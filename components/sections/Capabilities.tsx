"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { canHoverPointer } from "@/lib/useMediaQuery";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import {
  CapabilitiesStack3D,
  MobileCapabilitySlab3D,
} from "@/components/sections/CapabilitiesStack3D";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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

const LEFT_DISCIPLINES = [DISCIPLINES[0], DISCIPLINES[2]];
const RIGHT_DISCIPLINES = [DISCIPLINES[1], DISCIPLINES[3]];

export function Capabilities() {
  const [activeIndex, setActiveIndex] = React.useState<string>("03");
  const [specOpen, setSpecOpen] = React.useState<boolean>(false);
  const [isVisible, setIsVisible] = React.useState<boolean>(false);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const specDrawerRef = React.useRef<HTMLDivElement | null>(null);
  const specSeamRef = React.useRef<HTMLSpanElement | null>(null);

  const activeDiscipline =
    DISCIPLINES.find((d) => d.index === activeIndex) ?? DISCIPLINES[2];

  // Pause 3D stack idle telemetry automatically when scrolled off-screen
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Subtle ScrollTrigger entrance for the 3-column stage
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      if (!stageRef.current) return;
      const blocks = stageRef.current.querySelectorAll("[data-cap-reveal]");
      if (blocks.length > 0) {
        gsap.fromTo(
          blocks,
          { y: 20, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate pure-black Spec Specimen Bar open/close + scan-rule draw
  React.useEffect(() => {
    const drawer = specDrawerRef.current;
    const seam = specSeamRef.current;
    if (!drawer) return;

    if (specOpen) {
      gsap.fromTo(
        drawer,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.42, ease: "power3.out", overwrite: "auto" }
      );
      if (seam) {
        gsap.fromTo(
          seam,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.55, ease: "power2.out", overwrite: "auto" }
        );
      }
    }
  }, [specOpen, activeIndex]);

  const handleSlabHover = React.useCallback((idx: string) => {
    if (!canHoverPointer()) return;
    setActiveIndex(idx);
  }, []);

  const handleSlabSelect = React.useCallback(
    (idx: string) => {
      if (activeIndex === idx) {
        setSpecOpen((prev) => !prev);
      } else {
        setActiveIndex(idx);
      }
    },
    [activeIndex]
  );

  const handleSpecToggle = React.useCallback(
    (idx: string) => {
      if (activeIndex === idx) {
        setSpecOpen((prev) => !prev);
      } else {
        setActiveIndex(idx);
        setSpecOpen(true);
      }
    },
    [activeIndex]
  );

  const renderDisciplineBlock = (
    item: DisciplineRow,
    align: "left" | "right"
  ) => {
    const isActive = activeIndex === item.index;
    const isRightAligned = align === "right";

    return (
      <div
        key={item.index}
        data-cap-reveal
        onMouseEnter={() => {
          if (canHoverPointer()) setActiveIndex(item.index);
        }}
        onClick={() => setActiveIndex(item.index)}
        className={`group cursor-pointer transition-opacity duration-300 ${
          isRightAligned ? "text-right" : "text-left"
        } ${isActive ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
      >
        {/* Monumental Index Numeral */}
        <span
          className={`inline-block font-mono tabular-nums font-extrabold leading-none tracking-[-0.04em] text-[clamp(2.5rem,3.6vw,3.5rem)] transition-colors duration-300 mb-3 ${
            isActive
              ? "text-[#E63216]"
              : "text-[#0A0A0B] group-hover:text-[#E63216]"
          }`}
        >
          {item.index}
        </span>

        {/* Discipline Coordinate */}
        <span className="block font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#E63216] mb-1">
          {item.coordinate}
        </span>

        {/* Discipline Title */}
        <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.025em] leading-[1.15] text-[22px] xl:text-[25px] text-[#0A0A0B] mb-2.5">
          {item.title}
        </h3>

        {/* Summary Prose */}
        <p
          className={`font-sans text-[15px] font-medium leading-[1.58] text-[#27272A] max-w-[34ch] mb-3.5 ${
            isRightAligned ? "ml-auto" : "mr-auto"
          }`}
        >
          {item.summary}
        </p>

        {/* Tech Stack Line */}
        <p className="font-mono text-[12px] font-semibold tracking-[0.03em] text-[#0A0A0B] mb-3">
          {item.tools.join(" · ")}
        </p>

        {/* SPEC + Toggle & Proof Link */}
        <div
          className={`flex items-center gap-4 ${
            isRightAligned ? "justify-end" : "justify-start"
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSpecToggle(item.index);
            }}
            aria-expanded={specOpen && isActive}
            className={`font-mono text-[12px] font-bold uppercase tracking-[0.07em] transition-colors cursor-pointer ${
              specOpen && isActive
                ? "text-[#0A0A0B]"
                : "text-[#E63216] hover:text-[#0A0A0B]"
            }`}
          >
            {specOpen && isActive ? "SPEC −" : "SPEC +"}
          </button>

          <Link
            href={item.href}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.07em] text-[#E63216] hover:text-[#0A0A0B] transition-colors"
          >
            <span>{item.proofLabel}</span>
            <DirectionalArrow direction="right" className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      data-scroll-reveal="custom"
      aria-label="Core Systems & Stack"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 rounded-none contain-paint"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14">
          <div>
            <span className="block font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-[#E63216] mb-2.5">
              04 · CAPABILITIES
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.25rem,5vw,4.5rem)] text-[#0A0A0B]">
              Core Systems &amp;
              <br />
              Stack.
            </h2>
          </div>

          <p className="font-sans text-[16px] font-medium leading-[1.6] text-[#27272A] max-w-[38ch]">
            Four production engineering disciplines structured around explicit
            contracts, verifiable throughput, and clean maintainability.
          </p>
        </div>

        {/* =================================================================
            DESKTOP 3-COLUMN SYMMETRICAL 4-TIER ISOMETRIC STAGE (lg+)
            ================================================================= */}
        <div
          ref={stageRef}
          className="hidden lg:grid lg:grid-cols-12 items-center gap-6 py-4"
        >
          {/* Left Column: 01 & 03 (Right-Aligned Toward Stack) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-24 pb-16">
            {LEFT_DISCIPLINES.map((item) =>
              renderDisciplineBlock(item, "right")
            )}
          </div>

          {/* Center Column: Interactive 4-Tier 3D Isometric Stack */}
          <div data-cap-reveal className="lg:col-span-4 flex justify-center">
            <CapabilitiesStack3D
              activeIndex={activeIndex}
              onHover={handleSlabHover}
              onSelect={handleSlabSelect}
              isVisible={isVisible}
            />
          </div>

          {/* Right Column: 02 & 04 (Left-Aligned Away From Stack, Staggered Down) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-24 pt-20">
            {RIGHT_DISCIPLINES.map((item) =>
              renderDisciplineBlock(item, "left")
            )}
          </div>
        </div>

        {/* =================================================================
            MOBILE / TABLET VERTICAL LEFT-SPINE 4-TIER LAYOUT (< lg)
            ================================================================= */}
        <div className="lg:hidden relative">
          {/* Continuous Vertical Vermilion Telemetry Spine Running Behind All 4 Plates */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-[46px] sm:left-[58px] w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#E63216]/20 via-[#E63216]/55 to-[#E63216]/20 z-0"
          />

          <div className="relative z-10 flex flex-col gap-10 sm:gap-12">
            {DISCIPLINES.map((item, idx) => {
              const isSelected = activeIndex === item.index;
              return (
                <div
                  key={item.index}
                  className="grid grid-cols-[92px_minmax(0,1fr)] sm:grid-cols-[116px_minmax(0,1fr)] gap-4 sm:gap-6 items-start"
                >
                  {/* Left: Individual 3D Metallic Microchip Plate Centered on the Vertical Spine */}
                  <div className="pt-4 sm:pt-5">
                    <MobileCapabilitySlab3D
                      index={item.index}
                      label={item.title}
                      isActive={isSelected}
                      isVisible={isVisible}
                      cascadeIndex={idx}
                      onSelect={() => handleSlabSelect(item.index)}
                    />
                  </div>

                  {/* Right: Full Discipline Block */}
                  <div className="min-w-0">
                    {renderDisciplineBlock(item, "left")}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            EXPANDABLE PURE-BLACK (#000000) ARCHITECTURAL SPEC SPECIMEN BAR
            ================================================================= */}
        {specOpen && (
          <div
            ref={specDrawerRef}
            role="region"
            aria-label={`${activeDiscipline.title} architectural specification`}
            className="relative mt-10 bg-[#000000] text-[#FFFFFF] border border-[#000000] overflow-hidden rounded-none"
          >
            {/* Top 2px Vermilion Scan-Rule */}
            <span
              ref={specSeamRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-20"
            />

            {/* Grounded Bottom-Right Vermilion Corner Fume */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none z-0"
              style={{
                background:
                  "radial-gradient(ellipse 300px 110px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
              }}
            />

            {/* Header Bar of Active Spec */}
            <div className="relative z-10 flex items-center justify-between gap-4 px-6 sm:px-7 py-3.5 border-b border-[rgba(255,255,255,0.14)]">
              <span className="font-mono text-[13px] font-bold uppercase tracking-[0.07em] text-[#E63216]">
                {activeDiscipline.index} · {activeDiscipline.title}
              </span>
              <button
                type="button"
                onClick={() => setSpecOpen(false)}
                className="font-mono text-[12px] font-bold uppercase tracking-[0.07em] text-[#FFFFFF] hover:text-[#E63216] transition-colors cursor-pointer"
              >
                CLOSE ×
              </button>
            </div>

            {/* 3-Column Spec Ledger */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(255,255,255,0.14)]">
              <div className="p-6 sm:p-7 space-y-2.5">
                <span className="block font-mono text-[13px] font-bold uppercase tracking-[0.07em] text-[#E63216]">
                  01 · ARCHITECTURE FOCUS
                </span>
                <p className="font-sans text-[15px] leading-[1.6] text-[#FFFFFF] max-w-[36ch]">
                  {activeDiscipline.architectureFocus}
                </p>
              </div>

              <div className="p-6 sm:p-7 space-y-2.5">
                <span className="block font-mono text-[13px] font-bold uppercase tracking-[0.07em] text-[#FFFFFF]/80">
                  02 · VERIFICATION STANDARD
                </span>
                <p className="font-sans text-[15px] leading-[1.6] text-[#FFFFFF] max-w-[36ch]">
                  {activeDiscipline.verificationStandard}
                </p>
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-1.5">
                  <span className="block font-mono text-[13px] font-bold uppercase tracking-[0.07em] text-[#FFFFFF]/80">
                    03 · PRIMARY PROOF
                  </span>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[22px] font-bold tracking-[-0.025em] leading-[1.15] text-[#FFFFFF]">
                    {activeDiscipline.proofLabel}
                  </p>
                </div>

                <div>
                  <Link
                    href={activeDiscipline.href}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#FFFFFF] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] font-mono text-[13px] font-bold uppercase tracking-[0.06em] transition-colors rounded-none"
                  >
                    <span>Inspect Case</span>
                    <DirectionalArrow direction="up-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
