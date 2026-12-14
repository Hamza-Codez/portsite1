# Product Requirements Document (PRD) — Phase 023: Single-Viewport Architectural Project Gallery Wall (`Projects.tsx`)

**Document ID**: `DOABLES/023/PRD.md`  
**Phase**: 023  
**Target Milestone**: Homepage Scene III (`Projects.tsx`) Zero-Side-Scroll `100dvh` 10-Project Gallery Wall with GSAP Hover Elevations & Inner Shiftings  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 27, 2026  

---

## 1. Executive Summary

Phase 023 completely eliminates the `300vh` sticky horizontal side-scroll rail in **Scene III: Selected Systems** ([components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx)) and replaces it with a **Single-Viewport (`100dvh`) Swiss Architectural Gallery Wall**. All **10 projects** in [lib/case-studies.ts](file:///e:/Projects/portsite1/lib/case-studies.ts) are presented simultaneously inside one exact screen-height exhibition wall (`5×2` desktop grid), eliminating scroll fatigue while elevating the showcase into a kinetic, museum-grade interactive wall powered by **GSAP hover elevations and 4-layer inner shiftings**.

---

## 2. Problem Statement & Design Objectives

1. **Horizontal Scroll-Jacking Fatigue**: Requiring 3 full screens (`300vh`) of vertical scrolling to scrub sideways through 10 cards creates friction and hides projects behind a slow rail.
2. **Simultaneous Exhibition Visibility**: Visitors and recruiters should be able to scan all 10 production systems at a glance within **one screen height (`lg:h-[100dvh]`)**, filter by category instantaneously, and inspect any work with zero scroll drag.
3. **Tactile Kinetic Presence**: Hovering any frame must feel physically architectural — elevating the tile off the wall while shifting its internal layers (cover aperture parallax, top Vermilion scan-rule, title/index shift + action reveal, and bottom-right Vermilion corner fume) and softly dimming neighboring frames into a gallery spotlight.

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Zero Side-Scroll — Exact `100dvh` Desktop Wall** | On desktop (`lg:`), `section#projects` locks cleanly to `lg:h-[100dvh] lg:max-h-[100dvh]` with zero horizontal scrollbars and zero `300vh` scroll-jacking. All 10 projects fit comfortably in a `lg:grid-cols-5 lg:grid-rows-2` exhibition grid inside `flex-1 min-h-0`. |
| **FR-02** | **Adaptive Category Filtering** | Retain inline category filters (`All (10)`, `AI & Agents`, `Full-Stack`, `Frontend`, `Academic`). When filtered to `≤ 5` items, the grid dynamically adapts columns (`grid-cols-2` / `grid-cols-3` / `grid-cols-4`) and collapses to `grid-rows-1` so filtered frames expand heroically to fill the wall. |
| **FR-03** | **Alternating Red & White `0px` Gallery Frames** | Maintain the constructivist red (`rgba(230,50,22,0.55)`) and paper-white (`rgba(244,243,239,0.18)`) `1px` perimeter frame cadence (`rounded-none`) on Carbon Obsidian (`#0A0A0B` / `#121316`). |
| **FR-04** | **GSAP On-Hover Planar Elevation & Spotlight** | Hovering a frame elevates it (`y: -8px`, `scale: 1.035`, `zIndex: 30`, `borderColor: #E63216`, `0.48s`, `power3.out`) while inactive neighbor frames recede subtly (`opacity: 0.42`, `scale: 0.985`, `0.45s`, `power2.out`). Leaving the wall restores all tiles smoothly. |
| **FR-05** | **4-Layer Inner Shiftings** | On hover of a frame, GSAP synchronously animates 4 internal layers (zero Tailwind v4 `scale-*` conflicts): (1) Cover image zooms & shifts (`scale: 1.08`, `y: -4px`), (2) Top `1px` Vermilion scan-rule draws `scaleX: 0 → 1`, (3) Index shifts right (`x: +5px`), title glides up (`y: -3px`), and action strip (`Case Study ↗`) slides up cleanly, (4) Grounded bottom-right Vermilion corner fume blooms (`opacity: 0 → 1` at `100% 100%`). |
| **FR-06** | **Live Bottom Inspection Datum Bar** | A slim `36px` bottom bar displays the currently hovered project's full tagline, inline `Geist Mono` tech stack, and year in real time (defaulting to `HOVER A FRAME TO INSPECT` + `Full Archive (10) →` when idle). |
| **FR-07** | **Responsive Mobile / Tablet Wall** | Below `lg` (`< 1024px`), render as a clean `h-auto` vertical `grid-cols-1 sm:grid-cols-2 gap-4` wall — eliminating horizontal touch-drag on mobile too. |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx) — Full architectural replacement of the `300vh` horizontal rail with the `100dvh` 10-project Gallery Wall, GSAP hover elevations, 4-layer inner shiftings, adaptive category grid, and live bottom inspection bar.

### Out-of-Scope
- Modifying project data in [lib/case-studies.ts](file:///e:/Projects/portsite1/lib/case-studies.ts) or individual `/projects/[slug]` pages.
- Modifying `/projects` archive page.

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | `Space Grotesk` (H2/H3), `Geist Sans` (live ticker tagline), `Geist Mono` (`11px` coordinates, category filters, inline stack strings). Zero `font-serif`, zero `< 11px` text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) strictly enforced across all 10 frames, image apertures, and filter triggers. Zero drop shadows. |
| **3. 3-Token Matte Palette** | Void `#0A0A0B` / `#121316`, Paper `#F4F3EF` / `#8A8A8E`, Vermilion `#E63216`, `1px` hairlines. |
| **4. Unobstructed Covers** | Clean `0px` rectangular image plates with zero fake window chrome, zero floating stack stickers over imagery. |
| **5. Zero Decorative Icons** | Zero Lucide icons or emojis. Functional arrows (`→`, `↗`) only. |
| **6. Fixed Nav Clearance** | Top clearance (`pt-20 sm:pt-24 lg:pt-20`) maintained below the fixed `56px` navigation bar. |

---

## 6. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000` returns HTTP `200` with zero runtime/hydration warnings.
3. **Viewport & Motion Verification**:
   - On desktop (`≥ 1024px`), all 10 projects fit cleanly inside **one single `100dvh` screen** with zero vertical clipping and zero horizontal scroll.
   - Hovering any tile elevates it smoothly, shifts all 4 inner layers, dims neighbors, and updates the live bottom inspection datum bar.
   - Category filtering smoothly switches grid proportions without orphan gaps.
