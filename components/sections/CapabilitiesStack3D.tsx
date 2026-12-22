"use client";

import * as React from "react";
import gsap from "gsap";

interface CapabilitiesStack3DProps {
  activeIndex: string;
  onSelect: (index: string) => void;
  onHover: (index: string) => void;
  isVisible: boolean;
}

interface SlabMeta {
  index: "01" | "02" | "03" | "04";
  label: string;
  cy: number;
  side: "left" | "right";
}

const SLABS: readonly SlabMeta[] = [
  { index: "01", label: "Application Engineering", cy: 96, side: "left" },
  { index: "02", label: "Backend & Data Systems", cy: 212, side: "right" },
  { index: "03", label: "Intelligent Systems & AI", cy: 328, side: "left" },
  { index: "04", label: "Product Craft & Architecture", cy: 444, side: "right" },
] as const;

const CX = 180;
const RX = 88;
const RY = 44;
const THICKNESS = 16;

// Static 2D square motherboard trace geometry hoisted to module scope (zero per-render allocation)
const PCB_TRACES: readonly string[] = [
  // TOP EDGE radiating 45°-elbow traces
  "M -15,-22 L -15,-31 L -24,-40 L -24,-51",
  "M -9,-22 L -9,-34 L -15,-40 L -15,-52",
  "M -3,-22 L -3,-38 L -7,-42 L -7,-52",
  "M 3,-22 L 3,-35 L 9,-41 L 9,-52",
  "M 9,-22 L 9,-31 L 18,-40 L 18,-51",
  "M 15,-22 L 15,-28 L 27,-40 L 34,-40",
  // BOTTOM EDGE radiating 45°-elbow traces
  "M -15,22 L -15,28 L -27,40 L -34,40",
  "M -9,22 L -9,31 L -18,40 L -18,51",
  "M -3,22 L -3,35 L -9,41 L -9,52",
  "M 3,22 L 3,38 L 7,42 L 7,52",
  "M 9,22 L 9,34 L 15,40 L 15,52",
  "M 15,22 L 15,31 L 24,40 L 24,51",
  // LEFT EDGE radiating 45°-elbow traces
  "M -22,-15 L -31,-15 L -40,-24 L -51,-24",
  "M -22,-9 L -34,-9 L -40,-15 L -52,-15",
  "M -22,-3 L -38,-3 L -42,-7 L -52,-7",
  "M -22,3 L -35,3 L -41,9 L -52,9",
  "M -22,9 L -31,9 L -40,18 L -51,18",
  "M -22,15 L -28,15 L -40,27 L -40,34",
  // RIGHT EDGE radiating 45°-elbow traces
  "M 22,-15 L 28,-15 L 40,-27 L 40,-34",
  "M 22,-9 L 31,-9 L 40,-18 L 51,-18",
  "M 22,-3 L 35,-3 L 41,-9 L 52,-9",
  "M 22,3 L 38,3 L 42,7 L 52,7",
  "M 22,9 L 34,9 L 40,15 L 52,15",
  "M 22,15 L 31,15 L 40,24 L 51,24",
  // Corner secondary micro-spurs
  "M -30,-30 L -38,-38 L -46,-38",
  "M 30,-30 L 38,-38 L 46,-38",
  "M -30,30 L -38,38 L -46,38",
  "M 30,30 L 38,38 L 46,38",
];

// Single merged path string cuts ~300+ SVG DOM nodes across the 4 plates down to 1 path per pass
const COMBINED_PCB_D = PCB_TRACES.join(" ");

// 8 primary cardinal bus traces (2 per edge) for lightweight outward pulse animation
const PRIMARY_BUS_TRACES: readonly string[] = [
  PCB_TRACES[1],
  PCB_TRACES[4],
  PCB_TRACES[7],
  PCB_TRACES[10],
  PCB_TRACES[13],
  PCB_TRACES[16],
  PCB_TRACES[19],
  PCB_TRACES[22],
];

// Terminal solder via pads at trace endpoints (all strictly inside [-52, 52])
const PCB_VIAS: readonly [number, number][] = [
  [-24, -51], [-15, -52], [-7, -52], [9, -52], [18, -51], [34, -40],
  [-34, 40], [-18, 51], [-9, 52], [7, 52], [15, 52], [24, 51],
  [-51, -24], [-52, -15], [-52, -7], [-52, 9], [-51, 18], [-40, 34],
  [40, -34], [51, -18], [52, -9], [52, 7], [52, 15], [51, 24],
  [-46, -38], [46, -38], [-46, 38], [46, 38],
];

// Central rounded CPU socket border path
const SOCKET_PATH =
  "M -18,-22 L 18,-22 Q 22,-22 22,-18 L 22,18 Q 22,22 18,22 L -18,22 Q -22,22 -22,18 L -22,-18 Q -22,-22 -18,-22 Z";

