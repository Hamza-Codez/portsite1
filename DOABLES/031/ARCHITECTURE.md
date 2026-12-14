# Architecture Specification — Phase 031: Manifesto Pillars GSAP Choreography

**Document ID**: `DOABLES/031/ARCHITECTURE.md`  
**Phase**: 031  
**Reference PRD**: [DOABLES/031/PRD.md](file:///e:/Projects/portsite1/DOABLES/031/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Per-Pillar GSAP Layer Stack (Tailwind v4-Safe)

```mermaid
flowchart TD
    Grid["3-Col Carbon Obsidian Ledger (onMouseLeave -> hoveredIdx = null)"] --> Pillar["<article> Pillar 0..2 (overflow-hidden, onMouseEnter -> hoveredIdx = i)"]
    Pillar --> Seam["Layer 1: Top 2px Vermilion Scan-Rule (scaleX: 0 -> 1)"]
    Pillar --> Fume["Layer 2: Grounded Bottom-Right Fume (opacity: 0.42 -> 1, scale: 0.94 -> 1.02)"]
    Pillar --> Crosshair["Layer 3: Top-Right 1px Crosshair (rotation: 0 -> 90, opacity: 0.35 -> 0.95)"]
    Pillar --> Content["Layer 4: Inner Content Wrapper (y: 0 -> -3, sibling opacity: 1 / 0.72)"]
    Pillar --> Dash["Layer 5: Bottom Vermilion Datum Dash (scaleX: 1 -> 1.75)"]
```

---

## 2. Motion Timing & Easing Matrix

| Layer | Idle State (`gsap.set`) | Active Hover (`gsap.to`) | Sibling Hover (`gsap.to`) | Duration / Ease |
| :--- | :--- | :--- | :--- | :--- |
| **Top Scan-Rule (`seamRef`)** | `scaleX: 0`, origin `left center` | `scaleX: 1` | `scaleX: 0` | `0.45s` / `power2.inOut` |
| **Grounded Fume (`fumeRef`)** | `opacity: 0.42, scale: 0.94`, origin `bottom right` | `opacity: 1, scale: 1.02` | `opacity: 0.24, scale: 0.92` | `0.5s` / `sine.out` |
| **Crosshair (`crosshairRef`)** | `opacity: 0.35, rotation: 0` | `opacity: 0.95, rotation: 90` | `opacity: 0.2, rotation: 0` | `0.45s` / `power3.out` |
| **Inner Content (`contentRef`)** | `y: 0, opacity: 1` | `y: -3, opacity: 1` | `y: 0, opacity: 0.72` | `0.38s` / `power3.out` |
| **Datum Dash (`dashRef`)** | `scaleX: 1`, origin `left center` | `scaleX: 1.75` | `scaleX: 1` | `0.4s` / `power3.out` |

---

## 3. Verification Plan

1. `npx tsc --noEmit` — zero TypeScript errors.
2. Manual visual check on `http://localhost:3000/#manifesto` — verify staggered scroll reveal, smooth hover spotlight across all 3 pillars, 90° crosshair rotation, sibling dimming, and clean settle on mouse leave.
