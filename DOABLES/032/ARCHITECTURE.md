# Architecture Specification — Phase 032: Hero Load Choreography (`Hero.tsx`)

**Document ID**: `DOABLES/032/ARCHITECTURE.md`  
**Phase**: 032  
**Reference PRD**: [DOABLES/032/PRD.md](file:///e:/Projects/portsite1/DOABLES/032/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Isolated Entrance vs. Scrubbed Parallax Architecture

```mermaid
flowchart LR
    HeroSection["<section id='home'>"] --> OuterParallax["Outer Refs: leftWordRef / rightWordRef / portraitRef (ScrollTrigger scrub: 0.6)"]
    OuterParallax --> InnerEntrance["Inner Nodes: HAMZA <span> / AHMAD <span> (Load Timeline x: ±28 -> 0)"]
    HeroSection --> UpperMeta["[data-hero-meta] & [data-hero-cta] (Staggered Entrance)"]
    HeroSection --> LowerCols["3 Discipline Columns (Staggered Entrance + Hover 2px Vermilion Scan-Rule)"]
```

---

## 2. Timeline Choreography (`gsap.timeline`)

| Offset | Target | Animation | Duration / Ease |
| :--- | :--- | :--- | :--- |
| `0.00s` | Top Perimeter `[data-hero-meta]` | `y: -8 → 0`, `opacity: 0 → 1` | `0.42s` / `power2.out` |
| `0.04s` | `HAMZA` inner `<span>` | `x: 28 → 0`, `opacity: 0 → 1` | `0.68s` / `power3.out` |
| `0.04s` | `AHMAD` inner `<span>` | `x: -28 → 0`, `opacity: 0 → 1` | `0.68s` / `power3.out` |
| `0.22s` | Thesis & CTAs `[data-hero-cta]` | `y: 14 → 0`, `opacity: 0 → 1`, `stagger: 0.08` | `0.52s` / `power3.out` |
| `0.32s` | Lower 3 Columns `[data-hero-col]` | `y: 16 → 0`, `opacity: 0 → 1`, `stagger: 0.09` | `0.55s` / `power3.out` |

---

## 3. Verification Plan

1. `npx tsc --noEmit` — zero TypeScript errors.
2. Manual visual check on `http://localhost:3000/`:
   - Hard-refresh (`Ctrl+Shift+R`) and verify `HAMZA` / `AHMAD` emerge cleanly outward from behind the cutout portrait without hiding the portrait (LCP preserved).
   - Scroll down immediately and verify the `ScrollTrigger` scrubbed parallax (`x: ±24, y: 28` & portrait `y: -18`) runs with zero jitter or jump.
   - Hover across the 3 lower Carbon Obsidian discipline columns and verify the `2px` top Vermilion scan-rule sweeps left-to-right cleanly.
