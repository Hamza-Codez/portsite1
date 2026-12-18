"use client";

import * as React from "react";
import { canHoverPointer } from "@/lib/useMediaQuery";

interface Facet {
  x: number;
  y: number;
  u: number;
  rx: number;
  ry: number;
  angle: number;
  bandWeight: number;
  specular: number;
  phase: number;
  energy: number;
}

interface ParametricScaleFieldProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Molded perspective sheet bounds:
 * The same fixed set of rows spans the full right height and smoothly molds/tapers
 * downward to the left, shrinking both scale size and row/column padding together.
 */
function sheetTopY(u: number, height: number): number {
  const t = smoothstep(0.26, 0.98, u);
  return height * (0.76 - 0.70 * Math.pow(t, 0.85));
}

function sheetBottomY(u: number, playableBottom: number): number {
  const t = smoothstep(0.26, 0.98, u);
  return playableBottom - 10 + (1 - t) * 4;
}

function sheetRowY(u: number, v: number, height: number, playableBottom: number): number {
  const top = sheetTopY(u, height);
  const bot = sheetBottomY(u, playableBottom);
  return top + v * Math.max(24, bot - top);
}

/**
 * Renders the exact locked slim 2-plane split diamond blade onto the cached
 * offscreen base layer (executed once per resize, zero per-frame allocation).
 */
