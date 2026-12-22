"use client";

import * as React from "react";
import Image from "next/image";

export interface ReactorCredential {
  title: string;
  issuer: string;
  date: string;
  skills: string;
  description: string;
  badge?: string;
}

interface CredentialsReactorProps {
  credentials: readonly ReactorCredential[];
  activeIdx: number;
  onSelect: (idx: number) => void;
}

const CX = 240;
const CY = 240;
const OUTER_BEZEL_R = 226;
const OUTER_R = 218;
// Slimmer, realistic precision arc-cell band with tight inner gap -> spacious 320px core enclave
const CELL_OUTER_R = 201;
const CELL_INNER_R = 176;
const RING_R = 168;
const CORE_R = 160;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
}

function describeArcCell(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number
): string {
  const p1 = polarToCartesian(cx, cy, outerR, startDeg);
  const p2 = polarToCartesian(cx, cy, outerR, endDeg);
  const p3 = polarToCartesian(cx, cy, innerR, endDeg);
  const p4 = polarToCartesian(cx, cy, innerR, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function describeArcLine(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const p1 = polarToCartesian(cx, cy, r, startDeg);
  const p2 = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
}

// 77 precision perimeter vernier dial ticks tucked neatly along the outer rim
const PERIMETER_TICKS = Array.from({ length: 77 }, (_, i) => {
  const angle = (i / 77) * 360;
  const isMajor = i % 7 === 0;
  const p1 = polarToCartesian(CX, CY, 206.5, angle);
  const p2 = polarToCartesian(CX, CY, isMajor ? 213 : 210.2, angle);
  return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, isMajor };
});

// 11 machined outer chassis bolts around the metallic bezel rim
const CHASSIS_BOLTS = Array.from({ length: 11 }, (_, i) => {
  const angle = (i / 11) * 360;
  return polarToCartesian(CX, CY, 222, angle);
});

export function CredentialsReactor({
  credentials,
  activeIdx,
  onSelect,
}: CredentialsReactorProps) {
  const total = credentials.length;
  const stepDeg = 360 / total;
  const cellGapDeg = 4.2;
  const activeCred = credentials[activeIdx] ?? credentials[0];
  const shortIssuer = activeCred.issuer
    .replace("Govt. of ", "")
    .replace(" & iCode Guru", "");

  return (
    <div className="relative w-full max-w-[330px] sm:max-w-[385px] lg:max-w-[405px] xl:max-w-[425px] aspect-square mx-auto select-none">
      {/* Grounded 3D Physical Elevation Shadow Beneath Machined Reactor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[4%] rounded-full"
        style={{
          boxShadow:
            "0 30px 60px rgba(10, 10, 11, 0.34), 0 12px 24px rgba(10, 10, 11, 0.22)",
        }}
      />

      <svg
        viewBox="0 0 480 480"
        className="relative z-10 w-full h-full overflow-visible"
        role="group"
        aria-label={`3D Arc reactor showing credential ${activeIdx + 1} of ${total}`}
      >
        <defs>
          <linearGradient id="reactor-outer-bezel" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#464C5C" />
            <stop offset="28%" stopColor="#1B1E26" />
            <stop offset="68%" stopColor="#0D0E12" />
            <stop offset="100%" stopColor="#2E3340" />
          </linearGradient>

          <radialGradient id="reactor-housing-bg" cx="32%" cy="26%" r="74%">
            <stop offset="0%" stopColor="#2C303D" />
            <stop offset="52%" stopColor="#14161C" />
            <stop offset="100%" stopColor="#07080A" />
          </radialGradient>

          <radialGradient id="reactor-channel-well" cx="50%" cy="50%" r="50%">
            <stop offset="76%" stopColor="#050608" />
            <stop offset="94%" stopColor="#111319" />
            <stop offset="100%" stopColor="#060709" />
          </radialGradient>

          <radialGradient id="reactor-core-glow" cx="50%" cy="44%" r="56%">
            <stop offset="0%" stopColor="#5C1509" stopOpacity="0.65" />
            <stop offset="48%" stopColor="#1E0905" stopOpacity="0.95" />
            <stop offset="86%" stopColor="#09090B" stopOpacity="1" />
            <stop offset="100%" stopColor="#040406" stopOpacity="1" />
          </radialGradient>

          <linearGradient id="reactor-core-bezel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#565D70" />
            <stop offset="45%" stopColor="#171920" />
            <stop offset="100%" stopColor="#07080A" />
          </linearGradient>

          <radialGradient id="arc-cell-lit" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#FF7252" />
            <stop offset="55%" stopColor="#E63216" />
            <stop offset="100%" stopColor="#A61C07" />
          </radialGradient>

          <radialGradient id="arc-cell-active" cx="45%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#FFA285" />
            <stop offset="42%" stopColor="#FF4222" />
            <stop offset="100%" stopColor="#C9220A" />
          </radialGradient>

          <linearGradient id="arc-cell-idle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2D313D" />
            <stop offset="55%" stopColor="#1A1D24" />
            <stop offset="100%" stopColor="#101217" />
          </linearGradient>
        </defs>

        {/* Outer Machined 3D Chamfer Rim */}
        <circle
          cx={CX}
          cy={CY}
          r={OUTER_BEZEL_R}
          fill="url(#reactor-outer-bezel)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />

        {/* Primary Machined Obsidian Housing */}
        <circle
          cx={CX}
          cy={CY}
          r={OUTER_R}
          fill="url(#reactor-housing-bg)"
          stroke="rgba(0,0,0,0.75)"
          strokeWidth="1.5"
        />

        {/* 11 Machined Perimeter Hex Bolts */}
        <g className="pointer-events-none">
          {CHASSIS_BOLTS.map((b, i) => (
            <g key={i} transform={`translate(${b.x.toFixed(2)}, ${b.y.toFixed(2)})`}>
              <circle cx="0" cy="0" r="2" fill="#0B0C10" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" />
              <circle cx="-0.4" cy="-0.4" r="0.65" fill="rgba(255,255,255,0.45)" />
            </g>
          ))}
        </g>

        {/* Slim Recessed Cell Channel Track */}
        <circle
          cx={CX}
          cy={CY}
          r={186}
          fill="none"
          stroke="url(#reactor-channel-well)"
          strokeWidth="36"
        />
        <circle
          cx={CX}
          cy={CY}
          r={203.5}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="0.8"
        />

        {/* 77 Calibrated Perimeter Vernier Dial Ticks */}
        <g className="pointer-events-none">
          {PERIMETER_TICKS.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isMajor ? "rgba(255,255,255,0.58)" : "rgba(255,255,255,0.22)"}
              strokeWidth={t.isMajor ? "1.4" : "0.9"}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* 11 Interactive Slim 3D Arc Power Cells + Internal Circuit Wiring Lights */}
        {credentials.map((cred, idx) => {
          const startDeg = idx * stepDeg + cellGapDeg / 2;
          const endDeg = (idx + 1) * stepDeg - cellGapDeg / 2;
          const midDeg = (startDeg + endDeg) / 2;
          const isLit = idx <= activeIdx;
          const isCurrent = idx === activeIdx;

          const cellPath = describeArcCell(CX, CY, CELL_INNER_R, CELL_OUTER_R, startDeg, endDeg);
          const innerBevelPath = describeArcCell(
            CX,
            CY,
            CELL_INNER_R + 2.8,
            CELL_OUTER_R - 2.8,
            startDeg + 0.9,
            endDeg - 0.9
          );
          const innerArcPath = describeArcLine(CX, CY, RING_R, startDeg + 1.2, endDeg - 1.2);

          // Internal radial PCB circuit feeds from each arc cell into the core ring
          const feedOuter = polarToCartesian(CX, CY, CELL_INNER_R - 1, midDeg);
          const feedMid = polarToCartesian(CX, CY, RING_R, midDeg);
          const feedCore = polarToCartesian(CX, CY, CORE_R + 1, midDeg);
          const feedSideA = polarToCartesian(CX, CY, RING_R, midDeg - 5.5);
          const feedSideB = polarToCartesian(CX, CY, RING_R, midDeg + 5.5);
          const feedCoreA = polarToCartesian(CX, CY, CORE_R + 1, midDeg - 3.5);
          const feedCoreB = polarToCartesian(CX, CY, CORE_R + 1, midDeg + 3.5);

          const circuitBusD = `M ${feedOuter.x.toFixed(1)} ${feedOuter.y.toFixed(1)} L ${feedCore.x.toFixed(1)} ${feedCore.y.toFixed(1)}`;
          const circuitBranchA = `M ${feedSideA.x.toFixed(1)} ${feedSideA.y.toFixed(1)} L ${feedCoreA.x.toFixed(1)} ${feedCoreA.y.toFixed(1)}`;
          const circuitBranchB = `M ${feedSideB.x.toFixed(1)} ${feedSideB.y.toFixed(1)} L ${feedCoreB.x.toFixed(1)} ${feedCoreB.y.toFixed(1)}`;

          return (
            <g
              key={cred.title}
              role="button"
              tabIndex={0}
              aria-label={`Credential ${idx + 1}: ${cred.title}`}
              aria-pressed={isCurrent}
              onClick={() => onSelect(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
              className="cursor-pointer outline-none"
            >
              {isLit && (
                <path
                  d={cellPath}
                  fill="none"
                  stroke="#E63216"
                  strokeOpacity={isCurrent ? "0.56" : "0.24"}
                  strokeWidth={isCurrent ? "6.5" : "3.5"}
                  strokeLinejoin="round"
                />
              )}

              <path
                d={cellPath}
                fill={
                  isCurrent
                    ? "url(#arc-cell-active)"
                    : isLit
                    ? "url(#arc-cell-lit)"
                    : "url(#arc-cell-idle)"
                }
                stroke={
                  isCurrent
                    ? "#FFD2C2"
                    : isLit
                    ? "rgba(255, 190, 170, 0.45)"
                    : "rgba(255,255,255,0.12)"
                }
                strokeWidth={isCurrent ? "1.25" : "0.75"}
                className="transition-all duration-300"
              />

              <path
                d={innerBevelPath}
                fill="none"
                stroke={isLit ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.07)"}
                strokeWidth="0.65"
                className="pointer-events-none"
              />

              {/* Internal Reactor Circuit Wiring Lights (Cell -> Containment Ring -> Core) */}
              <path
                d={innerArcPath}
                fill="none"
                stroke={isCurrent ? "#FF6B4A" : isLit ? "#E63216" : "rgba(255,255,255,0.14)"}
                strokeWidth={isCurrent ? "2.2" : isLit ? "1.45" : "1.1"}
                strokeLinecap="round"
                className="transition-colors duration-300"
              />
              <path
                d={circuitBusD}
                fill="none"
                stroke={isCurrent ? "#FFFFFF" : isLit ? "#FF4A2B" : "rgba(255,255,255,0.16)"}
                strokeWidth={isCurrent ? "1.9" : isLit ? "1.35" : "1"}
                strokeLinecap="round"
                className="transition-colors duration-300"
              />
              <path
                d={circuitBranchA}
                fill="none"
                stroke={isCurrent ? "#FF6B4A" : isLit ? "rgba(230,50,22,0.72)" : "rgba(255,255,255,0.1)"}
                strokeWidth={isCurrent ? "1.25" : "0.85"}
                strokeLinecap="round"
              />
              <path
                d={circuitBranchB}
                fill="none"
                stroke={isCurrent ? "#FF6B4A" : isLit ? "rgba(230,50,22,0.72)" : "rgba(255,255,255,0.1)"}
                strokeWidth={isCurrent ? "1.25" : "0.85"}
                strokeLinecap="round"
              />
              {/* Internal Solder Via Nodes on Circuit Junction */}
              <circle
                cx={feedMid.x}
                cy={feedMid.y}
                r={isCurrent ? "2.6" : "1.8"}
                fill={isCurrent ? "#FFFFFF" : isLit ? "#FF4A2B" : "#343947"}
                stroke="#090A0D"
                strokeWidth="0.7"
              />
            </g>
          );
        })}

        {/* Spacious 3D Machined Core Containment Bezel & Chamber (304px Diameter) */}
        <circle
          cx={CX}
          cy={CY}
          r={CORE_R + 5}
          fill="url(#reactor-core-bezel)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        <circle
          cx={CX}
          cy={CY}
          r={CORE_R}
          fill="url(#reactor-core-glow)"
          stroke="rgba(230,50,22,0.34)"
          strokeWidth="1"
        />
        <circle
          cx={CX}
          cy={CY}
          r={CORE_R - 8}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.75"
          strokeDasharray="3 6"
        />
      </svg>

      {/* Spacious, Minimal Core Enclave: Tight Inner Gap + Crisp Badge & Typography */}
      <div
        key={activeCred.title}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-[12%] reactor-core-reveal"
      >
        {/* High-Contrast Emblem Pedestal so both light & dark issuer badges read crisply */}
        {activeCred.badge && (
          <div className="mb-2 w-11 h-11 sm:w-12 sm:h-12 p-1.5 bg-[#FFFFFF]/95 border border-[rgba(255,255,255,0.4)] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.65)]">
            <Image
              src={activeCred.badge}
              alt={activeCred.title}
              width={44}
              height={44}
              className="w-full h-full object-contain"
            />
          </div>
        )}

        <span className="font-mono tabular-nums text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#E63216]">
          {String(activeIdx + 1).padStart(2, "0")} OF{" "}
          {String(total).padStart(2, "0")}
        </span>

        <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.025em] leading-[1.14] text-[15px] sm:text-[17px] lg:text-[18.5px] text-[#FFFFFF] text-balance mt-1 max-w-[22ch]">
          {activeCred.title}
        </h3>

        <span className="font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#FFFFFF]/80 mt-1.5">
          {shortIssuer} · {activeCred.date}
        </span>

        <span className="hidden sm:block font-mono text-[9.5px] font-medium tracking-[0.04em] text-[#FFFFFF]/55 mt-1 line-clamp-1">
          {activeCred.skills}
        </span>
      </div>
    </div>
  );
}
