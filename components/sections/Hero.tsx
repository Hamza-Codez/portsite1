"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { canHoverPointer } from "@/lib/useMediaQuery";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { HeroSilkRibbon } from "@/components/sections/HeroSilkRibbon";
import { MobileNavCharacter } from "@/components/sections/MobileNavCharacter";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PORTRAIT = "/assets/Hero/portrait.webp";

const CAPABILITY_COLUMNS = [
  {
    coordinate: "01 · CLOUD INFRASTRUCTURE",
    title: "Distributed Cloud Systems",
    summary:
      "Low-latency microservices, fault-tolerant event queues, and resilient server topologies.",
    stack: "Go · Kubernetes · Redis · PostgreSQL",
  },
  {
    coordinate: "02 · AGENTIC WORKFLOWS",
    title: "Production Agentic AI",
    summary:
      "State-constrained multi-agent pipelines, tool execution gates, and deterministic evals.",
    stack: "Python · OpenAI SDK · MCP · Zod",
  },
  {
    coordinate: "03 · WEB ARCHITECTURE",
    title: "High-Craft Web Systems",
    summary:
      "Server-first Next.js 16 applications with concurrent streaming and strict TypeScript.",
    stack: "Next.js · React 19 · TypeScript · Tailwind",
  },
] as const;