function drawBaseFacet(ctx: CanvasRenderingContext2D, f: Facet) {
  const { x, y, rx, ry, angle, bandWeight, specular } = f;
  if (rx < 1.2 || bandWeight < 0.02) return;

  const spec = clamp(specular, 0, 1);

  // Solid, prominent anodized black & dark zinc metallic palette
  const leftLum = clamp(0.18 + spec * 0.36, 0.16, 0.62);
  const rightLum = clamp(0.05 + spec * 0.11, 0.04, 0.18);

  // Neutral-cool dark zinc tint (zinc-900 -> zinc-600 -> zinc-400 crest)
  const lR = Math.round(leftLum * 224);
  const lG = Math.round(leftLum * 226);
  const lB = Math.round(leftLum * 232);

  const rR = Math.round(rightLum * 196);
  const rG = Math.round(rightLum * 198);
  const rB = Math.round(rightLum * 206);

  // High solid opacity so each black/zinc scale reads as a physical sculpted plate
  const baseAlpha = clamp(bandWeight * (0.74 + spec * 0.24), 0, 0.98);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const gap = Math.max(0.5, rx * 0.09);
  const outerX = rx;

  // 1. LEFT METALLIC HALF-PLANE (Brushed Dark Zinc Bevel)
  ctx.beginPath();
  ctx.moveTo(-gap, -ry);
  ctx.lineTo(-outerX, 0);
  ctx.lineTo(-gap, ry);
  ctx.closePath();

  const leftGrad = ctx.createLinearGradient(-outerX, -ry, -gap, ry);
  leftGrad.addColorStop(
    0,
    `rgba(${Math.min(244, lR + 42)}, ${Math.min(244, lG + 43)}, ${Math.min(248, lB + 46)}, ${baseAlpha})`
  );
  leftGrad.addColorStop(0.5, `rgba(${lR}, ${lG}, ${lB}, ${baseAlpha})`);
  leftGrad.addColorStop(
    1,
    `rgba(${Math.max(18, lR - 36)}, ${Math.max(18, lG - 36)}, ${Math.max(21, lB - 34)}, ${baseAlpha})`
  );
  ctx.fillStyle = leftGrad;
  ctx.fill();

  // Sharp zinc-chrome specular ridge highlight along upper-left edge
  if (rx > 2.4) {
    ctx.strokeStyle = `rgba(228, 228, 234, ${clamp(baseAlpha * (0.32 + spec * 0.52), 0, 0.85)})`;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(-outerX, 0);
    ctx.lineTo(-gap, -ry);
    ctx.stroke();
  }

  // 2. RIGHT METALLIC HALF-PLANE (Deep Anodized Black Bevel)
  ctx.beginPath();
  ctx.moveTo(gap, -ry);
  ctx.lineTo(outerX, 0);
  ctx.lineTo(gap, ry);
  ctx.closePath();

  const rightGrad = ctx.createLinearGradient(gap, -ry, outerX, ry);
  rightGrad.addColorStop(
    0,
    `rgba(${Math.min(110, rR + 28)}, ${Math.min(112, rG + 29)}, ${Math.min(120, rB + 32)}, ${baseAlpha})`
  );
  rightGrad.addColorStop(0.55, `rgba(${rR}, ${rG}, ${rB}, ${baseAlpha})`);
  rightGrad.addColorStop(1, `rgba(7, 7, 9, ${baseAlpha})`);
  ctx.fillStyle = rightGrad;
  ctx.fill();

  // Subtle dark-zinc bevel rim on right facet so the black half stays crisp against void
  if (rx > 2.6) {
    ctx.strokeStyle = `rgba(148, 152, 164, ${clamp(baseAlpha * (0.24 + spec * 0.24), 0, 0.46)})`;
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(gap, -ry);
    ctx.lineTo(outerX, 0);
    ctx.lineTo(gap, ry);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Draws ONLY the smooth hover chrome specular lift + Vermilion inner-seam
 * twinkle over excited facets (~15–25 facets max) on top of the cached base layer.
 */
function drawFacetOverlay(
  ctx: CanvasRenderingContext2D,
  f: Facet,
  timeSec: number,
  pointerX: number,
  pointerY: number
) {
  const { x, y, rx, ry, angle, bandWeight, phase, energy } = f;
  if (rx < 1.2 || energy < 0.004) return;

  const dx = pointerX - x;
  const dy = pointerY - y;
  const dist = Math.hypot(dx, dy) || 1;
  const dirCatch = clamp((-dx * 0.45 - dy * 0.55) / dist, 0, 1);

  const gap = Math.max(0.45, rx * 0.085);
  const outerX = rx;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // 1. Silky Chrome Specular Lift on Left Bevel
  const chromeLift = clamp(
    energy * bandWeight * (0.28 + dirCatch * 0.34),
    0,
    0.58
  );
  if (chromeLift > 0.01) {
    ctx.beginPath();
    ctx.moveTo(-gap, -ry);
    ctx.lineTo(-outerX, 0);
    ctx.lineTo(-gap, ry);
    ctx.closePath();
    ctx.fillStyle = `rgba(242, 246, 255, ${chromeLift})`;
    ctx.fill();

    // Crisp specular edge glint
    ctx.strokeStyle = `rgba(255, 255, 255, ${clamp(chromeLift * 1.25, 0, 0.82)})`;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(-outerX, 0);
    ctx.lineTo(-gap, -ry);
    ctx.stroke();
  }

  // 2. Restrained Vermilion (#E63216) Inner-Seam Twinkle
  const twinkleWave = 0.54 + 0.46 * Math.sin(timeSec * 5.2 + phase);
  const glint = clamp(energy * (0.42 + 0.72 * twinkleWave), 0, 1);

  if (glint > 0.05) {
    const seamGrad = ctx.createLinearGradient(0, -ry * 0.85, 0, ry * 0.85);
    seamGrad.addColorStop(0, "rgba(230, 50, 22, 0)");
    seamGrad.addColorStop(0.3, `rgba(230, 50, 22, ${glint * 0.82})`);
    seamGrad.addColorStop(0.5, `rgba(255, 118, 86, ${glint})`);
    seamGrad.addColorStop(0.7, `rgba(230, 50, 22, ${glint * 0.82})`);
    seamGrad.addColorStop(1, "rgba(230, 50, 22, 0)");

    ctx.strokeStyle = seamGrad;
    ctx.lineWidth = Math.max(1.05, gap * 1.4);
    ctx.beginPath();
    ctx.moveTo(0, -ry * 0.82);
    ctx.lineTo(0, ry * 0.82);
    ctx.stroke();

    if (glint > 0.5 && rx > 3.8) {
      const coreR = clamp(rx * 0.25, 1.3, 3.2);
      const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR * 2.1);
      coreGrad.addColorStop(0, `rgba(255, 228, 214, ${glint * 0.92})`);
      coreGrad.addColorStop(0.42, `rgba(230, 50, 22, ${glint * 0.72})`);
      coreGrad.addColorStop(1, "rgba(230, 50, 22, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function ParametricScaleField({
  containerRef,
}: ParametricScaleFieldProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Offscreen static cache of the exact locked resting chrome pattern
    const baseCanvas = document.createElement("canvas");
    const baseCtx = baseCanvas.getContext("2d", { alpha: true });
    if (!baseCtx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let facets: Facet[] = [];
    let rafId: number | null = null;
    let lastTime = 0;
    let isInView = true;

    // Silky damped virtual cursor for buttery hover transitions
    const pointer = {
      targetX: -9999,
      targetY: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
      initialized: false,
    };

    // Subtle scroll-linked metallic glint sweep (zero layout shift)
    let scrollTarget = 0;
    let scrollSmooth = 0;

    const allowHover = canHoverPointer();

    const buildLatticeAndCache = (w: number, h: number) => {
      facets = [];
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.clearRect(0, 0, w, h);

      if (w <= 0 || h <= 0) return;

      const playableBottom = Math.max(80, h - 56);
      const isCompact = w < 640;

      const specCenterX = w * 0.8;
      const specCenterY = h * 0.34;

      // Fixed clean row count — molds & tapers downward-left in perspective
      // rather than spawning extra rows on the left.
      const rowCount = isCompact ? 8 : 10;

      let x = w * 0.28;
      const endX = w + 24;
      let colIdx = 0;

      while (x <= endX) {
        const u = clamp(x / w, 0, 1);
        const t = smoothstep(0.28, 1, u);
        const growth = Math.pow(t, 1.15);

        // Local scale size & proportional horizontal padding shrink together leftward
        const baseRx = 1.65 + growth * (isCompact ? 4.8 : 6.6);
        const colStep = Math.max(isCompact ? 8 : 9.5, baseRx * 2.65);

        const uPrev = clamp(u - 0.015, 0.26, 1);
        const uNext = clamp(u + 0.015, 0.26, 1);
        const slopeDx = Math.max(1, (uNext - uPrev) * w);

        const isStaggered = colIdx % 2 === 1;
        const leftTipFade = smoothstep(0.28, 0.42, u);

        for (let r = 0; r < rowCount; r++) {
          const v = (r + (isStaggered ? 0.5 : 0)) / (rowCount - 1);
          if (v > 1.001) continue;

          const y = sheetRowY(u, v, h, playableBottom);
          const yPrev = sheetRowY(uPrev, v, h, playableBottom);
          const yNext = sheetRowY(uNext, v, h, playableBottom);

          // Exact tangent angle of this individual molded flow line
          const angle = clamp(Math.atan2(yNext - yPrev, slopeDx) * 0.72, -0.45, 0.08);

          // Soft edge feathering along top/bottom sheet rims and left tip
          const edgeV = Math.min(v, 1 - v);
          const rimFade = smoothstep(0, 0.12, edgeV) * 0.35 + 0.65;
          const bottomFade = smoothstep(playableBottom, playableBottom - 20, y);

          const finalWeight = leftTipFade * rimFade * bottomFade;
          if (finalWeight < 0.04) continue;

          // Subtle scale taper near the top rim so the molded edge looks razor-clean
          const rx = baseRx * (0.86 + 0.14 * rimFade);
          const ry = rx * 0.5;

          const dxS = (x - specCenterX) / (w * 0.26);
          const dyS = (y - specCenterY) / (h * 0.36);
          const diag = dxS * 0.78 + dyS * 0.62;
          const cross = -dxS * 0.62 + dyS * 0.78;
          const ribbonSpecular =
            Math.exp(-(diag * diag * 0.65 + cross * cross * 2.1)) *
            smoothstep(0.38, 0.76, u);

          const baseSheen = smoothstep(0.35, 0.92, u) * 0.3;
          const specular = clamp(baseSheen + ribbonSpecular * 0.88, 0, 1);

          const phase = (colIdx * 19.37 + r * 31.73) % 6.28318;

          const facet: Facet = {
            x,
            y,
            u,
            rx,
            ry,
            angle,
            bandWeight: finalWeight,
            specular,
            phase,
            energy: 0,
          };

          facets.push(facet);
          drawBaseFacet(baseCtx, facet);
        }

        x += colStep;
        colIdx++;
      }

      // Minimal Left Counter-Wing (Desktop wide margins only — tucked strictly
      // left of SELECTED WORKS. so typography remains 100% unobstructed).
      if (w >= 1024) {
        const leftMaxU = 0.165;
        const leftRowCount = 6;
        let lx = w * leftMaxU;
        let lCol = 0;

        while (lx >= -16) {
          const lu = clamp(lx / w, 0, leftMaxU);
          // 0 near text edge -> 1 at far-left viewport edge
          const lt = smoothstep(leftMaxU, 0, lu);
          const lGrowth = Math.pow(lt, 1.15);

          const lBaseRx = 1.7 + lGrowth * 5.2;
          const lColStep = Math.max(8.5, lBaseRx * 2.75);

          // Upper slope descending cleanly from ~24% height at far-left edge
          // down to ~52% height right before the text column
          const topAt = (uVal: number) => {
            const tt = smoothstep(leftMaxU, 0, uVal);
            return h * (0.56 - 0.34 * Math.pow(tt, 0.85));
          };
          const botY = playableBottom - 10;

          const uPrev = clamp(lu - 0.012, 0, leftMaxU);
          const uNext = clamp(lu + 0.012, 0, leftMaxU);
          const slopeDx = Math.max(1, (uNext - uPrev) * w);

          const isStaggered = lCol % 2 === 1;
          const rightTipFade = smoothstep(leftMaxU, leftMaxU - 0.055, lu);

          for (let r = 0; r < leftRowCount; r++) {
            const v = (r + (isStaggered ? 0.5 : 0)) / (leftRowCount - 1);
            if (v > 1.001) continue;

            const topNow = topAt(lu);
            const y = topNow + v * Math.max(20, botY - topNow);
            const yPrev = topAt(uPrev) + v * Math.max(20, botY - topAt(uPrev));
            const yNext = topAt(uNext) + v * Math.max(20, botY - topAt(uNext));

            // Exact mirrored downward-right flow tangent
            const angle = clamp(
              Math.atan2(yNext - yPrev, slopeDx) * 0.65,
              -0.06,
              0.38
            );

            const edgeV = Math.min(v, 1 - v);
            const rimFade = smoothstep(0, 0.14, edgeV) * 0.35 + 0.65;
            const bottomFade = smoothstep(playableBottom, playableBottom - 20, y);

            // Prominent dark-zinc weight matching the right wing
            const finalWeight = rightTipFade * rimFade * bottomFade * 0.94;
            if (finalWeight < 0.04) continue;

            const rx = lBaseRx * (0.86 + 0.14 * rimFade);
            const ry = rx * 0.5;

            const specular = clamp(0.28 + lt * 0.52 * (1 - v * 0.35), 0, 0.85);
            const phase = (lCol * 23.11 + r * 37.19) % 6.28318;

            const facet: Facet = {
              x: lx,
              y,
              u: lu,
              rx,
              ry,
              angle,
              bandWeight: finalWeight,
              specular,
              phase,
              energy: 0,
            };

            facets.push(facet);
            drawBaseFacet(baseCtx, facet);
          }

          lx -= lColStep;
          lCol++;
        }
      }
    };

    const renderFrame = (nowMs: number) => {
      rafId = null;

      if (!isInView) {
        lastTime = 0;
        return;
      }

      const dt = lastTime > 0 ? clamp((nowMs - lastTime) * 0.001, 0.001, 0.05) : 0.016;
      lastTime = nowMs;

      // Smooth frame-rate-independent cursor damping
      if (pointer.active) {
        const cursorLerp = 1 - Math.exp(-dt * 16);
        pointer.smoothX += (pointer.targetX - pointer.smoothX) * cursorLerp;
        pointer.smoothY += (pointer.targetY - pointer.smoothY) * cursorLerp;
      }

      // Smooth frame-rate-independent scroll sheen damping
      const scrollLerp = 1 - Math.exp(-dt * 10);
      scrollSmooth += (scrollTarget - scrollSmooth) * scrollLerp;
      const scrollSettled = Math.abs(scrollTarget - scrollSmooth) < 0.001;
      if (scrollSettled) scrollSmooth = scrollTarget;

      // 1. Blit cached locked base pattern in a single GPU-friendly drawImage (<0.1ms)
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(baseCanvas, 0, 0);

      // Switch to CSS pixel space for crisp overlays
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const timeSec = nowMs * 0.001;
      const hoverRadius = width < 768 ? 125 : 178;
      const hoverRadiusSq = hoverRadius * hoverRadius;

      const riseAlpha = 1 - Math.exp(-dt * 12);
      const decayAlpha = 1 - Math.exp(-dt * 4.2);

      let needsNextFrame = pointer.active || !scrollSettled;

      // Scroll-driven virtual light wave sweeping gently across right-side scales
      const scrollLightX = width * (0.55 + scrollSmooth * 0.45);
      const scrollLightY = height * (0.48 - scrollSmooth * 0.3);
      const scrollMotionStrength = clamp(
        Math.abs(scrollTarget - scrollSmooth) * 8,
        0,
        0.55
      );

      for (let i = 0; i < facets.length; i++) {
        const f = facets[i];
        let targetEnergy = 0;

        if (pointer.active) {
          const dx = f.x - pointer.smoothX;
          const dy = f.y - pointer.smoothY;
          const distSq = dx * dx + dy * dy;
          if (distSq < hoverRadiusSq) {
            const norm = 1 - Math.sqrt(distSq) / hoverRadius;
            // Smooth cubic falloff for velvety edge transition
            targetEnergy = norm * norm * (3 - 2 * norm);
          }
        }

        // Add subtle scroll-linked chrome shimmer when scrolling smoothly
        if (scrollMotionStrength > 0.01 && f.u > 0.35) {
          const sdx = f.x - scrollLightX;
          const sdy = f.y - scrollLightY;
          const sDist = Math.hypot(sdx, sdy);
          if (sDist < 190) {
            const sNorm = 1 - sDist / 190;
            targetEnergy = Math.max(
              targetEnergy,
              sNorm * sNorm * scrollMotionStrength
            );
          }
        }

        const alpha = targetEnergy > f.energy ? riseAlpha : decayAlpha;
        f.energy += (targetEnergy - f.energy) * alpha;

        if (f.energy < 0.003) {
          f.energy = 0;
        } else {
          needsNextFrame = true;
          drawFacetOverlay(ctx, f, timeSec, pointer.smoothX, pointer.smoothY);
        }
      }

      if (needsNextFrame) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        lastTime = 0;
      }
    };

    const scheduleRender = () => {
      if (isInView && rafId === null) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pixelW = Math.floor(width * dpr);
      const pixelH = Math.floor(height * dpr);

      canvas.width = pixelW;
      canvas.height = pixelH;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      baseCanvas.width = pixelW;
      baseCanvas.height = pixelH;

      buildLatticeAndCache(width, height);
      scheduleRender();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    // Pause canvas work completely once scrolled past the header
    const io = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) {
          scheduleRender();
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
          lastTime = 0;
        }
      },
      { threshold: 0 }
    );
    io.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      if (!allowHover || !isInView) return;
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.targetX = nx;
      pointer.targetY = ny;
      if (!pointer.initialized) {
        pointer.smoothX = nx;
        pointer.smoothY = ny;
        pointer.initialized = true;
      }
      pointer.active = true;
      scheduleRender();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.initialized = false;
      scheduleRender();
    };

    const onScroll = () => {
      if (!isInView) return;
      const maxScroll = Math.max(1, height);
      scrollTarget = clamp(window.scrollY / maxScroll, 0, 1);
      scheduleRender();
    };

    if (allowHover) {
      container.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave, {
        passive: true,
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      ro.disconnect();
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (allowHover) {
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      }
      window.removeEventListener("scroll", onScroll);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] select-none will-change-transform"
    />
  );
}
