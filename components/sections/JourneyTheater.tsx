"use client";

import * as React from "react";

export interface JourneyNodeMeta {
  index: number;
  year: string;
  period: string;
  title: string;
  x: number;
  y: number;
}

interface CubicSegment {
  p0: [number, number];
  c1: [number, number];
  c2: [number, number];
  p3: [number, number];
}

// Desktop horizontal sinusoidal walkway (viewBox 1000 x 190)
export const JOURNEY_NODES: readonly JourneyNodeMeta[] = [
  { index: 0, year: "2017", period: "2017 – 2019", title: "Foundations", x: 115, y: 136 },
  { index: 1, year: "2019", period: "2019 – 2021", title: "Pre-Medical", x: 308, y: 98 },
  { index: 2, year: "2022", period: "2022 – 2024", title: "Computer Science", x: 500, y: 130 },
  { index: 3, year: "2024", period: "2024 – 2025", title: "Full-Stack & AI", x: 692, y: 108 },
  { index: 4, year: "2026", period: "2026", title: "Agentic Work", x: 885, y: 116 },
] as const;

const DESKTOP_SEGMENTS: readonly CubicSegment[] = [
  { p0: [0, 122], c1: [42, 122], c2: [72, 136], p3: [115, 136] },
  { p0: [115, 136], c1: [182, 136], c2: [242, 98], p3: [308, 98] },
  { p0: [308, 98], c1: [374, 98], c2: [434, 130], p3: [500, 130] },
  { p0: [500, 130], c1: [566, 130], c2: [626, 108], p3: [692, 108] },
  { p0: [692, 108], c1: [758, 108], c2: [818, 116], p3: [885, 116] },
  { p0: [885, 116], c1: [926, 116], c2: [962, 116], p3: [1000, 116] },
];

// Mobile upward-sweeping curved walkway: bottom-left (2017) -> upper-right (2026) (viewBox 420 x 260)
const MOBILE_NODES: readonly JourneyNodeMeta[] = [
  { index: 0, year: "2017", period: "2017 – 2019", title: "Foundations", x: 46, y: 214 },
  { index: 1, year: "2019", period: "2019 – 2021", title: "Pre-Medical", x: 132, y: 196 },
  { index: 2, year: "2022", period: "2022 – 2024", title: "Computer Science", x: 218, y: 158 },
  { index: 3, year: "2024", period: "2024 – 2025", title: "Full-Stack & AI", x: 302, y: 110 },
  { index: 4, year: "2026", period: "2026", title: "Agentic Work", x: 378, y: 74 },
] as const;

const MOBILE_SEGMENTS: readonly CubicSegment[] = [
  { p0: [0, 218], c1: [16, 218], c2: [30, 216], p3: [46, 214] },
  { p0: [46, 214], c1: [78, 210], c2: [102, 206], p3: [132, 196] },
  { p0: [132, 196], c1: [164, 185], c2: [188, 174], p3: [218, 158] },
  { p0: [218, 158], c1: [248, 142], c2: [274, 126], p3: [302, 110] },
  { p0: [302, 110], c1: [330, 94], c2: [354, 82], p3: [378, 74] },
  { p0: [378, 74], c1: [394, 68], c2: [408, 65], p3: [420, 63] },
];

function buildWalkwayD(segments: readonly CubicSegment[]): string {
  return (
    `M ${segments[0].p0[0]} ${segments[0].p0[1]} ` +
    segments
      .map(
        (s) =>
          `C ${s.c1[0]} ${s.c1[1]}, ${s.c2[0]} ${s.c2[1]}, ${s.p3[0]} ${s.p3[1]}`
      )
      .join(" ")
  );
}

function evalCubic(seg: CubicSegment, u: number): { x: number; y: number } {
  const inv = 1 - u;
  const inv2 = inv * inv;
  const u2 = u * u;
  return {
    x:
      inv2 * inv * seg.p0[0] +
      3 * inv2 * u * seg.c1[0] +
      3 * inv * u2 * seg.c2[0] +
      u2 * u * seg.p3[0],
    y:
      inv2 * inv * seg.p0[1] +
      3 * inv2 * u * seg.c1[1] +
      3 * inv * u2 * seg.c2[1] +
      u2 * u * seg.p3[1],
  };
}

function computeSegmentArcLengths(segments: readonly CubicSegment[]): number[] {
  const lengths: number[] = [];
  const steps = 32;
  for (const seg of segments) {
    let len = 0;
    let prev = seg.p0;
    for (let i = 1; i <= steps; i++) {
      const pt = evalCubic(seg, i / steps);
      len += Math.hypot(pt.x - prev[0], pt.y - prev[1]);
      prev = [pt.x, pt.y];
    }
    lengths.push(len);
  }
  return lengths;
}

const DESKTOP_WALKWAY_D = buildWalkwayD(DESKTOP_SEGMENTS);
const DESKTOP_SEG_LENGTHS = computeSegmentArcLengths(DESKTOP_SEGMENTS);
const DESKTOP_TOTAL_LEN = DESKTOP_SEG_LENGTHS.reduce((a, b) => a + b, 0);

