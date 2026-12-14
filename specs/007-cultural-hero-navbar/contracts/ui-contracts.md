# UI Contracts: Apple Park & Cultural Synthesis Hero and Navbar

**Feature Branch**: `007-cultural-hero-navbar`  
**Date**: 2026-11-15  
**Spec Reference**: `specs/007-cultural-hero-navbar/spec.md`

---

## 1. Component Contract: `Navigation`

**File**: `components/Navigation.tsx`  
**Role**: Floating monolithic capsule navigation inspired by Apple Park circularity and materials with Kashmiri/Sindhi micro-indicators.

### Props Interface
```typescript
export interface NavigationProps {
  className?: string;
  forceUnimode?: boolean; // defaults to true
}
```

### Behavior Contract
1. **Capsule Styling**:
   - Floating centered container: `fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none`.
   - Child capsule: `pointer-events-auto rounded-full bg-white/80 backdrop-blur-2xl border border-black/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]`.
2. **Theme Controls**:
   - Dark mode toggle elements (Sun/Moon icons) MUST be completely removed or disabled.
   - The capsule MUST render strictly in unimode daylight styling regardless of device preferences.
3. **Micro-Indicators**:
   - On hover or route active state, an abstract geometric micro-indicator (Sindhi Kashikari 8-point star or Kashmiri jali diamond) renders smoothly under the link.
4. **Mobile Drawer**:
   - On viewports < 768px, shows a tactile pill with brand mark and minimal trigger.
   - When opened, expands into a centered frosted quartz modal card with clean vertical navigation links and social triggers, locking page scroll smoothly via Lenis.

---

## 2. Component Contract: `Hero`

**File**: `components/sections/Hero.tsx`  
**Role**: Primary landing stage uniting monolithic Cupertino spatial balance with natural science geometry and regional cultural lineaments.

### Props Interface
```typescript
export interface HeroProps {
  className?: string;
}
```

### Behavior Contract
1. **Unimode Palette**:
   - All background layers, scrims, text nodes, and borders MUST use the Alabaster (`#FBFBF9`) and Frosted Quartz unimode tokens.
   - Dark theme class overrides (`dark:...`) in the Hero section MUST be eliminated or harmonized to unimode daylight contrast.
2. **Backdrop & Mathematical Geometry**:
   - Renders `CulturalGeometryCanvas`: An SVG canvas rendering hairline curves:
     - Logarithmic Fibonacci spiral & tangent lines.
     - Kashmiri Chinar leaf organic spline geometry.
     - Sindhi Ajrak geometric star lattice (rendered in faint 0.5px hairline with 0.08–0.15 opacity).
   - Daylight Prism Refraction: Radial daylight gradients centered around the focal axis with subtle cursor parallax.
3. **Content Architecture**:
   - Eyebrow / Taxonomy: Monospace micro-caption in Slate Dust (`#6B7280`).
   - Headline: Obsidian Ink (`#0F1218`), high-contrast modern typography.
   - Core Thesis: Architectural statement on engineering, systems design, and craftsmanship.
   - Primary Actions: Tactile capsule buttons (`rounded-full`) with subtle sheen and magnetic spring reaction.
   - Role Pillars: Three curated discipline capsules (e.g., Systems Architect, AI Systems, Full-Stack Craftsman) featuring interactive focus states and mathematical micro-details.
4. **Accessibility & Reduced Motion**:
   - When `prefers-reduced-motion: reduce` is detected, all cursor springs, light sweeps, and entrance translations are bypassed in favor of instantaneous, crisp static rendering.
   - 100% of text elements maintain WCAG AA contrast against the alabaster base.

---

## 3. Component Contract: `CulturalGeometryCanvas`

**File**: `components/ui/CulturalGeometryCanvas.tsx` (Internal Sub-component)  
**Role**: Pure SVG vector layer rendering mathematical lines and regional craft geometry.

### Props Interface
```typescript
export interface CulturalGeometryCanvasProps {
  className?: string;
  showFibonacci?: boolean; // default: true
  showSindhiLattice?: boolean; // default: true
  showKashmiriCurve?: boolean; // default: true
}
```

