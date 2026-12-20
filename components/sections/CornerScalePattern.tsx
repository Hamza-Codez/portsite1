"use client";

import * as React from "react";
import { canHoverPointer } from "@/lib/useMediaQuery";

interface MiniFacet {
  x: number;
  y: number;
  rx: number;
  ry: number;
  angle: number;
  weight: number;
  specular: number;
  phase: number;
  energy: number;
}

interface CornerScalePatternProps {
  corner: "bottom-right" | "top-right";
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
 * Miniature anodized black & dark brushed zinc 2-plane split diamond blade
 * matching the signature ParametricScaleField language.
 */
function drawMiniBaseFacet(ctx: CanvasRenderingContext2D, f: MiniFacet) {
  const { x, y, rx, ry, angle, weight, specular } = f;
  if (rx < 1.1 || weight < 0.03) return;

  const spec = clamp(specular, 0, 1);
  const leftLum = clamp(0.18 + spec * 0.36, 0.16, 0.6);
  const rightLum = clamp(0.05 + spec * 0.11, 0.04, 0.18);

  const lR = Math.round(leftLum * 224);
  const lG = Math.round(leftLum * 226);
  const lB = Math.round(leftLum * 232);

  const rR = Math.round(rightLum * 196);
  const rG = Math.round(rightLum * 198);
  const rB = Math.round(rightLum * 206);

  const alpha = clamp(weight * (0.76 + spec * 0.22), 0, 0.96);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const gap = Math.max(0.42, rx * 0.095);
  const outerX = rx;

  // Left half-plane (dark brushed zinc)
  ctx.beginPath();
  ctx.moveTo(-gap, -ry);
  ctx.lineTo(-outerX, 0);
  ctx.lineTo(-gap, ry);
  ctx.closePath();

  const leftGrad = ctx.createLinearGradient(-outerX, -ry, -gap, ry);
  leftGrad.addColorStop(
    0,
    `rgba(${Math.min(242, lR + 40)}, ${Math.min(242, lG + 41)}, ${Math.min(246, lB + 44)}, ${alpha})`
  );
  leftGrad.addColorStop(0.55, `rgba(${lR}, ${lG}, ${lB}, ${alpha})`);
  leftGrad.addColorStop(
    1,
    `rgba(${Math.max(16, lR - 34)}, ${Math.max(16, lG - 34)}, ${Math.max(20, lB - 32)}, ${alpha})`
  );
  ctx.fillStyle = leftGrad;
  ctx.fill();

  if (rx > 2.0) {
    ctx.strokeStyle = `rgba(228, 228, 234, ${clamp(alpha * (0.3 + spec * 0.5), 0, 0.82)})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-outerX, 0);
    ctx.lineTo(-gap, -ry);
    ctx.stroke();
  }

  // Right half-plane (deep anodized black)
  ctx.beginPath();
  ctx.moveTo(gap, -ry);
  ctx.lineTo(outerX, 0);
  ctx.lineTo(gap, ry);
  ctx.closePath();

  const rightGrad = ctx.createLinearGradient(gap, -ry, outerX, ry);
  rightGrad.addColorStop(
    0,
    `rgba(${Math.min(108, rR + 26)}, ${Math.min(110, rG + 27)}, ${Math.min(118, rB + 30)}, ${alpha})`
  );
  rightGrad.addColorStop(0.6, `rgba(${rR}, ${rG}, ${rB}, ${alpha})`);
  rightGrad.addColorStop(1, `rgba(7, 7, 9, ${alpha})`);
  ctx.fillStyle = rightGrad;
  ctx.fill();

  if (rx > 2.2) {
    ctx.strokeStyle = `rgba(148, 152, 164, ${clamp(alpha * (0.24 + spec * 0.22), 0, 0.44)})`;
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(gap, -ry);
    ctx.lineTo(outerX, 0);
    ctx.lineTo(gap, ry);
    ctx.stroke();
  }

  ctx.restore();
}

function drawMiniOverlay(
  ctx: CanvasRenderingContext2D,
  f: MiniFacet,
  timeSec: number
) {
  const { x, y, rx, ry, angle, weight, phase, energy } = f;
  if (rx < 1.1 || energy < 0.005) return;

  const gap = Math.max(0.42, rx * 0.095);
  const outerX = rx;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Subtle zinc-chrome specular lift
  const lift = clamp(energy * weight * 0.42, 0, 0.5);
  if (lift > 0.01) {
    ctx.beginPath();
    ctx.moveTo(-gap, -ry);
    ctx.lineTo(-outerX, 0);
    ctx.lineTo(-gap, ry);
    ctx.closePath();
    ctx.fillStyle = `rgba(240, 244, 252, ${lift})`;
    ctx.fill();
  }

  // Pinpoint Vermilion (#E63216) inner-seam twinkle
  const twinkle = 0.52 + 0.48 * Math.sin(timeSec * 5.6 + phase);
  const glint = clamp(energy * (0.45 + 0.72 * twinkle), 0, 1);

  if (glint > 0.06) {
    const seamGrad = ctx.createLinearGradient(0, -ry * 0.85, 0, ry * 0.85);
    seamGrad.addColorStop(0, "rgba(230, 50, 22, 0)");
    seamGrad.addColorStop(0.5, `rgba(255, 118, 86, ${glint})`);
    seamGrad.addColorStop(1, "rgba(230, 50, 22, 0)");

    ctx.strokeStyle = seamGrad;
    ctx.lineWidth = Math.max(0.95, gap * 1.45);
    ctx.beginPath();
    ctx.moveTo(0, -ry * 0.8);
    ctx.lineTo(0, ry * 0.8);
    ctx.stroke();
  }

  ctx.restore();
}

export function CornerScalePattern({
  corner,
  containerRef,
}: CornerScalePatternProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const baseCanvas = document.createElement("canvas");
    const baseCtx = baseCanvas.getContext("2d", { alpha: true });
    if (!baseCtx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let facets: MiniFacet[] = [];
    let rafId: number | null = null;
    let lastTime = 0;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
      initialized: false,
    };

    const allowHover = canHoverPointer();

    const buildCornerLattice = (w: number, h: number) => {
      facets = [];
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.clearRect(0, 0, w, h);
      if (w < 60 || h < 60) return;

      const isBottomRight = corner === "bottom-right";
      const rowCount = w < 240 ? 5 : 7;

      // Miniature molded corner wing tucked strictly into the vacant right corner
      const startU = 0.32;
      let x = w * startU;
      const endX = w + 10;
      let colIdx = 0;

      const curveY = (u: number) => {
        const t = smoothstep(startU, 1, u);
        if (isBottomRight) {
          // Sweeps upward from bottom-mid (~94%) to upper-right (~26%)
          return h * (0.95 - 0.7 * Math.pow(t, 0.92));
        }
        // Top-right: sweeps downward from top-mid (~6%) to lower-right (~74%)
        return h * (0.05 + 0.7 * Math.pow(t, 0.92));
      };

      while (x <= endX) {
        const u = clamp(x / w, 0, 1);
        const t = smoothstep(startU, 1, u);
        const growth = Math.pow(t, 1.15);

        const baseRx = 1.45 + growth * (w < 240 ? 2.8 : 4.2);
        const colStep = Math.max(6.5, baseRx * 2.65);

        const uPrev = clamp(u - 0.02, startU, 1);
        const uNext = clamp(u + 0.02, startU, 1);
        const slopeDx = Math.max(1, (uNext - uPrev) * w);

        const isStaggered = colIdx % 2 === 1;
        const leftTipFade = smoothstep(startU, startU + 0.14, u);

        const cNow = curveY(u);
        const cPrev = curveY(uPrev);
        const cNext = curveY(uNext);

        const anchorY = isBottomRight ? h - 8 : 8;

        for (let r = 0; r < rowCount; r++) {
          const v = (r + (isStaggered ? 0.5 : 0)) / (rowCount - 1);
          if (v > 1.001) continue;

          const y = cNow + v * (anchorY - cNow);
          const yPrev = cPrev + v * (anchorY - cPrev);
          const yNext = cNext + v * (anchorY - cNext);

          const angle = clamp(
            Math.atan2(yNext - yPrev, slopeDx) * 0.65,
            -0.46,
            0.46
          );

          const rimFade = smoothstep(0, 0.16, v) * 0.35 + 0.65;
          const weight = leftTipFade * rimFade * 0.95;
          if (weight < 0.05) continue;

          const rx = baseRx * (0.85 + 0.15 * rimFade);
          const ry = rx * 0.5;

          const specular = clamp(0.24 + t * 0.56 * (0.65 + 0.35 * v), 0, 0.92);
          const phase = (colIdx * 17.3 + r * 29.1) % 6.28318;

          const facet: MiniFacet = {
            x,
            y,
            rx,
            ry,
            angle,
            weight,
            specular,
            phase,
            energy: 0,
          };

          facets.push(facet);
          drawMiniBaseFacet(baseCtx, facet);
        }

        x += colStep;
        colIdx++;
      }
    };

    const renderFrame = (nowMs: number) => {
      rafId = null;
      const dt =
        lastTime > 0 ? clamp((nowMs - lastTime) * 0.001, 0.001, 0.05) : 0.016;
      lastTime = nowMs;

      if (pointer.active) {
        const lerp = 1 - Math.exp(-dt * 16);
        pointer.smoothX += (pointer.targetX - pointer.smoothX) * lerp;
        pointer.smoothY += (pointer.targetY - pointer.smoothY) * lerp;
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(baseCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const timeSec = nowMs * 0.001;
      const hoverRadius = 115;
      const hoverRadiusSq = hoverRadius * hoverRadius;
      const riseAlpha = 1 - Math.exp(-dt * 12);
      const decayAlpha = 1 - Math.exp(-dt * 4.5);

      let needsNext = pointer.active;

      for (let i = 0; i < facets.length; i++) {
        const f = facets[i];
        let target = 0;

        if (pointer.active) {
          const dx = f.x - pointer.smoothX;
          const dy = f.y - pointer.smoothY;
          const distSq = dx * dx + dy * dy;
          if (distSq < hoverRadiusSq) {
            const norm = 1 - Math.sqrt(distSq) / hoverRadius;
            target = norm * norm * (3 - 2 * norm);
          }
        }

        const rate = target > f.energy ? riseAlpha : decayAlpha;
        f.energy += (target - f.energy) * rate;
        if (f.energy < 0.004) {
          f.energy = 0;
        } else {
          needsNext = true;
          drawMiniOverlay(ctx, f, timeSec);
        }
      }

      if (needsNext) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        lastTime = 0;
      }
    };

    const scheduleRender = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pw = Math.floor(width * dpr);
      const ph = Math.floor(height * dpr);
      canvas.width = pw;
      canvas.height = ph;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      baseCanvas.width = pw;
      baseCanvas.height = ph;

      buildCornerLattice(width, height);
      scheduleRender();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const onMove = (e: PointerEvent) => {
      if (!allowHover) return;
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

    const onLeave = () => {
      pointer.active = false;
      pointer.initialized = false;
      scheduleRender();
    };

    if (allowHover) {
      container.addEventListener("pointermove", onMove, { passive: true });
      container.addEventListener("pointerleave", onLeave, { passive: true });
    }

    return () => {
      ro.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (allowHover) {
        container.removeEventListener("pointermove", onMove);
        container.removeEventListener("pointerleave", onLeave);
      }
    };
  }, [corner, containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none"
    />
  );
}
