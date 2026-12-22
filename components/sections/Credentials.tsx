"use client";

import * as React from "react";
import { credentials } from "@/lib/profile";
import { CredentialsReactor } from "@/components/sections/CredentialsReactor";

const SEQUENCE_INTERVAL_MS = 2800;

interface MeasuredTrace {
  idx: number;
  d: string;
  port: [number, number];
  dock: [number, number];
}

export function Credentials() {
  const [activeIdx, setActiveIdx] = React.useState<number>(5);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  const [stageSize, setStageSize] = React.useState<{ w: number; h: number }>({
    w: 1200,
    h: 500,
  });
  const [traces, setTraces] = React.useState<MeasuredTrace[]>([]);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const reactorWrapRef = React.useRef<HTMLDivElement | null>(null);
  const plaqueRefs = React.useRef<Record<number, HTMLButtonElement | null>>({});

  const total = credentials.length;

  const leftItems = React.useMemo(
    () =>
      credentials
        .map((cred, idx) => ({ cred, idx }))
        .filter(({ idx }) => idx % 2 === 0),
    []
  );
  const rightItems = React.useMemo(
    () =>
      credentials
        .map((cred, idx) => ({ cred, idx }))
        .filter(({ idx }) => idx % 2 === 1),
    []
  );

  // Measure exact live plaque port positions & reactor perimeter (Horizontal on Desktop, Vertical on Mobile)
  const recomputeHarness = React.useCallback(() => {
    const stageEl = stageRef.current;
    const reactorEl = reactorWrapRef.current;
    if (!stageEl || !reactorEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;

    const reactorRect = reactorEl.getBoundingClientRect();
    const cx = reactorRect.left - stageRect.left + reactorRect.width / 2;
    const cy = reactorRect.top - stageRect.top + reactorRect.height / 2;
    const reactorRadius = (reactorRect.width / 2) * 0.94; // exact outer machined bezel rim

    const nextTraces: MeasuredTrace[] = [];

    for (let idx = 0; idx < total; idx++) {
      const btn = plaqueRefs.current[idx];
      if (!btn) continue;
      const r = btn.getBoundingClientRect();

      if (isDesktop) {
        const isLeft = idx % 2 === 0;
        const portX = isLeft
          ? r.right - stageRect.left - 3
          : r.left - stageRect.left + 3;
        const portY = r.top - stageRect.top + r.height / 2;

        const clampedDy = Math.max(
          -reactorRadius * 0.82,
          Math.min(reactorRadius * 0.82, (portY - cy) * 0.86)
        );
        const dockY = cy + clampedDy;
        const chordX = Math.sqrt(
          Math.max(0, reactorRadius * reactorRadius - clampedDy * clampedDy)
        );
        const dockX = isLeft ? cx - chordX : cx + chordX;

        const dy = dockY - portY;
        const absDy = Math.abs(dy);
        const horizSpan = Math.abs(dockX - portX);

        let d: string;
        if (absDy < 3 || horizSpan < absDy + 18) {
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        } else {
          const stub = Math.max(18, (horizSpan - absDy) * 0.55);
          const elbow1X = isLeft ? portX + stub : portX - stub;
          const elbow2X = isLeft ? elbow1X + absDy : elbow1X - absDy;
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${elbow1X.toFixed(1)} ${portY.toFixed(1)} L ${elbow2X.toFixed(1)} ${dockY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        }

        nextTraces.push({ idx, d, port: [portX, portY], dock: [dockX, dockY] });
      } else {
        // Mobile Vertical Setting: Top bank (idx even) feeds top rim, Bottom bank (idx odd) feeds bottom rim
        const isTop = idx % 2 === 0;
        const portX = r.left - stageRect.left + r.width / 2;
        const portY = isTop
          ? r.bottom - stageRect.top - 1
          : r.top - stageRect.top + 1;

        const clampedDx = Math.max(
          -reactorRadius * 0.74,
          Math.min(reactorRadius * 0.74, (portX - cx) * 0.72)
        );
        const dockX = cx + clampedDx;
        const chordY = Math.sqrt(
          Math.max(0, reactorRadius * reactorRadius - clampedDx * clampedDx)
        );
        const dockY = isTop ? cy - chordY : cy + chordY;

        const dx = dockX - portX;
        const absDx = Math.abs(dx);
        const vertSpan = Math.abs(dockY - portY);

        let d: string;
        if (absDx < 4 || vertSpan < absDx + 10) {
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        } else {
          const stub = Math.max(10, (vertSpan - absDx) * 0.5);
          const elbow1Y = isTop ? portY + stub : portY - stub;
          const elbow2Y = isTop ? elbow1Y + absDx : elbow1Y - absDx;
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${portX.toFixed(1)} ${elbow1Y.toFixed(1)} L ${dockX.toFixed(1)} ${elbow2Y.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        }

        nextTraces.push({ idx, d, port: [portX, portY], dock: [dockX, dockY] });
      }
    }

    setStageSize({ w: stageRect.width, h: stageRect.height });
    setTraces(nextTraces);
  }, [total]);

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
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-sequence clockwise around all 11 credentials (never interrupted by mouse hover)
  React.useEffect(() => {
    if (!isVisible || !isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, SEQUENCE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isVisible, isPlaying, total]);

  const renderParallelogramPlaque = (
    cred: (typeof credentials)[number],
    idx: number,
    side: "left" | "right"
  ) => {
    const isActive = idx === activeIdx;
    const isCharged = idx <= activeIdx;
    const numLabel = String(idx + 1).padStart(2, "0");

    const skewShell = side === "left" ? "lg:-skew-x-[11deg]" : "lg:skew-x-[11deg]";
    const counterSkew = side === "left" ? "lg:skew-x-[11deg]" : "lg:-skew-x-[11deg]";

    const plaqueShadow = isActive
      ? side === "left"
        ? "3px 3px 0 #9E1B07, 0 8px 18px rgba(10,10,11,0.28), inset 0 1px 0 rgba(255,255,255,0.2)"
        : "-3px 3px 0 #9E1B07, 0 8px 18px rgba(10,10,11,0.28), inset 0 1px 0 rgba(255,255,255,0.2)"
      : side === "left"
      ? "2px 3px 0 #232732, 0 6px 14px rgba(10,10,11,0.16), inset 0 1px 0 rgba(255,255,255,0.12)"
      : "-2px 3px 0 #232732, 0 6px 14px rgba(10,10,11,0.16), inset 0 1px 0 rgba(255,255,255,0.12)";

    return (
      <button
        key={cred.title}
        ref={(el) => {
          plaqueRefs.current[idx] = el;
        }}
        type="button"
        onClick={() => setActiveIdx(idx)}
        aria-pressed={isActive}
        style={{
          background: isActive
            ? "linear-gradient(145deg, #171921 0%, #090A0D 62%, #1A0A07 100%)"
            : "linear-gradient(145deg, #16181F 0%, #090A0D 68%, #050507 100%)",
          boxShadow: plaqueShadow,
        }}
        className={`relative w-full px-3.5 py-2 lg:px-4 lg:py-2 rounded-none transition-all duration-300 cursor-pointer border ${skewShell} ${
          isActive
            ? side === "left"
              ? "border-[#E63216] border-r-[3px] border-r-[#FF4A2B]"
              : "border-[#E63216] border-l-[3px] border-l-[#FF4A2B]"
            : "border-[rgba(255,255,255,0.12)] hover:border-[rgba(230,50,22,0.65)]"
        }`}
      >
        {/* Subtle Brushed-Metal Diagonal Sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              "linear-gradient(120deg, rgba(255,255,255,0.14) 0%, transparent 40%, transparent 68%, rgba(255,255,255,0.05) 100%)",
          }}
        />

        {/* Sleek Single-Row Counter-Skewed Typography (Issuer/Date/Badge shown in Reactor Core) */}
        <div
          className={`relative z-10 flex items-center gap-2.5 ${counterSkew} ${
            side === "left"
              ? "flex-row text-right justify-end"
              : "flex-row-reverse text-left justify-end"
          }`}
        >
          <span className="min-w-0 flex-1 font-[family-name:var(--font-space-grotesk)] font-semibold tracking-[-0.015em] text-[12.5px] sm:text-[13px] leading-[1.2] text-[#FFFFFF] truncate">
            {cred.title}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {side === "right" && (
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                  isActive
                    ? "bg-[#FF4A2B] shadow-[0_0_7px_#E63216]"
                    : isCharged
                    ? "bg-[#E63216]/75"
                    : "bg-[#FFFFFF]/22"
                }`}
              />
            )}

            <span
              className={`font-mono tabular-nums text-[11px] font-bold tracking-[0.08em] ${
                isActive ? "text-[#FF4A2B]" : "text-[#E63216]/90"
              }`}
            >
              {numLabel}
            </span>

            {side === "left" && (
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                  isActive
                    ? "bg-[#FF4A2B] shadow-[0_0_7px_#E63216]"
                    : isCharged
                    ? "bg-[#E63216]/75"
                    : "bg-[#FFFFFF]/22"
                }`}
              />
            )}
          </div>
        </div>
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="credentials"
      data-scroll-reveal="custom"
      aria-label="Certifications & Accreditations"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-16 sm:pt-20 lg:pt-22 pb-10 sm:pb-12 lg:pb-10 lg:min-h-[100dvh] flex flex-col justify-between rounded-none overflow-hidden contain-paint"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between gap-7 lg:gap-8">
        {/* Compact Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-1 lg:pb-2">
          <div>
            <span className="block font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#E63216] mb-1.5">
              06 · CREDENTIALS
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.93] text-[clamp(2rem,4vw,3.5rem)] text-[#0A0A0B]">
              Audited Accreditations.
            </h2>
          </div>

          <p className="font-sans text-[14px] sm:text-[15px] font-normal leading-[1.5] text-[#27272A] max-w-[38ch]">
            Eleven institutional specializations and competitive engineering
            honors verified across AI, systems architecture, and product
            delivery.
          </p>
        </div>

        {/* 3-Column 3D Arc Reactor Stage + Dynamically Measured 45°-Mitered PCB Circuit Harness */}
        <div
          ref={stageRef}
          className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,275px)_1fr_minmax(0,275px)] items-center gap-6 lg:gap-4 flex-1"
        >
          {/* Exact Pixel-Locked 45°-Mitered PCB Wiring Harness (Vertical on Mobile, Horizontal on Desktop) */}
          {traces.length > 0 && (
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
              className="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-visible"
            >
              {traces.map((trace) => {
                const isActive = trace.idx === activeIdx;
                const isCharged = trace.idx <= activeIdx;

                return (
                  <g key={trace.idx}>
                    {/* 3D Recessed Dark PCB Channel Shadow */}
                    <path
                      d={trace.d}
                      fill="none"
                      stroke="rgba(10,10,11,0.16)"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform="translate(0, 1.4)"
                    />
                    {/* Machined Metallic PCB Trace Body */}
                    <path
                      d={trace.d}
                      fill="none"
                      stroke={
                        isActive
                          ? "#E63216"
                          : isCharged
                          ? "#3B404E"
                          : "#222630"
                      }
                      strokeWidth={isActive ? "2.4" : "1.8"}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-colors duration-300"
                    />
                    {/* Crisp Top Specular Metallic Edge Lip */}
                    <path
                      d={trace.d}
                      fill="none"
                      stroke={
                        isActive
                          ? "rgba(255,210,196,0.65)"
                          : "rgba(255,255,255,0.45)"
                      }
                      strokeWidth="0.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform="translate(0, -0.7)"
                    />

                    {/* Active High-Energy Fuel Pulse racing from Plaque -> Arc Reactor */}
                    {isActive && isVisible && (
                      <>
                        <path
                          d={trace.d}
                          pathLength={100}
                          fill="none"
                          stroke="#E63216"
                          strokeOpacity="0.4"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="reactor-fuel-pulse"
                        />
                        <path
                          d={trace.d}
                          pathLength={100}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="reactor-fuel-pulse"
                        />
                      </>
                    )}

                    {/* Machined Solder Via Pads anchored directly on Plaque Port & Reactor Rim */}
                    <circle
                      cx={trace.port[0]}
                      cy={trace.port[1]}
                      r="3.8"
                      fill="#14161D"
                      stroke={isActive ? "#E63216" : "#585E6E"}
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={trace.port[0]}
                      cy={trace.port[1]}
                      r="1.5"
                      fill={isActive ? "#FFFFFF" : isCharged ? "#E63216" : "#9BA3B5"}
                    />
                    <circle
                      cx={trace.dock[0]}
                      cy={trace.dock[1]}
                      r="3.2"
                      fill="#14161D"
                      stroke={isActive ? "#FF4A2B" : "#444958"}
                      strokeWidth="1.1"
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* Top Bank on Mobile (2x3 Grid) / Left Column on Desktop (6 Odd Plaques) */}
          <div className="relative z-10 order-1 grid grid-cols-2 gap-2.5 lg:flex lg:flex-col lg:gap-6 lg:pl-2">
            {leftItems.map(({ cred, idx }) =>
              renderParallelogramPlaque(cred, idx, "left")
            )}
          </div>

          {/* Center: Balanced 3D Textured Arc Reactor */}
          <div className="relative z-10 order-2 flex items-center justify-center py-5 lg:py-0 px-1">
            <div ref={reactorWrapRef} className="w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[405px] xl:max-w-[425px]">
              <CredentialsReactor
                credentials={credentials}
                activeIdx={activeIdx}
                onSelect={setActiveIdx}
              />
            </div>
          </div>

          {/* Bottom Bank on Mobile (2-Col Grid, 5th Centered) / Right Column on Desktop (5 Even Plaques) */}
          <div className="relative z-10 order-3 grid grid-cols-2 gap-2.5 lg:flex lg:flex-col lg:gap-7 lg:pr-2">
            {rightItems.map(({ cred, idx }, arrIdx) => (
              <div
                key={cred.title}
                className={
                  arrIdx === rightItems.length - 1
                    ? "col-span-2 w-[54%] mx-auto lg:w-full lg:mx-0"
                    : "w-full"
                }
              >
                {renderParallelogramPlaque(cred, idx, "right")}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Director's Control & Verification Rail */}
        <div className="flex items-center gap-4 sm:gap-6 pt-3 lg:pt-4">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-pressed={!isPlaying}
            className="h-9 px-4 border border-[#0A0A0B] bg-[#0A0A0B] font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF] hover:bg-[#E63216] hover:border-[#E63216] transition-colors rounded-none shrink-0 min-w-[78px]"
          >
            {isPlaying ? "PAUSE" : "PLAY"}
          </button>

          <div
            aria-hidden="true"
            className="relative flex-1 h-[1px] bg-[rgba(10,10,11,0.18)] overflow-hidden"
          >
            <div
              className="absolute top-0 bottom-0 left-0 bg-[#E63216] transition-all duration-500 ease-out"
              style={{ width: `${((activeIdx + 1) / total) * 100}%` }}
            />
          </div>

          <span className="font-mono tabular-nums text-[12px] font-bold uppercase tracking-[0.1em] text-[#0A0A0B] shrink-0">
            {String(activeIdx + 1).padStart(2, "0")} OF{" "}
            {String(total).padStart(2, "0")} VERIFIED
          </span>
        </div>
      </div>
    </section>
  );
}