/**
 * Authentic 45°-mitered motherboard PCB wiring projected onto the isometric
 * top face via `scale(1, 0.5) rotate(45)` and hard-clipped inside `plate-top-clip`.
 * Uses merged paths for minimal DOM weight and strictly one-by-one slow arrival cascade.
 */
function PlateCircuitEngraving({
  isActive,
  isVisible,
  cascadeIndex,
}: {
  isActive: boolean;
  isVisible: boolean;
  cascadeIndex: number;
}) {
  const cutStroke = isActive ? "rgba(74, 8, 2, 0.72)" : "rgba(0, 0, 0, 0.82)";
  const lipStroke = isActive
    ? "rgba(255, 224, 212, 0.42)"
    : "rgba(255, 255, 255, 0.22)";
  const viaFill = isActive
    ? "rgba(255, 240, 232, 0.86)"
    : "rgba(220, 226, 238, 0.52)";

  // Exact arrival time of the 8.0s linear spine beam (y=40 -> 504, 2.00s per 116px slab)
  const cascadeDelay = `${(0.97 + cascadeIndex * 2.0).toFixed(2)}s`;

  return (
    <g className="pointer-events-none">
      {/* Subtle Brushed Silicon Studio Sheen */}
      <polygon
        points={`0,${-RY} ${RX},0 0,${RY} ${-RX},0`}
        fill="url(#silicon-surface-sheen)"
      />

      {/* Hard-Clipped Isometric Motherboard Projection */}
      <g clipPath="url(#plate-top-clip)">
        <g transform="scale(1, 0.5) rotate(45)">
          {/* Pass 1: Recessed Laser-Carved Dark Channel (single merged path) */}
          <g
            fill="none"
            stroke={cutStroke}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(-0.45, -0.45)"
          >
            <path d={SOCKET_PATH} strokeWidth="1.7" />
            <path d={COMBINED_PCB_D} />
          </g>

          {/* Pass 2: Lit Machined Bevel Lip (single merged path) */}
          <g
            fill="none"
            stroke={lipStroke}
            strokeWidth="0.85"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0.45, 0.45)"
          >
            <path d={SOCKET_PATH} strokeWidth="1.2" />
            <path d={COMBINED_PCB_D} />
          </g>

          {/* Terminal Solder Via Pads */}
          {PCB_VIAS.map(([vx, vy], i) => (
            <circle
              key={`via-${i}`}
              cx={vx}
              cy={vy}
              r="1.45"
              fill={viaFill}
              stroke={cutStroke}
              strokeWidth="0.8"
            />
          ))}

          {/* NON-HOVERED PLATES: Strictly One-by-One Slow Red Cascade (zero simultaneous flash) */}
          {!isActive && isVisible && (
            <g>
              <g
                fill="none"
                stroke="#E63216"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="plate-cascade-red"
                style={{ animationDelay: cascadeDelay }}
              >
                <path d={SOCKET_PATH} strokeWidth="1.95" />
                <path d={COMBINED_PCB_D} strokeOpacity="0.68" />
              </g>

              {/* Lightweight 8-bus outward red pulse synced to exact spine arrival */}
              {PRIMARY_BUS_TRACES.map((d, i) => (
                <path
                  key={`cp-${i}`}
                  d={d}
                  pathLength={100}
                  fill="none"
                  stroke="#FF5638"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  className="plate-cascade-pulse"
                  style={{ animationDelay: cascadeDelay }}
                />
              ))}
            </g>
          )}

          {/* ACTIVE PLATE: Phase 1 (2 Sharp Red Blinks) -> Phase 2 (Smooth Light Circulation) */}
          {isActive && isVisible && (
            <g>
              <g
                fill="none"
                stroke="#FF2A0C"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="circuit-red-blink"
              >
                <path d={SOCKET_PATH} strokeWidth="2.2" />
                <path d={COMBINED_PCB_D} />
              </g>

              {/* Phase 2: Luminous white light circulating around CPU socket & 8 primary buses */}
              <path
                d={SOCKET_PATH}
                pathLength={100}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.1"
                strokeLinecap="round"
                className="circuit-light-loop"
              />
              {PRIMARY_BUS_TRACES.map((d, i) => (
                <path
                  key={`circ-${i}`}
                  d={d}
                  pathLength={100}
                  fill="none"
                  stroke="#FFF4EE"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  className="circuit-light-loop-inner"
                />
              ))}
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

/**
 * Solid CNC-Machined Metallic Isometric Prism (Brushed Titanium / Gunmetal / Anodized Crimson):
 * Directional brushed-metal faces, razor-sharp machined chamfer rims, and crisp contact shadow.
 */
function MetalPrism({
  cx,
  cy,
  rx,
  ry,
  h,
  tone,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  h: number;
  tone: "titanium" | "gunmetal" | "crimson";
}) {
  const topFill =
    tone === "titanium"
      ? "url(#metal-ti-top)"
      : tone === "crimson"
      ? "url(#metal-cr-top)"
      : "url(#metal-gm-top)";
  const leftFill =
    tone === "titanium"
      ? "url(#metal-ti-left)"
      : tone === "crimson"
      ? "url(#metal-cr-left)"
      : "url(#metal-gm-left)";
  const rightFill =
    tone === "titanium"
      ? "url(#metal-ti-right)"
      : tone === "crimson"
      ? "url(#metal-cr-right)"
      : "url(#metal-gm-right)";
  const rimStroke =
    tone === "titanium"
      ? "rgba(255, 255, 255, 0.92)"
      : tone === "crimson"
      ? "rgba(255, 214, 200, 0.78)"
      : "rgba(218, 224, 238, 0.45)";

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Ground Contact Shadow */}
      <polygon
        points={`0,${-ry + h + 3} ${rx + 2},${h + 3} 0,${ry + h + 3} ${-rx - 2},${h + 3}`}
        fill="rgba(0,0,0,0.52)"
      />

      {/* Solid Machined Left & Right Extrusion Walls */}
      <polygon
        points={`${-rx},0 0,${ry} 0,${ry + h} ${-rx},${h}`}
        fill={leftFill}
      />
      <polygon
        points={`${rx},0 0,${ry} 0,${ry + h} ${rx},${h}`}
        fill={rightFill}
      />

      {/* Vertical Machined Corner Edge Highlight */}
      <line
        x1="0"
        y1={ry}
        x2="0"
        y2={ry + h}
        stroke={rimStroke}
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />

      {/* Brushed Metallic Top Face */}
      <polygon points={`0,${-ry} ${rx},0 0,${ry} ${-rx},0`} fill={topFill} />

      {/* Precision Milled Top Chamfer Groove */}
      <polygon
        points={`0,${-ry * 0.62} ${rx * 0.62},0 0,${ry * 0.62} ${-rx * 0.62},0`}
        fill="none"
        stroke="rgba(0,0,0,0.22)"
        strokeWidth="0.65"
      />

      {/* Sharp Specular Leading Chamfer Edge */}
      <polyline
        points={`${-rx},0 0,${-ry} ${rx},0`}
        fill="none"
        stroke={rimStroke}
        strokeWidth="0.95"
      />
    </g>
  );
}

/**
 * Turned CNC Metallic Cylinder (Brushed Titanium / Gunmetal / Anodized Crimson):
 * Realistic cylindrical specular reflection band + lathe-machined groove rings.
 */
function MetalCylinder({
  cx,
  cy,
  rx,
  ry,
  h,
  tone,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  h: number;
  tone: "titanium" | "gunmetal" | "crimson";
}) {
  const bodyFill =
    tone === "titanium"
      ? "url(#mcyl-ti-body)"
      : tone === "crimson"
      ? "url(#mcyl-cr-body)"
      : "url(#mcyl-gm-body)";
  const capFill =
    tone === "titanium"
      ? "url(#metal-ti-top)"
      : tone === "crimson"
      ? "url(#metal-cr-top)"
      : "url(#metal-gm-top)";
  const rimStroke =
    tone === "titanium"
      ? "rgba(255,255,255,0.92)"
      : tone === "crimson"
      ? "rgba(255,214,200,0.78)"
      : "rgba(218,224,238,0.48)";

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <ellipse cx="0" cy={h + 2.8} rx={rx + 2} ry={ry + 1.2} fill="rgba(0,0,0,0.52)" />
      {/* Turned Cylindrical Metallic Body */}
      <path
        d={`M ${-rx} 0 L ${-rx} ${h} A ${rx} ${ry} 0 0 0 ${rx} ${h} L ${rx} 0 Z`}
        fill={bodyFill}
      />
      {/* Precision Lathe-Milled Horizontal Groove Rings */}
      <path
        d={`M ${-rx} ${h * 0.48} A ${rx} ${ry} 0 0 0 ${rx} ${h * 0.48}`}
        fill="none"
        stroke="rgba(0,0,0,0.42)"
        strokeWidth="1.05"
      />
      <path
        d={`M ${-rx} ${h * 0.54} A ${rx} ${ry} 0 0 0 ${rx} ${h * 0.54}`}
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.65"
      />
      {/* Brushed Metallic Top Cap */}
      <ellipse
        cx="0"
        cy="0"
        rx={rx}
        ry={ry}
        fill={capFill}
        stroke={rimStroke}
        strokeWidth="0.95"
      />
      {/* Inner Concentric Turned Cap Ring */}
      <ellipse
        cx="0"
        cy="0"
        rx={rx * 0.58}
        ry={ry * 0.58}
        fill="none"
        stroke="rgba(0,0,0,0.2)"
        strokeWidth="0.65"
      />
    </g>
  );
}

