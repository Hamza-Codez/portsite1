"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectCaseStudy } from "@/lib/case-studies";

interface MacStudioStageProps {
  project: ProjectCaseStudy;
  activeIdx: number;
  total: number;
  direction: 1 | -1;
  previewSrc: string;
  isPlaying: boolean;
  onImageError: (slug: string) => void;
}

export function MacStudioStage({
  project,
  activeIdx,
  direction,
  previewSrc,
  isPlaying,
  onImageError,
}: MacStudioStageProps) {
  const uid = React.useId().replace(/:/g, "");
  const indexLabel = String(activeIdx + 1).padStart(2, "0");
  const compactStack = project.techStack.slice(0, 3).join(" · ");

  return (
    <div className="relative w-full max-w-[650px] mx-auto flex flex-col items-center select-none">
      {/* =====================================================================
          CURATED PRO STUDIO DISPLAY (Minimal Outer Silhouette, Precision Inner Bevel)
          ===================================================================== */}
      <div
        className="relative z-10 w-full bg-[#0A0A0C] p-[5px] sm:p-[8px] rounded-none"
        style={{
          border: "1px solid rgba(10, 10, 11, 0.92)",
          boxShadow:
            "0 28px 60px -12px rgba(10, 10, 11, 0.26), 0 4px 12px rgba(10, 10, 11, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.26), inset 0 -1px 0 rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Ultra-Fine Recessed Glass Bezel & Microscopic Camera Aperture */}
        <div className="relative w-full bg-[#000000] border border-[rgba(255,255,255,0.1)] overflow-hidden flex flex-col">
          {/* Microscopic Center Camera Dot (Flush Inside Top Bezel Margin) */}
          <div
            aria-hidden="true"
            className="h-[10px] w-full bg-[#030304] flex items-center justify-center border-b border-[rgba(255,255,255,0.06)]"
          >
            <span className="w-[4px] h-[4px] rounded-full bg-[#151820] border border-[rgba(255,255,255,0.22)] flex items-center justify-center">
              <span className="w-[1.5px] h-[1.5px] rounded-full bg-[#4A5266]" />
            </span>
          </div>

          {/* Horizontal Swimlane Screen Aperture */}
          <div className="relative w-full h-[195px] sm:h-[260px] lg:h-[clamp(235px,40vh,365px)] overflow-hidden bg-[#050506]">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={project.slug}
                custom={direction}
                initial={{ x: direction >= 0 ? "100%" : "-100%", opacity: 0.4 }}
                animate={{ x: "0%", opacity: 1 }}
                exit={{ x: direction >= 0 ? "-100%" : "100%", opacity: 0.4 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Open ${project.title} case study`}
                  className="block relative w-full h-full group"
                >
                  <Image
                    src={previewSrc}
                    alt={`${project.title} preview`}
                    fill
                    priority={activeIdx === 0}
                    sizes="(max-width: 1024px) 92vw, 640px"
                    className="object-cover object-top"
                    onError={() => onImageError(project.slug)}
                  />
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Whisper-Thin Optical Refresh Line on Swimlane Transition */}
            <motion.div
              key={`scan-${project.slug}`}
              aria-hidden="true"
              initial={{ x: "-100%", opacity: 0.85 }}
              animate={{ x: "100%", opacity: 0 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 left-0 w-10 z-20"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(230,50,22,0.18) 82%, rgba(255,255,255,0.65) 100%)",
              }}
            />

            {/* Minimal Top-Left Coordinate Pill */}
            <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 px-2 py-0.5 bg-[#000000]/88 border border-[rgba(255,255,255,0.18)] font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] tabular-nums">
              <span className="text-[#E63216]">{indexLabel}</span>
              <span className="mx-1.5 text-[#FFFFFF]/35">·</span>
              <span>{project.category}</span>
            </div>
          </div>

          {/* Full-Width Swift Broadcast News-Ticker Ribbon Inside the Display (Anodized Metallic Red) */}
          <div className="relative z-20 metallic-red-surface border-t border-[rgba(255,255,255,0.22)] px-3 py-1.5 flex items-center">
            <div
              className="relative w-full overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(90deg, transparent 0%, #000 4%, #000 96%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 0%, #000 4%, #000 96%, transparent 100%)",
              }}
            >
              <div
                key={`ticker-${project.slug}`}
                className="project-ticker-track items-center"
                style={{
                  animationPlayState: isPlaying ? "running" : "paused",
                }}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1 ? true : undefined}
                    className="inline-flex items-center gap-3 pr-8 whitespace-nowrap"
                  >
                    <span className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.02em] text-[12.5px] text-[#FFFFFF]">
                      {project.title}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#0A0A0B] tabular-nums">
                      {project.year}
                    </span>
                    <span className="text-[#FFFFFF]/55" aria-hidden="true">·</span>
                    <span className="font-sans text-[12px] font-medium text-[#FFFFFF]">
                      {project.tagline}
                    </span>
                    <span className="text-[#0A0A0B]" aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#FFFFFF]/90">
                      {compactStack}
                    </span>
                    <span className="w-1.5 h-1.5 bg-[#0A0A0B] ml-2 shrink-0" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

          {/* =====================================================================
              PRECISION ANODIZED DISPLAY STAND + LEFT MAC MINI + RIGHT 3D MOUSE
              ===================================================================== */}
      <div className="relative z-10 w-full pointer-events-none -mt-[1px]">
        <svg
          viewBox="0 0 650 72"
          className="w-full h-auto block overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-neck`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0D0F14" />
              <stop offset="22%" stopColor="#2A2E38" />
              <stop offset="50%" stopColor="#16181F" />
              <stop offset="78%" stopColor="#272B35" />
              <stop offset="100%" stopColor="#0A0B0F" />
            </linearGradient>
            <linearGradient id={`${uid}-foot`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2B303B" />
              <stop offset="60%" stopColor="#12141A" />
              <stop offset="100%" stopColor="#060709" />
            </linearGradient>
            <linearGradient id={`${uid}-mini-top`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#181B22" />
              <stop offset="40%" stopColor="#353A47" />
              <stop offset="100%" stopColor="#12141A" />
            </linearGradient>
            <linearGradient id={`${uid}-mini-face`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#222630" />
              <stop offset="30%" stopColor="#111318" />
              <stop offset="100%" stopColor="#060709" />
            </linearGradient>
            <radialGradient id={`${uid}-mouse-shell`} cx="36%" cy="22%" r="76%">
              <stop offset="0%" stopColor="#464C5C" />
              <stop offset="38%" stopColor="#1A1D26" />
              <stop offset="82%" stopColor="#090A0E" />
              <stop offset="100%" stopColor="#040406" />
            </radialGradient>
          </defs>

          {/* Whisper-Thin Fiber-Optic Interconnect (Left Mac Mini -> Display Stand Base) */}
          <path
            d="M 182 54 L 206 54 L 226 34 L 298 34 L 298 0"
            fill="none"
            stroke="rgba(10, 10, 11, 0.22)"
            strokeWidth="1.2"
          />
          <path
            key={`link-pulse-${activeIdx}`}
            d="M 182 54 L 206 54 L 226 34 L 298 34 L 298 0"
            fill="none"
            stroke="#E63216"
            strokeWidth="1.6"
            pathLength={100}
            className="reactor-fuel-pulse"
          />

          {/* Soft Grounding Studio Shadows on White Desk Surface */}
          <ellipse cx="126" cy="68.5" rx="68" ry="2.8" fill="rgba(10, 10, 11, 0.14)" />
          <ellipse cx="325" cy="68.5" rx="108" ry="3.2" fill="rgba(10, 10, 11, 0.14)" />
          <ellipse cx="526" cy="68.5" rx="34" ry="2.4" fill="rgba(10, 10, 11, 0.16)" />

          {/* =================================================================
              MINIMAL UNIBODY MAC MINI (Shifted Left of Display Stand)
              ================================================================= */}
          <g transform="translate(62, 44)">
            <polygon
              points="6,0 122,0 128,4.5 0,4.5"
              fill={`url(#${uid}-mini-top)`}
              stroke="rgba(255,255,255,0.24)"
              strokeWidth="0.65"
            />
            <rect
              x="0"
              y="4.5"
              width="128"
              height="17.5"
              fill={`url(#${uid}-mini-face)`}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.7"
            />
            <line x1="0" y1="4.8" x2="128" y2="4.8" stroke="rgba(255,255,255,0.38)" strokeWidth="0.7" />
            <rect x="7" y="22" width="114" height="2.4" fill="#030304" />

            {/* Microscopic Front I/O: Twin Precision USB-C Slots + Headphone Port */}
            <rect x="14" y="12.2" width="7.5" height="2.4" rx="1.1" fill="#020203" stroke="rgba(255,255,255,0.3)" strokeWidth="0.55" />
            <rect x="25" y="12.2" width="7.5" height="2.4" rx="1.1" fill="#020203" stroke="rgba(255,255,255,0.3)" strokeWidth="0.55" />
            <circle cx="38.5" cy="13.4" r="1.1" fill="#020203" stroke="rgba(255,255,255,0.26)" strokeWidth="0.5" />

            {/* Microscopic Live Status LED */}
            <circle
              key={`mini-led-${activeIdx}`}
              cx="114"
              cy="13.4"
              r="1.7"
              fill={isPlaying ? "#E63216" : "#52525B"}
              className={isPlaying ? "animate-pulse" : undefined}
            />
            {isPlaying && <circle cx="114" cy="13.4" r="0.65" fill="#FFFFFF" />}
          </g>

          {/* Slender Pro Display Aluminum Neck */}
          <polygon
            points="296,0 354,0 359,61 291,61"
            fill={`url(#${uid}-neck)`}
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="0.7"
          />
          <line x1="325" y1="2" x2="325" y2="59" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
          <rect x="318" y="28" width="14" height="5" fill="#040406" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />

          {/* Razor-Thin Chamfered Pro Stand Base Plate */}
          <polygon
            points="232,61 418,61 428,65.5 222,65.5"
            fill={`url(#${uid}-foot)`}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.7"
          />
          <rect x="222" y="65.5" width="206" height="2.8" fill="#050507" />
          <line x1="222" y1="65.5" x2="428" y2="65.5" stroke="rgba(255,255,255,0.34)" strokeWidth="0.7" />

          {/* =================================================================
              3D TEXTURED RED-LINED PRO STUDIO MOUSE (Right Side of Stand)
              ================================================================= */}
          <g transform="translate(494, 49)">
            {/* Sculpted Low-Profile 3D Anodized Mouse Dome Shell */}
            <path
              d="M 2 15 C 4 5.5, 19 1, 34 1 C 49 1, 60 6.5, 62 15 Z"
              fill={`url(#${uid}-mouse-shell)`}
              stroke="rgba(255,255,255,0.24)"
              strokeWidth="0.75"
            />
            {/* Brushed Studio Specular Highlight Arc Along Upper Spine */}
            <path
              d="M 11 9 C 19 3.6, 33 2.8, 46 5.2"
              fill="none"
              stroke="rgba(255,255,255,0.44)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Micro Precision Scroll Wheel / Touch Strip */}
            <rect
              x="16.5"
              y="3.8"
              width="7"
              height="1.9"
              rx="0.9"
              fill="#050507"
              stroke="#E63216"
              strokeWidth="0.55"
            />
            {/* Crisp Vermilion Red-Lined Contour Accent Seam */}
            <path
              d="M 2.5 14.8 L 61.5 14.8"
              stroke="#E63216"
              strokeWidth="1.35"
              strokeLinecap="square"
            />
            {/* Recessed Matte Obsidian Base Skirt & Glide Pads */}
            <path
              d="M 4 15.6 L 60 15.6 L 57.5 19 L 6.5 19 Z"
              fill="#050507"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.6"
            />
            <line x1="12" y1="19" x2="22" y2="19" stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />
            <line x1="42" y1="19" x2="52" y2="19" stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />
          </g>
        </svg>
      </div>
    </div>
  );
}
