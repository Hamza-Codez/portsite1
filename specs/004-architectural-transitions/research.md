# Technical Research & Architectural Decisions: Architectural Organic Transitions & Atelier Palette

**Feature**: `004-architectural-transitions`  
**Date**: 2026-11-13  
**Status**: Completed

---

## 1. Organic Transition Construction: SVG Silhouettes vs. Pure CSS Clip-Path

### Decision
Use responsive, lightweight inline SVG divider primitives (`ArchitecturalDivider.tsx`) configured with `viewBox="0 0 1440 120"` and `preserveAspectRatio="none"`, styled with semantic Tailwind/CSS variable tokens (`var(--bg-0)`, `var(--bg-1)`, `var(--atelier-gold)`), layered with subtle CSS linear gradients.

### Rationale
- **Sub-Pixel Seam Protection**: Pure CSS `clip-path: polygon()` or `ellipse()` can suffer from 0.5px rendering gaps or jagged pixel anti-aliasing on high-DPI screens during scroll. An SVG vector shape rendered at the seam with matching fills (`fill="currentColor"`) guarantees pixel-perfect boundary closure across all display densities.
- **Organic Curvature Fidelity**: Complex, asymmetric Renaissance/Baroque arcs (e.g. Bézier curves that start steep, level off, and tuck subtly) cannot be expressed concisely in standard CSS without massive cubic-bezier hacks. SVG path data (`d="M0,0 C320,120 420,0 720,60 C1020,120 1200,20 1440,80 L1440,120 L0,120 Z"`) is compact, hardware-accelerated, and scales smoothly.
- **Zero Runtime Dependencies**: Inline SVG vectors require zero JavaScript libraries, zero WebGL canvases, and zero continuous frame calculations. They render natively via browser vector compositing.

### Alternatives Considered
- *Heavy Canvas / WebGL Shaders*: Rejected because WebGL consumes significant GPU memory and mobile battery, violating Constitution Principle 6.1 ("Lightweight by Design").
- *Background PNG/WebP Images*: Rejected because raster images blur on ultra-wide screens, add HTTP payload weight, and cannot respond to live dark/light mode token switching without duplicate downloads.

---

## 2. Atelier Chromatic Scale & Theme Switching

### Decision
Codify the Atelier chromatic tokens in `app/globals.css` as semantic CSS custom properties mapped to both `:root` (light mode / Warm Marble base) and `.dark` (dark mode / Obsidian base):
- `--atelier-obsidian`: `#11110F`
- `--atelier-marble`: `#F7F3EB` (soft chalk marble surface) / `#E9E1D3` (antique parchment)
- `--atelier-gold`: `#B89A62` (rich renaissance bronze-gold)
- `--atelier-aegean`: `#496F83` (subtle classical Mediterranean accent)
- `--atelier-terracotta`: `#A75D43` (warm earth accent)

### Rationale
- **Single Source of Truth**: Centralizing tokens in `app/globals.css` ensures all components and transition dividers reference the exact same chromatic coordinates.
- **Instant Mode Switching**: Because SVG fills use `currentColor` or CSS custom properties, toggling between light and dark themes transforms transitions synchronously with zero flicker or contrast inverted artifacts.

### Alternatives Considered
- *Hardcoded Hex Values in Tailwind utility classes*: Rejected because hardcoded hex values cannot dynamically adapt between dark and light themes without verbose duplicate class overrides.

---

## 3. Contrast Preservation at Boundary Thresholds

### Decision
Ensure that all interactive controls, text headlines, and badges near transition thresholds have explicit safe margin zones (`py-16 md:py-24`) and high-contrast backplates where necessary so that typography never lands ambiguously across a 50/50 color cut.

### Rationale
- **WCAG AAA Compliance**: Placing text directly over an asymmetric color curve risks dropping contrast below 4.5:1 on one side of the letterform. Isolating transitional silhouettes to dedicated spacer boundaries between section content ensures that content remains securely within its parent section's homogeneous background plane.

### Alternatives Considered
- *CSS `mix-blend-difference` on text*: Rejected because `mix-blend-difference` produces unpredictable legibility on mid-tone backgrounds like warm marble and bronze.

---

## 4. Performance & Layout Stability (CLS = 0.0)

### Decision
All transition silhouettes will declare explicit responsive heights (`h-12 md:h-20 lg:h-28`) with `w-full overflow-hidden block pointer-events-none select-none` and `transform: translateZ(0)`.

### Rationale
- **Zero Cumulative Layout Shift (CLS)**: Hardcoded aspect-ratio containers reserve exact vertical space during server-side static rendering, preventing reflow during image or font loading.
- **GPU Compositing**: `translateZ(0)` elevates the vector layer to an independent GPU compositing plane, preventing CPU re-rasterization during fast scrolls.

