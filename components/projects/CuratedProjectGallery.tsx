"use client";

import * as React from "react";
import Link from "next/link";
import { CASE_STUDIES, type ProjectCaseStudy } from "@/lib/case-studies";
import { MacStudioStage } from "@/components/projects/MacStudioStage";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const CATEGORIES = [
  "All",
  "AI & Agents",
  "Full-Stack",
  "Frontend",
  "Academic",
] as const;

const SEQUENCE_INTERVAL_MS = 4200;

const PREVIEW_FALLBACKS: Record<string, string> = {
  "farm-uaf": "/assets/project/previews/farm-uaf.webp",
  essentify: "/assets/project/previews/essentify.webp",
  stockease: "/assets/project/previews/stockease.webp",
  "climate-tracker": "/assets/project/previews/climate-tracker.webp",
  "global-mart": "/assets/project/previews/global-mart.webp",
  frenzyflix: "/assets/project/previews/frenzyflix.webp",
  "japan-business-directory": "/assets/project/previews/directory.png",
};

function resolvePreview(
  study: ProjectCaseStudy,
  errored: Record<string, boolean>
): string {
  if (errored[study.slug]) return "/assets/project/previews/aperture.png";
  return (
    study.evidence.previewImage ??
    PREVIEW_FALLBACKS[study.slug] ??
    `/assets/project/previews/${study.slug}.png`
  );
}

interface TraceGeometry {
  idx: number;
  d: string;
  port: [number, number];
  dock: [number, number];
}