export function Hero() {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const heroRef = useRef<HTMLElement | null>(null);
  // Outer wrappers own ScrollTrigger scrubbed parallax exclusively
  const archBgRef = useRef<HTMLDivElement | null>(null);
  const leftWordRef = useRef<HTMLDivElement | null>(null);
  const rightWordRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  // Inner spans own initial load entrance exclusively (zero transform collision)
  const leftWordInnerRef = useRef<HTMLSpanElement | null>(null);
  const rightWordInnerRef = useRef<HTMLSpanElement | null>(null);
  // Lower 3-column Vermilion scan-rule refs
  const colSeamRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // Initialize lower column scan-rules (Tailwind v4-safe)
      colSeamRefs.current.forEach((seamEl) => {
        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
      });

      // 1. Orchestrated Above-the-Fold Entrance Timeline (LCP-safe: portrait stays opacity 1)
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      const ctaEls = heroRef.current?.querySelectorAll("[data-hero-cta]");
      const colEls = heroRef.current?.querySelectorAll("[data-hero-col]");

      if (leftWordInnerRef.current) {
        tl.fromTo(
          leftWordInnerRef.current,
          { x: 28, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.68 },
          0.04
        );
      }

      if (rightWordInnerRef.current) {
        tl.fromTo(
          rightWordInnerRef.current,
          { x: -28, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.68 },
          0.04
        );
      }

      if (ctaEls && ctaEls.length) {
        tl.fromTo(
          ctaEls,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.52, stagger: 0.08 },
          0.22
        );
      }

      if (colEls && colEls.length) {
        tl.fromTo(
          colEls,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            clearProps: "transform",
          },
          0.32
        );
      }

      // 2. Scrubbed Z-Axis Depth Parallax on Scroll Exit (Desktop md+ Only — Keeps Mobile 120Hz Native)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const scrubConfig = {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        };

        if (archBgRef.current) {
          gsap.to(archBgRef.current, {
            y: 16,
            scale: 1.04,
            ease: "none",
            scrollTrigger: scrubConfig,
          });
        }
        if (leftWordRef.current) {
          gsap.to(leftWordRef.current, {
            x: -24,
            y: 28,
            ease: "none",
            scrollTrigger: scrubConfig,
          });
        }
        if (rightWordRef.current) {
          gsap.to(rightWordRef.current, {
            x: 24,
            y: 28,
            ease: "none",
            scrollTrigger: scrubConfig,
          });
        }
        if (portraitRef.current) {
          gsap.to(portraitRef.current, {
            y: -18,
            ease: "none",
            scrollTrigger: scrubConfig,
          });
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Lower 3-column Vermilion top scan-rule hover spotlight
  useEffect(() => {
    CAPABILITY_COLUMNS.forEach((_, idx) => {
      const seamEl = colSeamRefs.current[idx];
      if (!seamEl) return;
      gsap.to(seamEl, {
        scaleX: hoveredCol === idx ? 1 : 0,
        duration: 0.42,
        ease: "power2.inOut",
        overwrite: "auto",
      });
    });
  }, [hoveredCol]);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Hamza Ahmad — Systems Architect & Full-Stack Engineer"
      className="relative w-full min-h-[100dvh] bg-[#0A0A0B] text-[#FFFFFF] flex flex-col justify-between overflow-x-clip"
    >
      {/* Accessible Monumental Title for SEO */}
      <h1 className="sr-only">
        Hamza Ahmad — Systems Architect &amp; Full-Stack Engineer
      </h1>

      {/* True 2-Layer Mathematical Inset-Shadow SVG Filter for Deep-Carved White Marble Text */}
      <svg aria-hidden="true" className="absolute w-0 h-0 overflow-hidden">
        <defs>
          <filter
            id="marble-engraved"
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            {/* Layer 1: Soft recessed cavity shadow inside pure #FFFFFF glyphs */}
            <feOffset dx="0" dy="4.2" in="SourceAlpha" result="deepOffset" />
            <feGaussianBlur stdDeviation="3.2" in="deepOffset" result="deepBlur" />
            <feComposite
              operator="out"
              in="SourceAlpha"
              in2="deepBlur"
              result="deepMask"
            />
            <feFlood floodColor="#7c8594" floodOpacity="0.44" result="deepColor" />
            <feComposite
              operator="in"
              in="deepColor"
              in2="deepMask"
              result="deepInnerShadow"
            />

            {/* Layer 2: Subtle sharp upper chisel lip for physical carved depth */}
            <feOffset dx="0" dy="1.3" in="SourceAlpha" result="sharpOffset" />
            <feGaussianBlur stdDeviation="0.7" in="sharpOffset" result="sharpBlur" />
            <feComposite
              operator="out"
              in="SourceAlpha"
              in2="sharpBlur"
              result="sharpMask"
            />
            <feFlood floodColor="#555e6d" floodOpacity="0.42" result="sharpColor" />
            <feComposite
              operator="in"
              in="sharpColor"
              in2="sharpMask"
              result="sharpInnerShadow"
            />

            {/* Composite both inward shadows cleanly over pure #FFFFFF marble */}
            <feComposite
              operator="over"
              in="deepInnerShadow"
              in2="SourceGraphic"
              result="withDeep"
            />
            <feComposite
              operator="over"
              in="sharpInnerShadow"
              in2="withDeep"
            />
          </filter>
        </defs>
      </svg>

      {/* =========================================================================
          UPPER PLANE: PROFESSIONAL ANODIZED METALLIC RED + ARCHITECTURAL WINDOW
          ========================================================================= */}
      <div className="w-full metallic-red-surface text-[#FFFFFF] pt-20 sm:pt-24 lg:pt-28 border-b border-[rgba(244,243,239,0.22)] relative overflow-hidden">
        {/* Flowing Dark Obsidian Silk String Ribbon (Supports Background, z-0) */}
        <HeroSilkRibbon />

        {/* Mobile-Only Hanging Mascot Dropping From Navbar After 2s */}
        <MobileNavCharacter />

        {/* Recessed Anodized Metallic Red Architectural Rectangular Window */}
        <div
          ref={archBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-start justify-end pt-20 pr-4 sm:items-center sm:justify-center sm:pt-12 sm:pr-0 sm:pb-2 select-none"
        >
          <div
            className="relative w-[195px] h-[275px] min-[420px]:w-[225px] min-[420px]:h-[310px] sm:w-[240px] sm:h-[420px] lg:w-[295px] lg:h-[510px] xl:w-[325px] xl:h-[550px] rounded-none border-[6px] sm:border-[10px] border-[#D93D24]/80 shadow-[inset_0_18px_40px_rgba(48,4,0,0.58),0_0_0_1px_rgba(255,172,150,0.26)]"
            style={{
              background:
                "linear-gradient(155deg, #8F1507 0%, #B31D0B 48%, #6D0E04 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
          {/* Typographic & Portrait Chamber: Stacked Left Name + Enlarged Right Portrait on Mobile; Centered Flanking on sm+ */}
          <div className="relative w-full grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_auto] items-center pt-4 sm:flex sm:items-center sm:justify-center sm:pt-10 overflow-visible">
            {/* First Name (HAMZA): Top-Left Stacked on Mobile, Left Flanking on sm+ */}
            <div
              ref={leftWordRef}
              className="col-start-1 row-start-1 self-end z-10 select-none text-left sm:self-auto sm:text-right sm:pr-3 lg:pr-4"
            >
              <span
                ref={leftWordInnerRef}
                data-text="HAMZA"
                className="hero-marble-carved font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.88] text-[clamp(2.5rem,12.5vw,4.25rem)] sm:text-[clamp(1.85rem,9vw,9.75rem)] whitespace-nowrap block"
              >
                HAMZA
              </span>
            </div>

            {/* Cutout Portrait: Enlarged Right-Aligned on Mobile, Centered In Front on sm+ */}
            <div
              ref={portraitRef}
              className="col-start-2 row-start-1 row-span-2 justify-self-end relative z-20 shrink-0 -ml-4 sm:-mx-8 lg:-mx-12 w-[185px] min-[420px]:w-[215px] sm:w-[220px] lg:w-[285px] xl:w-[325px] aspect-[4/5] pointer-events-none"
            >
              <Image
                src={PORTRAIT}
                alt="Hamza Ahmad — Systems Architect & Full-Stack Engineer"
                fill
                priority
                sizes="(max-width: 640px) 215px, (max-width: 1024px) 220px, 325px"
                className="object-contain object-bottom"
              />
            </div>

            {/* Last Name (AHMAD): Bottom-Left Stacked on Mobile, Right Flanking on sm+ */}
            <div
              ref={rightWordRef}
              className="col-start-1 row-start-2 self-start mt-1 z-10 select-none text-left sm:self-auto sm:mt-0 sm:pl-3 lg:pl-4"
            >
              <span
                ref={rightWordInnerRef}
                data-text="AHMAD"
                className="hero-marble-carved font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.88] text-[clamp(2.5rem,12.5vw,4.25rem)] sm:text-[clamp(1.85rem,9vw,9.75rem)] whitespace-nowrap block"
              >
                AHMAD
              </span>
            </div>
          </div>

          {/* Flanking Editorial Thesis & Sharp 0px CTAs (Single-Row Parallelograms on Mobile) */}
          <div className="relative z-30 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 sm:gap-6 pb-8 sm:pb-10 pt-2 sm:pt-6">
            <div data-hero-cta className="lg:col-span-5 space-y-1.5 sm:space-y-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A0A0B]">
                FULL-STACK &amp; AI SYSTEMS
              </p>
              <p className="font-sans text-[14px] sm:text-base leading-[1.5] sm:leading-[1.55] text-[#FFFFFF] max-w-[38ch]">
                Engineering resilient cloud architectures, bounded agentic
                workflows, and strict TypeScript web systems built to outlast
                year two.
              </p>
            </div>

            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

            <div
              data-hero-cta
              className="lg:col-span-4 flex flex-row items-center justify-end sm:justify-start lg:justify-end gap-2.5 sm:gap-3 pr-1 sm:pr-0"
            >
              {/* VIEW WORK Button (Compact Parallelogram on Mobile, Standard on sm+) */}
              <Link
                href="/#projects"
                className="min-h-[36px] sm:min-h-[44px] min-w-[118px] sm:min-w-0 inline-flex items-center justify-center px-3.5 py-2 sm:px-5 sm:py-3 bg-[#0A0A0B] hover:bg-[#121316] text-[#FFFFFF] font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors rounded-none -skew-x-[14deg] sm:skew-x-0 shadow-[3px_3px_0_rgba(0,0,0,0.35)] sm:shadow-none"
              >
                <span className="inline-flex items-center gap-1.5 sm:gap-2 skew-x-[14deg] sm:skew-x-0 whitespace-nowrap">
                  <span>View Work</span>
                  <DirectionalArrow direction="up-right" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              </Link>
              {/* CONTACT Button (Compact Parallelogram on Mobile, Standard on sm+) */}
              <Link
                href="/#contact"
                className="min-h-[36px] sm:min-h-[44px] min-w-[118px] sm:min-w-0 inline-flex items-center justify-center px-3.5 py-2 sm:px-5 sm:py-3 bg-transparent hover:bg-[#0A0A0B]/15 text-[#FFFFFF] border border-[#FFFFFF] font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors rounded-none -skew-x-[14deg] sm:skew-x-0"
              >
                <span className="inline-flex items-center gap-1.5 sm:gap-2 skew-x-[14deg] sm:skew-x-0 whitespace-nowrap">
                  <span>Contact</span>
                  <DirectionalArrow direction="right" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          LOWER PLANE: CARBON OBSIDIAN (#0A0A0B) + 1PX DIVIDED DISCIPLINE LEDGER
          ========================================================================= */}
      <div className="w-full bg-[#0A0A0B] text-[#FFFFFF] pt-14 sm:pt-18 lg:pt-20 pb-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            onMouseLeave={() => {
              if (canHoverPointer()) setHoveredCol(null);
            }}
            className="grid grid-cols-1 md:grid-cols-3 border-t border-[rgba(244,243,239,0.14)] divide-y md:divide-y-0 md:divide-x divide-[rgba(244,243,239,0.14)]"
          >
            {CAPABILITY_COLUMNS.map((col, idx) => (
              <div
                key={col.coordinate}
                data-hero-col
                onMouseEnter={() => {
                  if (canHoverPointer()) setHoveredCol(idx);
                }}
                className={`relative py-6 ${idx === 0
                  ? "md:pr-6"
                  : idx === 1
                    ? "md:px-6"
                    : "md:pl-6"
                  } flex flex-col justify-between gap-3`}
              >
                {/* GSAP 2px Vermilion Top Scan-Rule on Column Hover */}
                <span
                  ref={(el) => {
                    colSeamRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px left-0 right-0 h-[2px] bg-[#E63216]"
                />

                <div className="space-y-2">
                  <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                    {col.coordinate}
                  </span>
                  <h2 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] text-xl sm:text-2xl text-[#FFFFFF]">
                    {col.title}
                  </h2>
                  <p className="font-sans text-sm leading-[1.55] text-[#FFFFFF] max-w-[34ch]">
                    {col.summary}
                  </p>
                </div>

                <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF] pt-2">
                  {col.stack}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
