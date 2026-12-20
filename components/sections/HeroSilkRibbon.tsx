import * as React from "react";

interface StrandSpec {
  d: string;
  opacity: number;
  width: number;
}

/**
 * Generates an open, sweeping architectural silk wave — parallel fine
 * obsidian threads gliding smoothly across the Vermilion plane with subtle
 * phase drift (creating natural brushed-silk drapery depth, with zero pinch).
 */
function generateFlowingSilk(
  count: number,
  yStart: number,
  yEnd: number,
  waveAmp: number,
  bandThickness: number
): StrandSpec[] {
  const strands: StrandSpec[] = [];

  for (let i = 0; i < count; i++) {
    const t = i / (count - 1); // 0 -> 1 across the ribbon width
    const centered = t * 2 - 1; // -1 -> +1
    const coreWeight = 1 - Math.abs(centered) * 0.68;

    // Gentle ribbon offset + organic phase shift so strands breathe like silk cloth
    const offset = centered * (bandThickness * 0.5);
    const phaseShift = t * 110;
    const localAmp = waveAmp * (0.72 + 0.38 * Math.sin(t * Math.PI));

    const y0 = yStart + offset * 0.9;
    const y3 = yEnd + offset * 0.72;

    // Open, continuous S-wave control points (never pinching or crossing abruptly)
    const c1x = 280 + phaseShift * 0.6;
    const c1y = y0 - localAmp;

    const c2x = 680 - phaseShift * 0.4;
    const c2y = y3 + localAmp * 0.85;

    const d = `M -40 ${y0.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, 1040 ${y3.toFixed(1)}`;

    strands.push({
      d,
      opacity: Number((0.08 + coreWeight * 0.2).toFixed(3)),
      width: Number((0.6 + coreWeight * 0.55).toFixed(2)),
    });
  }

  return strands;
}

const SILK_STRANDS = generateFlowingSilk(26, 360, 145, 95, 190);

export function HeroSilkRibbon() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id="hero-silk-fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0A0A0B" stopOpacity="0.15" />
            <stop offset="25%" stopColor="#0A0A0B" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#0A0A0B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {SILK_STRANDS.map((strand, idx) => (
          <path
            key={idx}
            d={strand.d}
            stroke="url(#hero-silk-fade)"
            strokeOpacity={strand.opacity}
            strokeWidth={strand.width}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}