/**
 * Solid CNC-Machined Metallic Miniature Objects seated on each carved microchip plate.
 */
function SlabObjects3D({
  index,
  isActive,
  coreRef,
  subRef,
}: {
  index: "01" | "02" | "03" | "04";
  isActive: boolean;
  coreRef: (el: SVGGElement | null) => void;
  subRef: (el: SVGGElement | null) => void;
}) {
  const primaryTone = isActive ? "titanium" : "crimson";
  const secondaryTone = "gunmetal";

  if (index === "01") {
    return (
      <g className="pointer-events-none">
        <g ref={subRef}>
          <MetalPrism cx={-20} cy={2} rx={15} ry={7.5} h={8} tone={secondaryTone} />
          <MetalPrism cx={18} cy={5} rx={17} ry={8.5} h={10} tone={secondaryTone} />
        </g>
        <g ref={coreRef}>
          <MetalPrism cx={0} cy={-16} rx={23} ry={11.5} h={11} tone={primaryTone} />
        </g>
      </g>
    );
  }

  if (index === "02") {
    return (
      <g className="pointer-events-none">
        <g ref={subRef}>
          <MetalCylinder cx={-25} cy={-3} rx={11.5} ry={5.8} h={13} tone={secondaryTone} />
          <MetalCylinder cx={25} cy={-3} rx={11.5} ry={5.8} h={13} tone={secondaryTone} />
        </g>
        <g ref={coreRef}>
          <MetalCylinder cx={0} cy={-12} rx={14.5} ry={7.2} h={20} tone={primaryTone} />
        </g>
      </g>
    );
  }

  if (index === "03") {
    return (
      <g className="pointer-events-none">
        <g ref={subRef}>
          <MetalPrism cx={-28} cy={-14} rx={8} ry={4} h={7} tone={secondaryTone} />
          <MetalPrism cx={28} cy={-14} rx={8} ry={4} h={7} tone={secondaryTone} />
          <MetalPrism cx={-28} cy={7} rx={8} ry={4} h={7} tone={secondaryTone} />
          <MetalPrism cx={28} cy={7} rx={8} ry={4} h={7} tone={secondaryTone} />
        </g>
        <g ref={coreRef}>
          <MetalPrism cx={0} cy={-14} rx={17} ry={8.5} h={16} tone={primaryTone} />
        </g>
      </g>
    );
  }

  return (
    <g className="pointer-events-none">
      <g ref={subRef}>
        <MetalPrism cx={0} cy={-4} rx={29} ry={14.5} h={10} tone={secondaryTone} />
      </g>
      <g ref={coreRef}>
        <MetalPrism cx={0} cy={-21} rx={15.5} ry={7.8} h={14} tone={primaryTone} />
      </g>
    </g>
  );
}