const MOBILE_WALKWAY_D = buildWalkwayD(MOBILE_SEGMENTS);
const MOBILE_SEG_LENGTHS = computeSegmentArcLengths(MOBILE_SEGMENTS);
const MOBILE_TOTAL_LEN = MOBILE_SEG_LENGTHS.reduce((a, b) => a + b, 0);

function easeInOutSine(x: number): number {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

/**
 * Five bespoke minimalist architectural milestone monuments seated on each station pad.
 */
function MilestoneMonument({
  index,
  isActive,
  isPast,
  isVisible,
  uid,
  scale = 1,
}: {
  index: number;
  isActive: boolean;
  isPast: boolean;
  isVisible: boolean;
  uid: string;
  scale?: number;
}) {
  const accent = isActive ? "#E63216" : isPast ? "#B82914" : "rgba(255,255,255,0.28)";
  const rim = isActive ? "#FFFFFF" : isPast ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.22)";
  const bodyFill = isActive ? `url(#${uid}-mon-active)` : `url(#${uid}-mon-dark)`;
  const sideFill = isActive ? "#7A1506" : "#0D0F14";

  const transformAttr = scale === 1 ? "translate(0, -10)" : `translate(0, -8) scale(${scale})`;

  if (index === 0) {
    return (
      <g transform={transformAttr}>
        {isActive && (
          <g className={isVisible ? "artifact-orbit-slow" : undefined} transform="translate(0, -24)">
            <circle
              cx="0"
              cy="0"
              r="21"
              fill="none"
              stroke="#E63216"
              strokeWidth="0.85"
              strokeDasharray="2.5 4.5"
              strokeOpacity="0.72"
            />
          </g>
        )}
        <polygon points="-16,0 16,0 13,-4 -13,-4" fill="#1D202A" stroke={rim} strokeOpacity="0.3" strokeWidth="0.6" />
        <polygon points="0,-40 -12,-14 0,-4" fill={bodyFill} stroke={rim} strokeWidth="0.75" />
        <polygon points="0,-40 12,-14 0,-4" fill={sideFill} stroke={accent} strokeWidth="0.75" />
        <line x1="0" y1="-40" x2="0" y2="-4" stroke={rim} strokeOpacity="0.7" strokeWidth="0.75" />
        <circle cx="0" cy="-22" r="2.2" fill={isActive ? "#FFFFFF" : accent} />
      </g>
    );
  }

  if (index === 1) {
    return (
      <g transform={transformAttr}>
        <ellipse cx="0" cy="-2" rx="14" ry="3.5" fill="#1A1D26" stroke={accent} strokeWidth="0.75" />
        <line x1="-6" y1="-10" x2="6" y2="-10" stroke={accent} strokeWidth="1.2" />
        <line x1="-8" y1="-18" x2="8" y2="-18" stroke={rim} strokeOpacity="0.65" strokeWidth="1" />
        <line x1="-6" y1="-26" x2="6" y2="-26" stroke={accent} strokeWidth="1.2" />
        <line x1="-7" y1="-34" x2="7" y2="-34" stroke={rim} strokeOpacity="0.65" strokeWidth="1" />
        <path
          d="M -8 -4 C -10 -14, 10 -18, 8 -28 C 6 -34, -6 -38, -7 -42"
          fill="none"
          stroke={isActive ? "#FFFFFF" : "#8E96A8"}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 8 -4 C 10 -14, -10 -18, -8 -28 C -6 -34, 6 -38, 7 -42"
          fill="none"
          stroke={isActive ? "#FF5C3D" : "#4A5060"}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="-7" cy="-42" r="2" fill={isActive ? "#FFFFFF" : accent} />
        <circle cx="7" cy="-42" r="2" fill={accent} />
      </g>
    );
  }

  if (index === 2) {
    return (
      <g transform={transformAttr}>
        <polygon points="0,-12 16,-6 0,0 -16,-6" fill="#232732" stroke={rim} strokeOpacity="0.4" strokeWidth="0.7" />
        <polygon points="-16,-6 0,0 0,4 -16,-2" fill="#13151C" />
        <polygon points="16,-6 0,0 0,4 16,-2" fill="#0A0B0F" />
        <polygon points="0,-24 16,-18 0,-12 -16,-18" fill="#2E3342" stroke={rim} strokeOpacity="0.55" strokeWidth="0.7" />
        <polygon points="-16,-18 0,-12 0,-8 -16,-14" fill="#191C24" />
        <polygon points="16,-18 0,-12 0,-8 16,-14" fill="#0D0F14" />
        <polygon points="0,-36 16,-30 0,-24 -16,-30" fill={bodyFill} stroke={rim} strokeWidth="0.85" />
        <polygon points="-16,-30 0,-24 0,-20 -16,-26" fill={isActive ? "#C4250D" : "#1F232D"} />
        <polygon points="16,-30 0,-24 0,-20 16,-26" fill={sideFill} />
        {isActive && (
          <g stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1" fill="none">
            <path d="M -21 -34 L -24 -34 L -24 -22 L -21 -22" />
            <path d="M 21 -34 L 24 -34 L 24 -22 L 21 -22" />
          </g>
        )}
      </g>
    );
  }

  if (index === 3) {
    return (
      <g transform={transformAttr}>
        <rect x="-15" y="-32" width="10" height="30" rx="1" fill={`url(#${uid}-mon-dark)`} stroke={rim} strokeOpacity="0.45" strokeWidth="0.75" />
        <line x1="-13" y1="-25" x2="-7" y2="-25" stroke={accent} strokeWidth="1.2" />
        <line x1="-13" y1="-19" x2="-7" y2="-19" stroke={rim} strokeOpacity="0.4" strokeWidth="1" />
        <line x1="-13" y1="-13" x2="-7" y2="-13" stroke={rim} strokeOpacity="0.4" strokeWidth="1" />
        <rect x="5" y="-38" width="10" height="36" rx="1" fill={bodyFill} stroke={rim} strokeOpacity="0.75" strokeWidth="0.8" />
        <line x1="7" y1="-31" x2="13" y2="-31" stroke="#FFFFFF" strokeOpacity={isActive ? "0.9" : "0.45"} strokeWidth="1.2" />
        <line x1="7" y1="-25" x2="13" y2="-25" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="7" y1="-19" x2="13" y2="-19" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="-5" y1="-22" x2="5" y2="-22" stroke={isActive ? "#FFFFFF" : accent} strokeWidth="1.5" />
        <circle cx="0" cy="-22" r="2.2" fill={accent} />
      </g>
    );
  }

  return (
    <g transform={transformAttr}>
      <rect x="-11" y="-22" width="22" height="20" rx="0" fill={`url(#${uid}-mon-dark)`} stroke={rim} strokeOpacity="0.55" strokeWidth="0.8" />
      <line x1="-11" y1="-12" x2="11" y2="-12" stroke={accent} strokeWidth="1" />
      <polygon
        points="0,-46 13,-27 -13,-27"
        fill={isActive ? "rgba(230,50,22,0.22)" : "rgba(255,255,255,0.04)"}
        stroke={isActive ? "#FF5C3D" : rim}
        strokeWidth="1.15"
      />
      <circle cx="0" cy="-46" r="2.3" fill={isActive ? "#FFFFFF" : accent} />
      <circle cx="13" cy="-27" r="2" fill={accent} />
      <circle cx="-13" cy="-27" r="2" fill={accent} />
      <circle cx="0" cy="-34" r="3" fill={isActive ? "#E63216" : "#585F70"} stroke="#FFFFFF" strokeWidth="0.7" />
    </g>
  );
}

