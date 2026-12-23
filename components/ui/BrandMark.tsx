import * as React from "react";

interface BrandMarkProps {
  className?: string;
}

/**
 * Bespoke Interlocking H/A Architectural Monolith Brand Mark.
 * Fuses the H pillar and A cantilever via a single machined Vermilion bridge,
 * matching the portfolio's Obsidian · White · Vermilion 0px Swiss identity.
 */
export function BrandMark({ className = "w-6 h-6" }: BrandMarkProps) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={`${uid}-plate`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E2027" />
          <stop offset="48%" stopColor="#0E0F13" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>
        <linearGradient id={`${uid}-bridge`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B81D0A" />
          <stop offset="50%" stopColor="#E63216" />
          <stop offset="100%" stopColor="#FF4F33" />
        </linearGradient>
        <linearGradient id={`${uid}-steel`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#C8CDD6" />
        </linearGradient>
      </defs>

      {/* Machined Anodized Obsidian Chassis */}
      <rect x="0.75" y="0.75" width="34.5" height="34.5" fill={`url(#${uid}-plate)`} stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />

      {/* Top Specular Bevel Hairline */}
      <line x1="1.5" y1="1.5" x2="34.5" y2="1.5" stroke="rgba(255,255,255,0.34)" strokeWidth="0.75" />

      {/* Precision Corner Registration Notch (Top-Right Vermilion Datum) */}
      <rect x="29.5" y="4" width="2.5" height="2.5" fill="#E63216" />

      {/* Left Architectural Pillar (H Left Stem) */}
      <rect x="6.5" y="8" width="3.8" height="20" fill={`url(#${uid}-steel)`} />

      {/* Shared Central Monolith Pillar (H Right Stem + A Left Spine) */}
      <polygon points="16.2,8 20,8 20,28 16.2,28" fill="#FFFFFF" />

      {/* Right Angled Architectural Leg (A Right Cantilever) */}
      <polygon points="20,8 23.8,8 29.5,28 25.4,28" fill={`url(#${uid}-steel)`} />

      {/* Unified Vermilion Architectural Bridge (Fuses H Crossbar -> A Structural Tie) */}
      <polygon
        points="10.3,16.2 26.2,16.2 27.3,19.8 10.3,19.8"
        fill={`url(#${uid}-bridge)`}
      />

      {/* Crisp Specular Cut Along Bridge Top Edge */}
      <line x1="10.3" y1="16.4" x2="26.2" y2="16.4" stroke="rgba(255,255,255,0.45)" strokeWidth="0.6" />
    </svg>
  );
}