export function CuratedProjectGallery() {
  const [activeCategory, setActiveCategory] = React.useState<string>("All");
  const [activeIdx, setActiveIdx] = React.useState<number>(0);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [isVisible, setIsVisible] = React.useState<boolean>(true);
  const [imageErrors, setImageErrors] = React.useState<Record<string, boolean>>(
    {}
  );

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const monitorAnchorRef = React.useRef<HTMLDivElement | null>(null);
  const bayRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const [stageSize, setStageSize] = React.useState({ w: 0, h: 0 });
  const [traces, setTraces] = React.useState<TraceGeometry[]>([]);

  const filteredStudies = React.useMemo(() => {
    if (activeCategory === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const total = filteredStudies.length;
  const safeActiveIdx = total > 0 ? Math.min(activeIdx, total - 1) : 0;
  const activeProject = filteredStudies[safeActiveIdx] ?? CASE_STUDIES[0];

  const splitPoint = Math.ceil(total / 2);
  const leftItems = React.useMemo(
    () => filteredStudies.slice(0, splitPoint),
    [filteredStudies, splitPoint]
  );
  const rightItems = React.useMemo(
    () => filteredStudies.slice(splitPoint),
    [filteredStudies, splitPoint]
  );

  const handleSelectCategory = (cat: string) => {
    setActiveCategory(cat);
    setDirection(1);
    setActiveIdx(0);
  };

  const handleSelectIdx = (nextIdx: number) => {
    if (nextIdx === safeActiveIdx) return;
    setDirection(nextIdx > safeActiveIdx ? 1 : -1);
    setActiveIdx(nextIdx);
  };

  const handlePrev = React.useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = React.useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const markImageError = React.useCallback((slug: string) => {
    setImageErrors((prev) => (prev[slug] ? prev : { ...prev, [slug]: true }));
  }, []);

  // Measure crisp architectural 45°-mitered hairline traces from each row into the Studio Display
  const recomputeHarness = React.useCallback(() => {
    const stageEl = stageRef.current;
    const monitorEl = monitorAnchorRef.current;
    if (!stageEl || !monitorEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const monRect = monitorEl.getBoundingClientRect();
    if (stageRect.width < 100) return;

    const isDesktop = window.innerWidth >= 1024;
    const monLeft = monRect.left - stageRect.left;
    const monRight = monRect.right - stageRect.left;
    const monTop = monRect.top - stageRect.top;
    const monBottom = monRect.bottom - stageRect.top;
    const monH = monRect.height;
    const monW = monRect.width;

    const nextTraces: TraceGeometry[] = [];

    for (let idx = 0; idx < total; idx++) {
      const btn = bayRefs.current[idx];
      if (!btn) continue;
      const bRect = btn.getBoundingClientRect();
      if (bRect.width === 0 || bRect.height === 0) continue;

      const isLeft = idx < splitPoint;

      if (isDesktop) {
        const portX = (isLeft ? bRect.right : bRect.left) - stageRect.left;
        const portY = bRect.top + bRect.height / 2 - stageRect.top;

        const bankCount = isLeft ? splitPoint : Math.max(1, total - splitPoint);
        const bankPos = isLeft ? idx : idx - splitPoint;
        const t = bankCount <= 1 ? 0.5 : bankPos / (bankCount - 1);

        const dockX = isLeft ? monLeft + 1 : monRight - 1;
        const dockY = monTop + monH * (0.14 + t * 0.52);

        const dy = dockY - portY;
        const absDy = Math.abs(dy);
        const horizSpan = Math.abs(dockX - portX);

        let d: string;
        if (absDy < 3 || horizSpan < absDy + 10) {
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        } else {
          const stub = Math.max(10, (horizSpan - absDy) * 0.48);
          const elbow1X = isLeft ? portX + stub : portX - stub;
          const elbow2X = isLeft ? elbow1X + absDy : elbow1X - absDy;
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${elbow1X.toFixed(1)} ${portY.toFixed(1)} L ${elbow2X.toFixed(1)} ${dockY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        }

        nextTraces.push({ idx, d, port: [portX, portY], dock: [dockX, dockY] });
      } else {
        const isTop = isLeft;
        const portX = bRect.left + bRect.width / 2 - stageRect.left;
        const portY = (isTop ? bRect.bottom : bRect.top) - stageRect.top;

        const bankCount = isTop ? splitPoint : Math.max(1, total - splitPoint);
        const bankPos = isTop ? idx : idx - splitPoint;
        const t = bankCount <= 1 ? 0.5 : bankPos / (bankCount - 1);

        const dockX = monLeft + monW * (0.16 + t * 0.68);
        const dockY = isTop ? monTop + 2 : monBottom - 12;

        const dx = dockX - portX;
        const absDx = Math.abs(dx);
        const vertSpan = Math.abs(dockY - portY);

        let d: string;
        if (absDx < 4 || vertSpan < absDx + 10) {
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        } else {
          const stub = Math.max(8, (vertSpan - absDx) * 0.5);
          const elbow1Y = isTop ? portY + stub : portY - stub;
          const elbow2Y = isTop ? elbow1Y + absDx : elbow1Y - absDx;
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${portX.toFixed(1)} ${elbow1Y.toFixed(1)} L ${dockX.toFixed(1)} ${elbow2Y.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        }

        nextTraces.push({ idx, d, port: [portX, portY], dock: [dockX, dockY] });
      }
    }

    setStageSize({ w: stageRect.width, h: stageRect.height });
    setTraces(nextTraces);
  }, [total, splitPoint]);

  React.useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    recomputeHarness();
    const rafId = requestAnimationFrame(recomputeHarness);
    const ro = new ResizeObserver(() => recomputeHarness());
    ro.observe(stageEl);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [recomputeHarness]);

  // Auto-pause off-screen via IntersectionObserver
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

  // Auto-propagate swimlane feed one by one (uninterrupted by hover)
  React.useEffect(() => {
    if (!isVisible || !isPlaying || total <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % total);
    }, SEQUENCE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isVisible, isPlaying, total]);

  // Swiss Minimalist Curated Rack Row (Clean Hairline Aesthetics on Pure White)
  const renderRackSlot = (
    study: ProjectCaseStudy,
    idx: number,
    side: "left" | "right"
  ) => {
    const isActive = idx === safeActiveIdx;
    const numLabel = String(idx + 1).padStart(2, "0");

    return (
      <button
        key={study.slug}
        ref={(el) => {
          bayRefs.current[idx] = el;
        }}
        type="button"
        onClick={() => handleSelectIdx(idx)}
        aria-pressed={isActive}
        className={`group relative w-full text-left px-2.5 lg:px-3 py-2 lg:py-2.5 min-h-[40px] lg:min-h-0 border transition-all duration-200 rounded-none cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E63216] ${
          isActive
            ? side === "left"
              ? "bg-[#0A0A0B] text-[#FFFFFF] border-[#0A0A0B] border-r-[3px] border-r-[#E63216] shadow-[0_10px_24px_rgba(10,10,11,0.16)]"
              : "bg-[#0A0A0B] text-[#FFFFFF] border-[#0A0A0B] border-l-[3px] border-l-[#E63216] shadow-[0_10px_24px_rgba(10,10,11,0.16)]"
            : "bg-[#FFFFFF] text-[#0A0A0B] border-[rgba(10,10,11,0.14)] hover:border-[#0A0A0B] hover:bg-[#FAFAFA]"
        }`}
      >
        <div
          className={`flex items-center gap-2.5 ${
            side === "right" ? "lg:flex-row-reverse lg:text-right" : ""
          }`}
        >
          <span
            className={`font-mono text-[11px] font-bold tabular-nums shrink-0 ${
              isActive ? "text-[#E63216]" : "text-[#0A0A0B]/45"
            }`}
          >
            {numLabel}
          </span>

          <span className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.02em] leading-[1.15] text-[12.5px] truncate flex-1">
            {study.title}
          </span>

          <span
            aria-hidden="true"
            className={`w-1.5 h-1.5 shrink-0 transition-colors ${
              isActive
                ? "bg-[#E63216]"
                : "bg-[rgba(10,10,11,0.18)] group-hover:bg-[#E63216]"
            }`}
          />
        </div>
      </button>
    );
  };

  const indexLabel = String(safeActiveIdx + 1).padStart(2, "0");
  const totalLabel = String(total).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="projects-theater"
      aria-label="Selected Works Studio Desk"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0B] pt-20 sm:pt-24 lg:pt-20 pb-8 lg:pb-5 lg:min-h-[100dvh] lg:h-[100dvh] flex flex-col justify-between rounded-none overflow-x-clip lg:overflow-hidden contain-paint"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between gap-4 lg:gap-3 min-h-0">
        {/* Compact Pure-White Editorial Header + Category Filters */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 border-b border-[rgba(10,10,11,0.14)] pb-3 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#E63216] shrink-0">
              ARCHIVE · {totalLabel} SYSTEMS
            </span>
            <h1 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(1.65rem,3vw,2.45rem)] text-[#0A0A0B]">
              Selected Works.
            </h1>
          </div>

          <nav
            aria-label="Filter projects by discipline"
            className="flex items-center gap-4 sm:gap-5 overflow-x-auto no-scrollbar whitespace-nowrap -mx-1 px-1"
          >
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? CASE_STUDIES.length
                  : CASE_STUDIES.filter((c) => c.category === cat).length;
              const isSelected = activeCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`py-1 border-b-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors rounded-none cursor-pointer shrink-0 ${isSelected
                    ? "border-[#E63216] text-[#0A0A0B] font-bold"
                    : "border-transparent text-[#0A0A0B]/55 hover:text-[#0A0A0B] font-medium"
                    }`}
                >
                  {cat}{" "}
                  <span className="tabular-nums opacity-65">{count}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* ===================================================================
            CURATED MINIMALIST STUDIO DESK STAGE
            Left Index Rack (3 cols) + Studio Display & Mac Mini (6 cols) + Right Index Rack (3 cols)
            =================================================================== */}
        <div
          ref={stageRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-5 lg:gap-7 flex-1 min-h-0 my-auto"
        >
          {/* Whisper-Fine Architectural 45°-Mitered PCB Hairline Harness (Desktop Only) */}
          {traces.length > 0 && (
            <svg
              aria-hidden="true"
              width={stageSize.w}
              height={stageSize.h}
              viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
              className="pointer-events-none hidden lg:block absolute inset-0 z-0 overflow-visible"
            >
              {traces.map((t) => {
                const isActive = t.idx === safeActiveIdx;
                return (
                  <g key={t.idx}>
                    <path
                      d={t.d}
                      fill="none"
                      stroke={isActive ? "rgba(230,50,22,0.28)" : "rgba(10,10,11,0.13)"}
                      strokeWidth={isActive ? "1.6" : "0.9"}
                      strokeLinejoin="miter"
                    />
                    {isActive && (
                      <path
                        key={`pulse-${safeActiveIdx}-${activeCategory}`}
                        d={t.d}
                        fill="none"
                        stroke="#E63216"
                        strokeWidth="1.8"
                        strokeLinecap="square"
                        pathLength={100}
                        className="reactor-fuel-pulse"
                      />
                    )}
                    <circle
                      cx={t.port[0]}
                      cy={t.port[1]}
                      r={isActive ? 2.4 : 1.5}
                      fill={isActive ? "#E63216" : "rgba(10,10,11,0.35)"}
                    />
                    <circle
                      cx={t.dock[0]}
                      cy={t.dock[1]}
                      r={isActive ? 2.2 : 1.4}
                      fill={isActive ? "#E63216" : "rgba(10,10,11,0.35)"}
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* LEFT MINIMAL RACK COLUMN (3 Columns · Mobile below display) */}
          <div className="relative z-10 order-3 lg:order-1 lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-2 lg:gap-2.5">
            {leftItems.map((study, i) => renderRackSlot(study, i, "left"))}
          </div>

          {/* CENTERPIECE: CURATED STUDIO DISPLAY + MINIMAL MAC MINI (6 Columns · Mobile First) */}
          <div
            ref={monitorAnchorRef}
            className="relative z-10 order-1 lg:order-2 lg:col-span-6 w-full"
          >
            {activeProject && (
              <MacStudioStage
                project={activeProject}
                activeIdx={safeActiveIdx}
                total={total}
                direction={direction}
                previewSrc={resolvePreview(activeProject, imageErrors)}
                isPlaying={isPlaying}
                onImageError={markImageError}
              />
            )}

            {/* Mobile-Only Immediate Case Study & Live Action Row Right Under Display */}
            {activeProject && (
              <div className="flex lg:hidden items-center justify-center gap-2.5 pt-3">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  style={{
                    background:
                      "linear-gradient(155deg, #F04024 0%, #E63216 54%, #9E1B07 100%)",
                    boxShadow:
                      "-2px 3px 0 #0A0A0B, 0 8px 16px rgba(10,10,11,0.22), inset 0 1px 0 rgba(255,255,255,0.34)",
                  }}
                  className="h-10 px-4 inline-flex items-center justify-center gap-1.5 border border-[#0A0A0B] text-[#FFFFFF] active:translate-y-[2px] active:-translate-x-[1px] font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all rounded-none whitespace-nowrap"
                >
                  <span>CASE STUDY</span>
                  <DirectionalArrow direction="right" className="w-3.5 h-3.5" />
                </Link>

                {activeProject.evidence.liveUrl && (
                  <a
                    href={activeProject.evidence.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background:
                        "linear-gradient(155deg, #242832 0%, #0D0E13 58%, #040406 100%)",
                      boxShadow:
                        "-2px 3px 0 #E63216, 0 8px 16px rgba(10,10,11,0.20), inset 0 1px 0 rgba(255,255,255,0.26)",
                    }}
                    className="h-10 px-4 inline-flex items-center justify-center gap-1 border border-[#0A0A0B] text-[#FFFFFF] active:translate-y-[2px] active:-translate-x-[1px] font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all rounded-none whitespace-nowrap"
                  >
                    <span>LIVE</span>
                    <DirectionalArrow direction="up-right" className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* RIGHT MINIMAL RACK COLUMN (3 Columns) + Desktop Carved 3D Case Study & Live Buttons Underneath */}
          <div className="relative z-10 order-4 lg:order-3 lg:col-span-3 flex flex-col gap-3 -mt-3 lg:mt-0">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 lg:gap-2.5">
              {rightItems.map((study, i) =>
                renderRackSlot(study, splitPoint + i, "right")
              )}
            </div>

            {activeProject && (
              <div className="hidden lg:flex items-center justify-end gap-2 pt-3">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  style={{
                    background:
                      "linear-gradient(155deg, #F04024 0%, #E63216 54%, #9E1B07 100%)",
                    boxShadow:
                      "-2px 3px 0 #0A0A0B, 0 8px 16px rgba(10,10,11,0.24), inset 0 1px 0 rgba(255,255,255,0.34), inset -1px 0 0 rgba(255,255,255,0.16)",
                  }}
                  className="h-8 px-3.5 inline-flex items-center justify-center gap-1.5 border border-[#0A0A0B] text-[#FFFFFF] hover:brightness-110 active:translate-y-[2px] active:-translate-x-[1px] font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all rounded-none whitespace-nowrap"
                >
                  <span>CASE STUDY</span>
                  <DirectionalArrow direction="right" className="w-3.5 h-3.5" />
                </Link>

                {activeProject.evidence.liveUrl && (
                  <a
                    href={activeProject.evidence.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background:
                        "linear-gradient(155deg, #242832 0%, #0D0E13 58%, #040406 100%)",
                      boxShadow:
                        "-2px 3px 0 #E63216, 0 8px 16px rgba(10,10,11,0.22), inset 0 1px 0 rgba(255,255,255,0.26), inset -1px 0 0 rgba(255,255,255,0.1)",
                    }}
                    className="h-8 px-3 inline-flex items-center justify-center gap-1 border border-[#0A0A0B] text-[#FFFFFF] hover:border-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all rounded-none whitespace-nowrap"
                  >
                    <span>LIVE</span>
                    <DirectionalArrow direction="up-right" className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ===================================================================
            MINIMAL ARCHITECTURAL DESK DATUM & CARVED 3D TRANSPORT STRIP
            =================================================================== */}
        <footer className="border-t border-[rgba(10,10,11,0.14)] pt-3 pb-1 grid grid-cols-1 md:grid-cols-3 items-center gap-2 shrink-0">
          <span className="hidden md:inline justify-self-start font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]/60">
            SWIMLANE FEED · {activeProject?.category}
          </span>

          {/* Mathematically Dead-Center Carved 3D Transport Cluster Under Display Stand */}
          <div className="flex items-center justify-center justify-self-center gap-2">

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              style={{
                background:
                  "linear-gradient(155deg, #242832 0%, #0D0E13 58%, #040406 100%)",
                boxShadow:
                  "-2px 3px 0 #1E222B, 0 6px 12px rgba(10,10,11,0.18), inset 0 1px 0 rgba(255,255,255,0.24)",
              }}
              className="w-10 h-10 lg:w-8 lg:h-8 flex items-center justify-center border border-[#0A0A0B] text-[#FFFFFF] hover:border-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] transition-all rounded-none cursor-pointer"
            >
              <DirectionalArrow direction="left" className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? "Pause swimlane feed" : "Play swimlane feed"}
              style={{
                background:
                  "linear-gradient(155deg, #242832 0%, #0D0E13 58%, #040406 100%)",
                boxShadow:
                  "-2px 3px 0 #E63216, 0 6px 12px rgba(10,10,11,0.2), inset 0 1px 0 rgba(255,255,255,0.26)",
              }}
              className="h-10 lg:h-8 px-4 lg:px-3.5 flex items-center justify-center border border-[#0A0A0B] text-[#FFFFFF] hover:border-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-all rounded-none cursor-pointer min-w-[78px] lg:min-w-[72px]"
            >
              {isPlaying ? "PAUSE" : "PLAY"}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              style={{
                background:
                  "linear-gradient(155deg, #242832 0%, #0D0E13 58%, #040406 100%)",
                boxShadow:
                  "-2px 3px 0 #1E222B, 0 6px 12px rgba(10,10,11,0.18), inset 0 1px 0 rgba(255,255,255,0.24)",
              }}
              className="w-10 h-10 lg:w-8 lg:h-8 flex items-center justify-center border border-[#0A0A0B] text-[#FFFFFF] hover:border-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] transition-all rounded-none cursor-pointer"
            >
              <DirectionalArrow direction="right" className="w-3.5 h-3.5" />
            </button>
          </div>

          <span className="justify-self-center md:justify-self-end font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A0A0B] tabular-nums">
            <span className="text-[#E63216]">{indexLabel}</span> / {totalLabel}
          </span>
        </footer>
      </div>
    </section>
  );
}