export function CapabilitiesStack3D({
  activeIndex,
  onSelect,
  onHover,
  isVisible,
}: CapabilitiesStack3DProps) {
  const slabRefs = React.useRef<Record<string, SVGGElement | null>>({});
  const redLayerRefs = React.useRef<Record<string, SVGGElement | null>>({});
  const auraRefs = React.useRef<Record<string, SVGEllipseElement | null>>({});
  const coreObjRefs = React.useRef<Record<string, SVGGElement | null>>({});
  const subObjRefs = React.useRef<Record<string, SVGGElement | null>>({});
  const beaconRefs = React.useRef<Record<string, SVGCircleElement | null>>({});

  // Event-driven, 100% GPU-composited transitions
  React.useEffect(() => {
    const activePos = SLABS.findIndex((s) => s.index === activeIndex);

    SLABS.forEach((slab, idx) => {
      const isActive = slab.index === activeIndex;
      const slabEl = slabRefs.current[slab.index];
      const redEl = redLayerRefs.current[slab.index];
      const auraEl = auraRefs.current[slab.index];
      const coreEl = coreObjRefs.current[slab.index];
      const subEl = subObjRefs.current[slab.index];
      const beaconEl = beaconRefs.current[slab.index];

      let targetY = 0;
      if (isActive) {
        targetY = -6;
      } else if (activePos !== -1) {
        targetY = idx < activePos ? -4 : 5;
      }

      if (slabEl) {
        gsap.to(slabEl, {
          y: targetY,
          scale: isActive ? 1.035 : 0.99,
          transformOrigin: `${CX}px ${slab.cy}px`,
          duration: 0.44,
          ease: "power3.out",
          force3D: true,
          overwrite: "auto",
        });
      }

      if (redEl) {
        gsap.to(redEl, {
          opacity: isActive ? 1 : 0,
          duration: 0.36,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (auraEl) {
        gsap.to(auraEl, {
          opacity: isActive ? 0.88 : 0,
          duration: 0.42,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (coreEl) {
        gsap.to(coreEl, {
          y: isActive ? -10 : 0,
          duration: 0.46,
          ease: "back.out(1.6)",
          force3D: true,
          overwrite: "auto",
        });
      }

      if (subEl) {
        gsap.to(subEl, {
          y: isActive ? -4 : 0,
          duration: 0.42,
          ease: "power3.out",
          force3D: true,
          overwrite: "auto",
        });
      }

      if (beaconEl) {
        gsap.to(beaconEl, {
          scale: isActive ? 1.45 : 1,
          transformOrigin: "center center",
          duration: 0.34,
          ease: "back.out(2)",
          overwrite: "auto",
        });
      }
    });
  }, [activeIndex]);

  const topPoints = `0,${-RY} ${RX},0 0,${RY} ${-RX},0`;
  const leftWallPoints = `${-RX},0 0,${RY} 0,${RY + THICKNESS} ${-RX},${THICKNESS}`;
  const rightWallPoints = `${RX},0 0,${RY} 0,${RY + THICKNESS} ${RX},${THICKNESS}`;

  return (
    <svg
      viewBox="0 0 360 544"
      className="w-full max-w-[340px] lg:max-w-none h-auto mx-auto overflow-visible select-none"
      role="group"
      aria-label="Interactive 4-tier 3D metallic microchip engineering stack"
    >
      <defs>
        {/* Hard Inset Isometric Diamond Clip — Mathematically Guarantees Zero Circuit Overflow */}
        <clipPath id="plate-top-clip">
          <polygon points="0,-40 80,0 0,40 -80,0" />
        </clipPath>

        {/* Anodized Silicon Plate Dark Obsidian / Brushed Metal Gradients */}
        <linearGradient id="cap-dark-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B3F4B" />
          <stop offset="48%" stopColor="#1E2027" />
          <stop offset="100%" stopColor="#0D0E12" />
        </linearGradient>
        <linearGradient id="cap-dark-left" x1="0%" y1="0%" x2="100%" y2="35%">
          <stop offset="0%" stopColor="#262A34" />
          <stop offset="32%" stopColor="#585E6E" />
          <stop offset="58%" stopColor="#2A2E38" />
          <stop offset="100%" stopColor="#12141A" />
        </linearGradient>
        <linearGradient id="cap-dark-right" x1="0%" y1="35%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0C0D12" />
          <stop offset="42%" stopColor="#242832" />
          <stop offset="72%" stopColor="#3B404E" />
          <stop offset="100%" stopColor="#111318" />
        </linearGradient>

        {/* Brushed Silicon Surface Sheen */}
        <linearGradient id="silicon-surface-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.11" />
          <stop offset="44%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>

        {/* Active International Vermilion Anodized Metallic Die Gradients */}
        <linearGradient id="cap-red-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6446" />
          <stop offset="52%" stopColor="#E63216" />
          <stop offset="100%" stopColor="#B81E09" />
        </linearGradient>
        <linearGradient id="cap-red-left" x1="0%" y1="0%" x2="100%" y2="35%">
          <stop offset="0%" stopColor="#B81E09" />
          <stop offset="32%" stopColor="#FF6C4D" />
          <stop offset="60%" stopColor="#D62A10" />
          <stop offset="100%" stopColor="#851405" />
        </linearGradient>
        <linearGradient id="cap-red-right" x1="0%" y1="35%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5C0D03" />
          <stop offset="44%" stopColor="#A61D09" />
          <stop offset="72%" stopColor="#DF3318" />
          <stop offset="100%" stopColor="#7A1305" />
        </linearGradient>

        {/* Brushed Titanium Metal (Active Primary Core) */}
        <linearGradient id="metal-ti-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#CDD3DF" />
          <stop offset="100%" stopColor="#8C94A6" />
        </linearGradient>
        <linearGradient id="metal-ti-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B2B9C8" />
          <stop offset="100%" stopColor="#697080" />
        </linearGradient>
        <linearGradient id="metal-ti-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#585E6C" />
          <stop offset="100%" stopColor="#262A33" />
        </linearGradient>

        {/* Anodized Dark Gunmetal (Secondary Hardware Modules) */}
        <linearGradient id="metal-gm-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#646A7A" />
          <stop offset="50%" stopColor="#353945" />
          <stop offset="100%" stopColor="#1B1D24" />
        </linearGradient>
        <linearGradient id="metal-gm-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B404C" />
          <stop offset="100%" stopColor="#1A1C22" />
        </linearGradient>
        <linearGradient id="metal-gm-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#20222A" />
          <stop offset="100%" stopColor="#0B0C10" />
        </linearGradient>

        {/* Anodized Crimson Aluminum (Resting Primary Core) */}
        <linearGradient id="metal-cr-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7256" />
          <stop offset="50%" stopColor="#E63216" />
          <stop offset="100%" stopColor="#A61D09" />
        </linearGradient>
        <linearGradient id="metal-cr-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D62A10" />
          <stop offset="100%" stopColor="#7D1305" />
        </linearGradient>
        <linearGradient id="metal-cr-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#941807" />
          <stop offset="100%" stopColor="#4F0B02" />
        </linearGradient>

        {/* Turned Metallic Cylinder Bodies (Lathe-Spec Reflection) */}
        <linearGradient id="mcyl-ti-body" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7D8596" />
          <stop offset="28%" stopColor="#F4F6FA" />
          <stop offset="56%" stopColor="#8E96A8" />
          <stop offset="82%" stopColor="#3D424F" />
          <stop offset="100%" stopColor="#707888" />
        </linearGradient>
        <linearGradient id="mcyl-gm-body" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22252E" />
          <stop offset="28%" stopColor="#686F80" />
          <stop offset="58%" stopColor="#282B34" />
          <stop offset="84%" stopColor="#0E1014" />
          <stop offset="100%" stopColor="#2E323D" />
        </linearGradient>
        <linearGradient id="mcyl-cr-body" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8F1707" />
          <stop offset="28%" stopColor="#FF7256" />
          <stop offset="56%" stopColor="#C9240C" />
          <stop offset="84%" stopColor="#5C0D03" />
          <stop offset="100%" stopColor="#A61D09" />
        </linearGradient>

        {/* Soft Cast Shadow & Active Crimson Aura */}
        <radialGradient id="cap-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0A0A0B" stopOpacity="0.3" />
          <stop offset="65%" stopColor="#0A0A0B" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cap-red-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E63216" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#E63216" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#E63216" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Central Dotted Vertical Telemetry Spine */}
      <line
        x1={CX}
        y1="26"
        x2={CX}
        y2="518"
        stroke="#E63216"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />

      {/* Synchronized Top-to-Bottom Red Spine Relay Pulse (y=40 -> 504, exact 2.00s/slab) */}
      {isVisible && (
        <path
          d={`M ${CX} 40 L ${CX} 504`}
          pathLength={100}
          fill="none"
          stroke="#FF4A2B"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="spine-relay-beam"
        />
      )}

      {/* Render Slabs Bottom-to-Top (04 -> 01) for True Isometric Z-Painter's Order */}
      {[...SLABS].reverse().map((slab) => {
        const isActive = slab.index === activeIndex;
        const railX1 = slab.side === "left" ? CX - RX : CX + RX;
        const railX2 = slab.side === "left" ? 16 : 344;

        return (
          <g
            key={slab.index}
            ref={(el) => {
              slabRefs.current[slab.index] = el;
            }}
            role="button"
            tabIndex={0}
            aria-pressed={isActive}
            aria-label={`${slab.index} ${slab.label}`}
            onMouseEnter={() => onHover(slab.index)}
            onClick={() => onSelect(slab.index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(slab.index);
              }
            }}
            className="cursor-pointer outline-none"
          >
            {/* Horizontal Connector Rail + Endpoint Beacon */}
            <line
              x1={railX1}
              y1={slab.cy}
              x2={railX2}
              y2={slab.cy}
              stroke={isActive ? "#E63216" : "rgba(10,10,11,0.28)"}
              strokeWidth={isActive ? "1.6" : "1"}
              className="transition-colors duration-300"
            />
            <circle
              ref={(el) => {
                beaconRefs.current[slab.index] = el;
              }}
              cx={railX2}
              cy={slab.cy}
              r="3.5"
              fill="#E63216"
            />

            {/* Soft Cast Ground Shadow */}
            <ellipse
              cx={CX}
              cy={slab.cy + RY + THICKNESS + 10}
              rx="90"
              ry="26"
              fill="url(#cap-shadow)"
            />

            {/* Active Vermilion Under-Glow Aura */}
            <ellipse
              ref={(el) => {
                auraRefs.current[slab.index] = el;
              }}
              cx={CX}
              cy={slab.cy + 16}
              rx="116"
              ry="52"
              fill="url(#cap-red-aura)"
              opacity={isActive ? 0.88 : 0}
            />

            {/* 3D Extruded Silicon Die Plate + Clipped Dense Circuits + CNC Metallic Objects */}
            <g transform={`translate(${CX}, ${slab.cy})`}>
              {/* Base Anodized Dark Obsidian/Zinc 3D Slab */}
              <polygon points={topPoints} fill="url(#cap-dark-top)" />
              <polygon points={leftWallPoints} fill="url(#cap-dark-left)" />
              <polygon points={rightWallPoints} fill="url(#cap-dark-right)" />
              <polyline
                points={`${-RX},0 0,${-RY} ${RX},0`}
                fill="none"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="1"
              />
              {/* Machined Metallic Front Corner & Chamfer Edge Highlights */}
              <polyline
                points={`${-RX},0 0,${RY} ${RX},0`}
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="0.85"
              />
              <line
                x1="0"
                y1={RY}
                x2="0"
                y2={RY + THICKNESS}
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="0.9"
              />

              {/* Smooth Cross-Fading International Vermilion 3D Layer */}
              <g
                ref={(el) => {
                  redLayerRefs.current[slab.index] = el;
                }}
                opacity={isActive ? 1 : 0}
              >
                <polygon points={topPoints} fill="url(#cap-red-top)" />
                <polygon points={leftWallPoints} fill="url(#cap-red-left)" />
                <polygon points={rightWallPoints} fill="url(#cap-red-right)" />
                <polyline
                  points={`${-RX},0 0,${-RY} ${RX},0`}
                  fill="none"
                  stroke="rgba(255,224,214,0.82)"
                  strokeWidth="1.1"
                />
                <polyline
                  points={`${-RX},0 0,${RY} ${RX},0`}
                  fill="none"
                  stroke="rgba(255,210,196,0.45)"
                  strokeWidth="0.85"
                />
                <line
                  x1="0"
                  y1={RY}
                  x2="0"
                  y2={RY + THICKNESS}
                  stroke="rgba(255,220,208,0.52)"
                  strokeWidth="0.9"
                />
              </g>

              {/* Strictly Clipped Dense Microchip Circuits + Sequential Cascade / Active Sequence */}
              <PlateCircuitEngraving
                isActive={isActive}
                isVisible={isVisible}
                cascadeIndex={SLABS.findIndex((s) => s.index === slab.index)}
              />

              {/* Solid CNC-Machined Metallic Hardware Objects */}
              <SlabObjects3D
                index={slab.index}
                isActive={isActive}
                coreRef={(el) => {
                  coreObjRefs.current[slab.index] = el;
                }}
                subRef={(el) => {
                  subObjRefs.current[slab.index] = el;
                }}
              />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

interface MobileCapabilitySlab3DProps {
  index: "01" | "02" | "03" | "04";
  label: string;
  isActive: boolean;
  isVisible: boolean;
  cascadeIndex: number;
  onSelect: () => void;
}

/**
 * Self-contained single 3D metallic microchip plate for the mobile (< lg) vertical left-spine layout.
 * Uses scoped SVG IDs so it renders crisply on iOS Safari / Android even while desktop SVG is hidden.
 */
export function MobileCapabilitySlab3D({
  index,
  label,
  isActive,
  isVisible,
  cascadeIndex,
  onSelect,
}: MobileCapabilitySlab3DProps) {
  const uid = React.useId().replace(/:/g, "");
  const topPoints = `0,${-RY} ${RX},0 0,${RY} ${-RX},0`;
  const leftWallPoints = `${-RX},0 0,${RY} 0,${RY + THICKNESS} ${-RX},${THICKNESS}`;
  const rightWallPoints = `${RX},0 0,${RY} 0,${RY + THICKNESS} ${RX},${THICKNESS}`;

  const cutStroke = isActive ? "rgba(74, 8, 2, 0.72)" : "rgba(0, 0, 0, 0.82)";
  const cascadeDelay = `${(0.97 + cascadeIndex * 2.0).toFixed(2)}s`;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      aria-label={`${index} ${label}`}
      className="relative z-10 w-full block bg-transparent p-0 border-0 outline-none cursor-pointer focus-visible:outline-1 focus-visible:outline-[#E63216]"
    >
      <svg
        viewBox="-96 -54 192 128"
        className={`w-full h-auto overflow-visible select-none transition-transform duration-300 ${
          isActive ? "scale-[1.06]" : "scale-100"
        }`}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`${uid}-clip`}>
            <polygon points="0,-40 80,0 0,40 -80,0" />
          </clipPath>
          <linearGradient id={`${uid}-dark-top`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B3F4B" />
            <stop offset="48%" stopColor="#1E2027" />
            <stop offset="100%" stopColor="#0D0E12" />
          </linearGradient>
          <linearGradient id={`${uid}-dark-left`} x1="0%" y1="0%" x2="100%" y2="35%">
            <stop offset="0%" stopColor="#262A34" />
            <stop offset="32%" stopColor="#585E6E" />
            <stop offset="58%" stopColor="#2A2E38" />
            <stop offset="100%" stopColor="#12141A" />
          </linearGradient>
          <linearGradient id={`${uid}-dark-right`} x1="0%" y1="35%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0C0D12" />
            <stop offset="42%" stopColor="#242832" />
            <stop offset="72%" stopColor="#3B404E" />
            <stop offset="100%" stopColor="#111318" />
          </linearGradient>
          <linearGradient id={`${uid}-red-top`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6446" />
            <stop offset="52%" stopColor="#E63216" />
            <stop offset="100%" stopColor="#B81E09" />
          </linearGradient>
          <linearGradient id={`${uid}-red-left`} x1="0%" y1="0%" x2="100%" y2="35%">
            <stop offset="0%" stopColor="#B81E09" />
            <stop offset="32%" stopColor="#FF6C4D" />
            <stop offset="60%" stopColor="#D62A10" />
            <stop offset="100%" stopColor="#851405" />
          </linearGradient>
          <linearGradient id={`${uid}-red-right`} x1="0%" y1="35%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5C0D03" />
            <stop offset="44%" stopColor="#A61D09" />
            <stop offset="72%" stopColor="#DF3318" />
            <stop offset="100%" stopColor="#7A1305" />
          </linearGradient>
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0A0A0B" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#0A0A0B" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E63216" stopOpacity="0.36" />
            <stop offset="60%" stopColor="#E63216" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E63216" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground Cast Shadow */}
        <ellipse cx="0" cy={RY + THICKNESS + 8} rx="86" ry="22" fill={`url(#${uid}-shadow)`} />

        {/* Active Vermilion Under-Glow */}
        {isActive && <ellipse cx="0" cy="14" rx="100" ry="44" fill={`url(#${uid}-aura)`} />}

        {/* 3D Extruded Plate Body */}
        <polygon
          points={topPoints}
          fill={isActive ? `url(#${uid}-red-top)` : `url(#${uid}-dark-top)`}
        />
        <polygon
          points={leftWallPoints}
          fill={isActive ? `url(#${uid}-red-left)` : `url(#${uid}-dark-left)`}
        />
        <polygon
          points={rightWallPoints}
          fill={isActive ? `url(#${uid}-red-right)` : `url(#${uid}-dark-right)`}
        />

        {/* Machined Specular Chamfer Edges */}
        <polyline
          points={`${-RX},0 0,${-RY} ${RX},0`}
          fill="none"
          stroke={isActive ? "rgba(255,224,214,0.82)" : "rgba(255,255,255,0.34)"}
          strokeWidth="1.2"
        />
        <line
          x1="0"
          y1={RY}
          x2="0"
          y2={RY + THICKNESS}
          stroke={isActive ? "rgba(255,220,208,0.52)" : "rgba(255,255,255,0.32)"}
          strokeWidth="1"
        />

        {/* Clipped 45°-Mitered PCB Circuits: Red on Black Tiles, Pure White on Red Active Tile */}
        <g clipPath={`url(#${uid}-clip)`}>
          <g transform="scale(1, 0.5) rotate(45)">
            {/* Base Recessed Shadow Channel */}
            <g
              fill="none"
              stroke={cutStroke}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(-0.45,-0.45)"
            >
              <path d={SOCKET_PATH} strokeWidth="2" />
              <path d={COMBINED_PCB_D} />
            </g>

            {/* Persistent Illuminated Inner Circuits: Pure White on Red Tile, Crisp Vermilion Red on Black Tiles */}
            <g
              fill="none"
              stroke={isActive ? "#FFFFFF" : "#E63216"}
              strokeOpacity={isActive ? "0.92" : "0.78"}
              strokeWidth={isActive ? "1.35" : "1.25"}
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(0.35,0.35)"
            >
              <path d={SOCKET_PATH} strokeWidth={isActive ? "2" : "1.8"} />
              <path d={COMBINED_PCB_D} />
            </g>

            {/* Sequential Bright Pulse Boost on Black Tiles */}
            {!isActive && isVisible && (
              <g
                fill="none"
                stroke="#FF5C3D"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="plate-cascade-red"
                style={{ animationDelay: cascadeDelay }}
              >
                <path d={SOCKET_PATH} strokeWidth="2.2" />
                <path d={COMBINED_PCB_D} strokeOpacity="0.9" />
              </g>
            )}

            {/* Luminous White Circulating Signal on Active Red Tile */}
            {isActive && isVisible && (
              <path
                d={SOCKET_PATH}
                pathLength={100}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="circuit-light-loop"
              />
            )}
          </g>
        </g>

        {/* Crisp Center Core Diamond Accent */}
        <polygon
          points="0,-9 18,0 0,9 -18,0"
          fill={isActive ? "#FFFFFF" : "#E63216"}
          stroke={isActive ? "rgba(255,255,255,0.9)" : "rgba(255,140,112,0.5)"}
          strokeWidth="0.9"
        />
      </svg>
    </button>
  );
}