interface JourneyTheaterProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  isVisible: boolean;
  variant?: "desktop" | "mobile";
}

export function JourneyTheater({
  activeIndex,
  onSelect,
  isVisible,
  variant = "desktop",
}: JourneyTheaterProps) {
  const uid = React.useId().replace(/:/g, "");
  const isMobile = variant === "mobile";

  const nodes = isMobile ? MOBILE_NODES : JOURNEY_NODES;
  const segments = isMobile ? MOBILE_SEGMENTS : DESKTOP_SEGMENTS;
  const walkwayD = isMobile ? MOBILE_WALKWAY_D : DESKTOP_WALKWAY_D;
  const segLengths = isMobile ? MOBILE_SEG_LENGTHS : DESKTOP_SEG_LENGTHS;
  const totalLen = isMobile ? MOBILE_TOTAL_LEN : DESKTOP_TOTAL_LEN;
  const standOffset = isMobile ? 0.24 : 0.145;
  const strideCyclePx = isMobile ? 26 : 34;
  const walkSpeedPxPerSec = isMobile ? 76 : 108;
  const botScale = isMobile ? 0.82 : 1;
  const monumentScale = isMobile ? 0.78 : 1;

  const sampleWalkway = React.useCallback(
    (t: number): { x: number; y: number } => {
      if (t < 0) {
        const u = Math.max(0, Math.min(1, 1 + t));
        return evalCubic(segments[0], u);
      }
      if (t >= 4) {
        const u = Math.max(0, Math.min(1, t - 4));
        return evalCubic(segments[5], u);
      }
      const segIndex = Math.floor(t) + 1;
      const localU = t - Math.floor(t);
      return evalCubic(segments[segIndex], localU);
    },
    [segments]
  );

  const getArcDistancePx = React.useCallback(
    (t: number): number => {
      if (t < 0) {
        return segLengths[0] * Math.max(0, Math.min(1, 1 + t));
      }
      if (t >= 4) {
        const base =
          segLengths[0] + segLengths[1] + segLengths[2] + segLengths[3] + segLengths[4];
        return base + segLengths[5] * Math.max(0, Math.min(1, t - 4));
      }
      let acc = segLengths[0];
      const whole = Math.floor(t);
      for (let i = 0; i < whole; i++) {
        acc += segLengths[i + 1];
      }
      acc += segLengths[whole + 1] * (t - whole);
      return acc;
    },
    [segLengths]
  );

  const getNormalizedProgress = React.useCallback(
    (t: number): number => {
      return Math.max(0, Math.min(1, getArcDistancePx(t) / totalLen));
    },
    [getArcDistancePx, totalLen]
  );

  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const botCarrierRef = React.useRef<SVGGElement | null>(null);
  const botFacingRef = React.useRef<SVGGElement | null>(null);
  const botTorsoRef = React.useRef<SVGGElement | null>(null);
  const botHeadRef = React.useRef<SVGGElement | null>(null);
  const leftThighRef = React.useRef<SVGGElement | null>(null);
  const leftShinRef = React.useRef<SVGGElement | null>(null);
  const rightThighRef = React.useRef<SVGGElement | null>(null);
  const rightShinRef = React.useRef<SVGGElement | null>(null);
  const leftArmRef = React.useRef<SVGGElement | null>(null);
  const rightArmRef = React.useRef<SVGGElement | null>(null);
  const botShadowRef = React.useRef<SVGEllipseElement | null>(null);
  const stepPulseRef = React.useRef<SVGEllipseElement | null>(null);
  const teleRingRef = React.useRef<SVGEllipseElement | null>(null);
  const teleBeamRef = React.useRef<SVGRectElement | null>(null);
  const botEyeRef = React.useRef<SVGGElement | null>(null);
  const scanBeamRef = React.useRef<SVGGElement | null>(null);
  const activeWalkwayRef = React.useRef<SVGPathElement | null>(null);
  const activeWalkwayGlowRef = React.useRef<SVGPathElement | null>(null);

  const [isWalking, setIsWalking] = React.useState<boolean>(false);

  const currentTRef = React.useRef<number>(activeIndex - standOffset);
  const facingDirRef = React.useRef<1 | -1>(1);
  const prevStationRef = React.useRef<number>(activeIndex);
  const mountedRef = React.useRef<boolean>(false);
  const rafRef = React.useRef<number | null>(null);

  const applyBotPose = React.useCallback(
    (
      tPos: number,
      facingScaleX: number,
      leftThighDeg: number,
      leftKneeDeg: number,
      rightThighDeg: number,
      rightKneeDeg: number,
      leftArmDeg: number,
      rightArmDeg: number,
      torsoY: number,
      torsoLeanDeg: number,
      headTiltDeg: number,
      shadowScale: number,
      stepPulseOpacity: number,
      scanOpacity: number,
      railNormT: number
    ) => {
      const pt = sampleWalkway(tPos);
      if (botCarrierRef.current) {
        botCarrierRef.current.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(2)}, ${(pt.y + 1).toFixed(2)}) scale(${botScale})`
        );
      }
      if (botFacingRef.current) {
        botFacingRef.current.setAttribute("transform", `scale(${facingScaleX.toFixed(3)}, 1)`);
      }
      if (leftThighRef.current) {
        leftThighRef.current.setAttribute("transform", `rotate(${leftThighDeg.toFixed(2)})`);
      }
      if (leftShinRef.current) {
        leftShinRef.current.setAttribute("transform", `rotate(${leftKneeDeg.toFixed(2)})`);
      }
      if (rightThighRef.current) {
        rightThighRef.current.setAttribute("transform", `rotate(${rightThighDeg.toFixed(2)})`);
      }
      if (rightShinRef.current) {
        rightShinRef.current.setAttribute("transform", `rotate(${rightKneeDeg.toFixed(2)})`);
      }
      if (leftArmRef.current) {
        leftArmRef.current.setAttribute("transform", `rotate(${leftArmDeg.toFixed(2)})`);
      }
      if (rightArmRef.current) {
        rightArmRef.current.setAttribute("transform", `rotate(${rightArmDeg.toFixed(2)})`);
      }
      if (botTorsoRef.current) {
        botTorsoRef.current.setAttribute(
          "transform",
          `translate(0, ${torsoY.toFixed(2)}) rotate(${torsoLeanDeg.toFixed(2)}, 0, -16)`
        );
      }
      if (botHeadRef.current) {
        botHeadRef.current.setAttribute(
          "transform",
          `rotate(${headTiltDeg.toFixed(2)}, 0, -29)`
        );
      }
      if (botShadowRef.current) {
        botShadowRef.current.setAttribute(
          "transform",
          `scale(${shadowScale.toFixed(3)}, 1)`
        );
      }
      if (stepPulseRef.current) {
        stepPulseRef.current.setAttribute("opacity", stepPulseOpacity.toFixed(3));
      }
      if (scanBeamRef.current) {
        scanBeamRef.current.setAttribute("opacity", scanOpacity.toFixed(3));
      }

      const norm = getNormalizedProgress(railNormT);
      const dashOffset = ((1 - norm) * 100).toFixed(3);
      if (activeWalkwayRef.current) {
        activeWalkwayRef.current.style.strokeDashoffset = dashOffset;
      }
      if (activeWalkwayGlowRef.current) {
        activeWalkwayGlowRef.current.style.strokeDashoffset = dashOffset;
      }
    },
    [sampleWalkway, getNormalizedProgress, botScale]
  );

  // Main deterministic requestAnimationFrame bipedal walking + end-of-cycle quantum teleport loop
  React.useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      const initT = activeIndex - standOffset;
      currentTRef.current = initT;
      facingDirRef.current = 1;
      prevStationRef.current = activeIndex;
      applyBotPose(initT, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0.85, activeIndex);
      return;
    }

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const fromStation = prevStationRef.current;
    prevStationRef.current = activeIndex;

    const resetTeleportVisuals = () => {
      if (botFacingRef.current) botFacingRef.current.setAttribute("opacity", "1");
      if (botShadowRef.current) botShadowRef.current.setAttribute("opacity", "1");
      if (teleRingRef.current) teleRingRef.current.setAttribute("opacity", "0");
      if (teleBeamRef.current) teleBeamRef.current.setAttribute("opacity", "0");
    };

    // END-OF-CYCLE WRAP (2026 -> 2017): Quantum phase-out vanish & pulse materialize at 2017
    if (fromStation === nodes.length - 1 && activeIndex === 0) {
      const departT = currentTRef.current;
      const departDir = facingDirRef.current;
      const arriveT = -standOffset;
      const departMs = 280;
      const pauseMs = 90;
      const arriveMs = 380;
      const totalMs = departMs + pauseMs + arriveMs;
      const startTime = performance.now();

      setIsWalking(true);

      const tickTeleport = (now: number) => {
        const elapsed = now - startTime;

        if (elapsed < departMs) {
          const p = Math.min(1, elapsed / departMs);
          const e = easeInOutSine(p);
          const sx = Math.max(0.08, 1 - e * 0.92) * departDir;
          applyBotPose(departT, sx, 0, 0, 0, 0, 0, 0, 0, 0, 0, Math.max(0.1, 1 - e), 0, 0, 4);

          if (botFacingRef.current) botFacingRef.current.setAttribute("opacity", (1 - e).toFixed(3));
          if (botShadowRef.current) botShadowRef.current.setAttribute("opacity", (1 - e).toFixed(3));
          if (teleRingRef.current) {
            teleRingRef.current.setAttribute("rx", (8 + e * 28).toFixed(2));
            teleRingRef.current.setAttribute("ry", (3 + e * 8).toFixed(2));
            teleRingRef.current.setAttribute("opacity", ((1 - p) * 0.95).toFixed(3));
          }
          if (teleBeamRef.current) {
            teleBeamRef.current.setAttribute("opacity", (Math.sin(p * Math.PI) * 0.9).toFixed(3));
          }
          rafRef.current = requestAnimationFrame(tickTeleport);
          return;
        }

        if (elapsed < departMs + pauseMs) {
          currentTRef.current = arriveT;
          facingDirRef.current = 1;
          applyBotPose(arriveT, 0.08, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.1, 0, 0, 0);
          if (botFacingRef.current) botFacingRef.current.setAttribute("opacity", "0");
          if (botShadowRef.current) botShadowRef.current.setAttribute("opacity", "0");
          if (teleRingRef.current) teleRingRef.current.setAttribute("opacity", "0");
          if (teleBeamRef.current) teleBeamRef.current.setAttribute("opacity", "0");
          rafRef.current = requestAnimationFrame(tickTeleport);
          return;
        }

        if (elapsed < totalMs) {
          const p = Math.min(1, (elapsed - departMs - pauseMs) / arriveMs);
          const e = easeInOutSine(p);
          const sx = 0.08 + e * 0.92;
          const nod = p > 0.6 ? Math.sin(((p - 0.6) / 0.4) * Math.PI) * 4 : 0;
          const scanOp = Math.max(0, (p - 0.55) / 0.45) * 0.85;

          currentTRef.current = arriveT;
          facingDirRef.current = 1;
          applyBotPose(arriveT, sx, 0, 0, 0, 0, 0, 0, 0, 0, nod, 0.15 + e * 0.85, 0, scanOp, 0);

          if (botFacingRef.current) botFacingRef.current.setAttribute("opacity", Math.min(1, e * 1.15).toFixed(3));
          if (botShadowRef.current) botShadowRef.current.setAttribute("opacity", Math.min(1, e * 1.15).toFixed(3));
          if (teleRingRef.current) {
            teleRingRef.current.setAttribute("rx", (6 + e * 34).toFixed(2));
            teleRingRef.current.setAttribute("ry", (2.5 + e * 9.5).toFixed(2));
            teleRingRef.current.setAttribute("opacity", ((1 - p) * 1.0).toFixed(3));
          }
          if (teleBeamRef.current) {
            teleBeamRef.current.setAttribute("opacity", ((1 - e) * 0.95).toFixed(3));
          }
          rafRef.current = requestAnimationFrame(tickTeleport);
          return;
        }

        currentTRef.current = arriveT;
        facingDirRef.current = 1;
        resetTeleportVisuals();
        applyBotPose(arriveT, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0.85, 0);
        setIsWalking(false);
        rafRef.current = null;
      };

      rafRef.current = requestAnimationFrame(tickTeleport);
      return () => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        resetTeleportVisuals();
      };
    }

    resetTeleportVisuals();

    const startT = currentTRef.current;
    const startFacing = facingDirRef.current;
    const dir: 1 | -1 = activeIndex > startT ? 1 : -1;
    const endT = dir === 1 ? activeIndex - standOffset : activeIndex + standOffset;

    const startArcPx = getArcDistancePx(startT);
    const endArcPx = getArcDistancePx(endT);
    const totalPx = Math.abs(endArcPx - startArcPx);

    if (totalPx < 2) {
      currentTRef.current = endT;
      facingDirRef.current = dir;
      applyBotPose(endT, dir, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0.85, activeIndex);
      return;
    }

    setIsWalking(true);

    const needsTurn = startFacing !== dir;
    const turnMs = needsTurn ? 200 : 0;
    const walkMs = Math.max(1050, Math.min(2400, (totalPx / walkSpeedPxPerSec) * 1000));
    const settleMs = 300;
    const totalMs = turnMs + walkMs + settleMs;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;

      if (elapsed < turnMs) {
        const tp = Math.min(1, elapsed / turnMs);
        const eased = easeInOutSine(tp);
        const scaleX = startFacing + (dir - startFacing) * eased;
        const safeScale = Math.abs(scaleX) < 0.08 ? (scaleX >= 0 ? 0.08 : -0.08) : scaleX;
        applyBotPose(startT, safeScale, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, startT);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      facingDirRef.current = dir;

      if (elapsed < turnMs + walkMs) {
        const wp = Math.min(1, (elapsed - turnMs) / walkMs);
        const easedP = easeInOutSine(wp);
        const curT = startT + (endT - startT) * easedP;
        currentTRef.current = curT;

        const curArcPx = getArcDistancePx(curT);
        const traveledPx = Math.abs(curArcPx - startArcPx);
        const phase = (traveledPx / strideCyclePx) * Math.PI * 2;

        const rampIn = Math.min(1, wp / 0.14);
        const rampOut = Math.min(1, (1 - wp) / 0.16);
        const env = rampIn * rampOut;

        const leftThighDeg = -Math.sin(phase) * 28 * env;
        const rightThighDeg = -Math.sin(phase + Math.PI) * 28 * env;
        const leftKneeDeg = Math.max(0, Math.cos(phase)) * 38 * env;
        const rightKneeDeg = Math.max(0, Math.cos(phase + Math.PI)) * 38 * env;

        const leftArmDeg = -Math.sin(phase + Math.PI) * 24 * env;
        const rightArmDeg = -Math.sin(phase) * 24 * env;

        const torsoY = -Math.abs(Math.sin(phase)) * 2.1 * env;
        const torsoLeanDeg = 5.5 * env;
        const headTiltDeg = -3.2 * env;
        const shadowScale = 1 - Math.abs(Math.sin(phase)) * 0.16 * env;
        const stepContact = Math.pow(Math.abs(Math.sin(phase)), 6) * 0.55 * env;

        applyBotPose(
          curT,
          dir,
          leftThighDeg,
          leftKneeDeg,
          rightThighDeg,
          rightKneeDeg,
          leftArmDeg,
          rightArmDeg,
          torsoY,
          torsoLeanDeg,
          headTiltDeg,
          shadowScale,
          stepContact,
          0,
          curT
        );

        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (elapsed < totalMs) {
        const sp = Math.min(1, (elapsed - turnMs - walkMs) / settleMs);
        currentTRef.current = endT;
        const nod = Math.sin(sp * Math.PI) * 4.5;
        const scanOp = easeInOutSine(sp) * 0.85;
        const railT = endT + (activeIndex - endT) * easeInOutSine(sp);

        applyBotPose(endT, dir, 0, 0, 0, 0, 0, 0, 0, 0, nod, 1, 0, scanOp, railT);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      currentTRef.current = endT;
      applyBotPose(endT, dir, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0.85, activeIndex);
      setIsWalking(false);
      rafRef.current = null;
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [activeIndex, applyBotPose, getArcDistancePx, nodes.length, standOffset, strideCyclePx, walkSpeedPxPerSec]);

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (isMobile || e.pointerType !== "mouse" || !svgRef.current || !botEyeRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const svgX = ((e.clientX - rect.left) / rect.width) * 1000;
      const svgY = ((e.clientY - rect.top) / rect.height) * 190;
      const botPt = sampleWalkway(currentTRef.current);
      const localDx = (svgX - botPt.x) * facingDirRef.current;
      const dx = Math.max(-2.4, Math.min(2.4, localDx * 0.012));
      const dy = Math.max(-1.0, Math.min(1.0, (svgY - (botPt.y - 34)) * 0.012));
      botEyeRef.current.setAttribute(
        "transform",
        `translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`
      );
    },
    [isMobile, sampleWalkway]
  );

  const handlePointerLeave = React.useCallback(() => {
    if (botEyeRef.current) {
      botEyeRef.current.setAttribute("transform", "translate(0, 0)");
    }
  }, []);

  return (
    <div className="relative w-full select-none">
      <svg
        ref={svgRef}
        viewBox={isMobile ? "0 0 420 262" : "0 0 1000 190"}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={
          isMobile
            ? "w-full h-auto overflow-visible"
            : "w-full h-auto max-h-[210px] lg:max-h-[225px] overflow-visible"
        }
        role="tablist"
        aria-label="Interactive chronology walkway from 2017 to 2026"
      >
        <defs>
          <linearGradient id={`${uid}-mon-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A5060" />
            <stop offset="50%" stopColor="#232732" />
            <stop offset="100%" stopColor="#0E1015" />
          </linearGradient>
          <linearGradient id={`${uid}-mon-active`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7556" />
            <stop offset="50%" stopColor="#E63216" />
            <stop offset="100%" stopColor="#9E1B07" />
          </linearGradient>

          <radialGradient id={`${uid}-station-halo`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E63216" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#E63216" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E63216" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`${uid}-bot-dome`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E4E9F4" />
            <stop offset="50%" stopColor="#727A8F" />
            <stop offset="100%" stopColor="#242834" />
          </linearGradient>
          <linearGradient id={`${uid}-bot-torso`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#383F4F" />
            <stop offset="100%" stopColor="#0C0D12" />
          </linearGradient>

          <linearGradient id={`${uid}-inspect-cone`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E63216" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#E63216" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`${uid}-tele-beam`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E63216" stopOpacity="0" />
            <stop offset="45%" stopColor="#FF5C3D" stopOpacity="0.72" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E63216" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* === LAYER 1: EXTRUDED 3D ARCHITECTURAL WALKWAY PATH === */}
        <path
          d={walkwayD}
          transform="translate(0, 6)"
          fill="none"
          stroke="#050608"
          strokeWidth={isMobile ? "14" : "17"}
          strokeLinecap="butt"
        />
        <path
          d={walkwayD}
          transform="translate(0, 3)"
          fill="none"
          stroke="#11131A"
          strokeWidth={isMobile ? "13" : "16"}
          strokeLinecap="butt"
        />
        <path
          d={walkwayD}
          fill="none"
          stroke="#1D212B"
          strokeWidth={isMobile ? "11.5" : "14"}
          strokeLinecap="butt"
        />
        <path
          d={walkwayD}
          transform={isMobile ? "translate(0, -5.5)" : "translate(0, -6.5)"}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="0.9"
        />
        <path
          d={walkwayD}
          transform={isMobile ? "translate(0, 5.5)" : "translate(0, 6.5)"}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.85"
        />
        <path
          d={walkwayD}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />

        {/* Active Illuminated Vermilion Curb Rail */}
        <path
          ref={activeWalkwayGlowRef}
          d={walkwayD}
          transform={isMobile ? "translate(0, 5.5)" : "translate(0, 6.5)"}
          pathLength={100}
          fill="none"
          stroke="#E63216"
          strokeOpacity="0.28"
          strokeWidth="5"
          strokeDasharray="100 100"
          style={{ strokeDashoffset: 100 }}
        />
        <path
          ref={activeWalkwayRef}
          d={walkwayD}
          transform={isMobile ? "translate(0, 5.5)" : "translate(0, 6.5)"}
          pathLength={100}
          fill="none"
          stroke="#FF4A2B"
          strokeWidth="1.9"
          strokeDasharray="100 100"
          style={{ strokeDashoffset: 100 }}
        />

        {isVisible && (
          <path
            d={walkwayD}
            transform={isMobile ? "translate(0, -5.5)" : "translate(0, -6.5)"}
            pathLength={100}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="1.2"
            className="wave-signal-spark"
          />
        )}

        {/* === LAYER 2: STATION PADS, SUPPORT PIERS & 5 ARCHITECTURAL MONUMENTS === */}
        {nodes.map((node) => {
          const isActive = node.index === activeIndex;
          const isPast = node.index < activeIndex;

          return (
            <g
              key={node.year}
              transform={`translate(${node.x}, ${node.y})`}
              role="tab"
              tabIndex={0}
              aria-selected={isActive}
              aria-label={`${node.year}: ${node.title}`}
              onClick={() => onSelect(node.index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(node.index);
                }
              }}
              className="cursor-pointer outline-none group"
            >
              <rect x="-32" y="-54" width="64" height="86" fill="transparent" />

              <line
                x1="0"
                y1="9"
                x2="0"
                y2={isMobile ? "19" : "24"}
                stroke={isActive ? "#E63216" : "rgba(255,255,255,0.2)"}
                strokeWidth={isActive ? "1.5" : "1"}
              />
              <circle
                cx="0"
                cy={isMobile ? "19" : "24"}
                r="2"
                fill={isActive ? "#E63216" : "rgba(255,255,255,0.3)"}
              />

              <ellipse
                cx="0"
                cy="0"
                rx={isMobile ? "22" : "28"}
                ry={isMobile ? "6.5" : "8.5"}
                fill="#14171F"
                stroke={
                  isActive
                    ? "#E63216"
                    : isPast
                    ? "rgba(230,50,22,0.55)"
                    : "rgba(255,255,255,0.22)"
                }
                strokeWidth={isActive ? "1.4" : "0.9"}
                className="transition-colors duration-300 group-hover:stroke-[#FF5C3D]"
              />

              {isActive && (
                <circle
                  cx="0"
                  cy={isMobile ? "-20" : "-26"}
                  r={isMobile ? "28" : "36"}
                  fill={`url(#${uid}-station-halo)`}
                />
              )}

              <MilestoneMonument
                index={node.index}
                isActive={isActive}
                isPast={isPast}
                isVisible={isVisible}
                uid={uid}
                scale={monumentScale}
              />

              <text
                x="0"
                y={isMobile ? "33" : "40"}
                textAnchor="middle"
                className="font-mono text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.1em] transition-colors duration-300"
                fill={
                  isActive
                    ? "#FFFFFF"
                    : isPast
                    ? "rgba(255,255,255,0.8)"
                    : "rgba(255,255,255,0.48)"
                }
              >
                {node.year}
              </text>
            </g>
          );
        })}

        {/* === LAYER 3: CONFIDENT BIPEDAL SENTINEL BOT === */}
        <g ref={botCarrierRef} className="pointer-events-none">
          <ellipse
            ref={teleRingRef}
            cx="0"
            cy="1.5"
            rx="10"
            ry="3.5"
            fill="none"
            stroke="#FF4A2B"
            strokeWidth="1.8"
            opacity="0"
          />
          <rect
            ref={teleBeamRef}
            x="-4"
            y="-52"
            width="8"
            height="54"
            fill={`url(#${uid}-tele-beam)`}
            opacity="0"
          />
          <ellipse
            ref={stepPulseRef}
            cx="0"
            cy="1.5"
            rx="15"
            ry="4"
            fill="none"
            stroke="#E63216"
            strokeWidth="1.2"
            opacity="0"
          />
          <ellipse
            ref={botShadowRef}
            cx="0"
            cy="1.5"
            rx="12"
            ry="3.2"
            fill="rgba(0,0,0,0.68)"
          />

          <g ref={botFacingRef}>
            <g ref={scanBeamRef} opacity="0.85">
              <polygon points="9,-34 30,-46 30,-22" fill={`url(#${uid}-inspect-cone)`} />
            </g>

            {/* FAR ARM */}
            <g transform="translate(2.5, -26.5)">
              <g ref={rightArmRef}>
                <line x1="0" y1="0" x2="0.6" y2="10.5" stroke="#565E72" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="0.6" cy="10.5" r="1.4" fill="#828BA0" />
              </g>
            </g>

            {/* FAR LEG */}
            <g transform="translate(2.2, -16)">
              <g ref={rightThighRef}>
                <line x1="0" y1="0" x2="0" y2="8" stroke="#687085" strokeWidth="2.8" strokeLinecap="round" />
                <g transform="translate(0, 8)">
                  <g ref={rightShinRef}>
                    <circle cx="0" cy="0" r="1.5" fill="#C4250D" />
                    <line x1="0" y1="0" x2="0" y2="7.5" stroke="#7D869C" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M -1.8 7.8 L 4.4 7.8" stroke="#A8B0C2" strokeWidth="2.4" strokeLinecap="square" />
                  </g>
                </g>
              </g>
            </g>

            {/* NEAR LEG */}
            <g transform="translate(-2.2, -16)">
              <g ref={leftThighRef}>
                <line x1="0" y1="0" x2="0" y2="8" stroke="#A8B1C4" strokeWidth="3" strokeLinecap="round" />
                <g transform="translate(0, 8)">
                  <g ref={leftShinRef}>
                    <circle cx="0" cy="0" r="1.6" fill="#FF4A2B" />
                    <line x1="0" y1="0" x2="0" y2="7.5" stroke="#D2D9E6" strokeWidth="2.7" strokeLinecap="round" />
                    <path d="M -1.8 7.8 L 4.8 7.8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="square" />
                  </g>
                </g>
              </g>
            </g>

            {/* TORSO & HEAD */}
            <g ref={botTorsoRef}>
              <g className={isVisible && !isWalking ? "bot-idle-breathe" : undefined}>
                <path
                  d="M -7 -28 L 7 -28 L 5.4 -15.5 L -5.4 -15.5 Z"
                  fill={`url(#${uid}-bot-torso)`}
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="0.8"
                />
                <rect x="-1.3" y="-24" width="2.6" height="4.8" rx="0.5" fill="#E63216" />

                <g transform="translate(-2.6, -26.5)">
                  <g ref={leftArmRef}>
                    <circle cx="0" cy="0" r="1.6" fill="#98A1B5" />
                    <line x1="0" y1="0" x2="0.8" y2="10.8" stroke="#C6CEDE" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="0.8" cy="10.8" r="1.5" fill="#E63216" />
                  </g>
                </g>

                <rect x="-3.8" y="-30.2" width="7.6" height="2.2" fill="#111318" />

                <g ref={botHeadRef}>
                  <path
                    d="M -10.5 -35.8 C -10.5 -45, 10.5 -45, 10.5 -35.8 Z"
                    fill={`url(#${uid}-bot-dome)`}
                    stroke="rgba(255,255,255,0.38)"
                    strokeWidth="0.75"
                  />
                  <rect
                    x="-10.2"
                    y="-37"
                    width="20.4"
                    height="8.6"
                    rx="2.8"
                    fill={`url(#${uid}-bot-torso)`}
                    stroke="rgba(255,255,255,0.26)"
                    strokeWidth="0.75"
                  />
                  <rect x="-7.4" y="-35.4" width="14.8" height="5.4" rx="1.8" fill="#040406" />

                  <g ref={botEyeRef}>
                    <g className={isVisible ? "bot-optic-blink" : undefined}>
                      <circle cx="3.5" cy="-32.7" r="3.6" fill="#E63216" fillOpacity="0.32" />
                      <circle cx="3.5" cy="-32.7" r="2.1" fill="#E63216" />
                      <circle cx="4.2" cy="-33.3" r="0.7" fill="#FFFFFF" />
                    </g>
                  </g>

                  <path
                    d="M -5 -41 Q 0 -43 5 -41"
                    fill="none"
                    stroke="rgba(255,255,255,0.58)"
                    strokeWidth="0.85"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
