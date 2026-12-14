# Product Requirements Document (PRD) — Phase 1: Compositor Acceleration & Signal Integrity

**Document ID**: `DOABLES/001/PRD.md`  
**Phase**: 001  
**Status**: APPROVED FOR IMPLEMENTATION  
**Target Milestone**: Immediate Zero-Risk Performance & Standards Compliance  

---

## 1. Problem Statement & Background
Following the comprehensive architectural audit documented in [COMPREHENSIVE_SYSTEMS_AUDIT.md](file:///f:/project/portsite1/AUDIT/COMPREHENSIVE_SYSTEMS_AUDIT.md), two immediate issues degrade user experience and violate repository invariants:
1. **Scrolling Friction & Compositor Stutter**: `background-attachment: fixed` on the root `<body>` in `app/globals.css` invalidates the paint cache and forces full-viewport CPU repainting on every single scroll tick in Chromium and WebKit.
2. **Signal Integrity & User-Facing Text Violations**:
   - Multiple components display synthetic or invented performance telemetry metrics (`"12ms P99"`, `"28ms TTFB"`, `"<15ms Fanout"`), violating rule 4 in `AGENTS.md`.
   - Several components use raw `//` dividers in user-facing text, violating portfolio typographic rules.
   - `DecorativeNode.tsx` lacks reduced-motion gating and projects heavy DOM nodes with `backdrop-filter: blur(12px)` inside 3D WebGL scenes.
   - Below-the-fold sections lack `.contain-section` (`content-visibility: auto`), causing unnecessary initial layout calculations.

---

## 2. Goals & Success Criteria

### Quantitative Metrics
- **Scroll Repaint Cost**: Drop forced raster paint time to **0ms** during continuous scroll by eliminating `background-attachment: fixed`.
- **Synthetic Metric Count**: Exactly **0** fake latency or telemetry metrics across all production components.
- **Forbidden Slash Count**: Exactly **0** unescaped `//` slashes in user-facing card text (use `•` or `—`).
- **Build Status**: `npm run build` succeeds with **0 errors** across all 23 static routes.

### Qualitative Metrics
- Buttery, locked 60/120fps scrolling across mobile (iOS Safari / Android Chrome) and desktop.
- 100% adherence to reduced-motion preferences (`prefers-reduced-motion`).
- Honest engineering signals reflecting verified architectural facts rather than mock telemetry.

---

## 3. Scope of Work

### In-Scope
1. **CSS Compositor Optimization**:
   - Remove `background-attachment: fixed` from `body` in `app/globals.css`.
   - Inject a GPU-composited, hardware-accelerated ambient backdrop layer in `app/layout.tsx`.
2. **Honest Engineering Signals**:
   - Refactor `components/services/CodeAuditPavilion.tsx` telemetry and metrics.
   - Refactor `components/services/FullStackPavilion.tsx` telemetry and metrics.
   - Refactor `components/services/PavilionHeader.tsx` telemetry strings and blade response tags.
   - Refactor `lib/services-pavilion.ts` telemetry definitions.
3. **Typography & Divider Normalization**:
   - Refactor `app/loading.tsx` location tag.
   - Refactor `components/services/PavilionHeader.tsx` telemetry tags.
4. **Three.js & Motion Optimization**:
   - Update `components/ui/DecorativeNode.tsx` to honor `useReducedMotion()`.
   - Remove `<Html>` projected DOM nodes with `backdrop-blur-md` in `DecorativeNode.tsx` and replace with native Three.js geometry.
5. **Layout Containment**:
   - Apply `.contain-section` to `Capabilities.tsx`, `Journey.tsx`, `Connect.tsx`, and the 4 Pavilions on `/services`.

### Out-of-Scope (Deferred to Phase 2 & 3)
- Deleting the 22 dead/orphaned files (Phase 3).
- Major refactoring of `Hero.tsx` and `Connect.tsx` SVG definitions into `StudioWallPattern` (Phase 2).
- Re-architecting `ChassisCard` and `TactileButton` primitives (Phase 3).

---

## 4. Risk Assessment & Mitigation
- **Visual Regressions**: Zero. The ambient background in `app/layout.tsx` visually mirrors the original radial gradient without triggering CPU raster invalidation.
- **Layout Shift**: Adding `.contain-section` uses `contain-intrinsic-size: 1px 800px` to maintain accurate scroll height and prevent layout popping.
