# Product Requirements Document (PRD) — Phase 024: Curated Visual Exhibition & Dual-View Archive (`/projects`)

**Document ID**: `DOABLES/024/PRD.md`  
**Phase**: 024  
**Target Milestone**: `/projects` Archive Overhaul — Dual-Fume Header, Flagship Diptych, GSAP Exhibition Grid & Swiss Index Ledger View  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 27, 2026  

---

## 1. Executive Summary

Phase 024 elevates the dedicated `/projects` page ([ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx) and [CuratedProjectGallery.tsx](file:///e:/Projects/portsite1/components/projects/CuratedProjectGallery.tsx)) from a repetitive 10-row vertical list into a **curated architectural exhibition**. It unifies `/projects` with the portfolio's evolved visual system: dual corner fumes in the header (zero top/bottom gap), a **Flagship Editorial Diptych** highlighting the top 2 builds (`Aperture`, `StockEase`), a **GSAP-elevated 3-column Exhibition Wall** with grounded bottom-right red fumes and outcome-first footers, and a **`GALLERY` / `INDEX` dual-view toggle** featuring a sticky live-preview Swiss specification ledger.

---

## 2. Problem Statement & User Value

1. **Visual Monotony**: 10 identical stacked `ZigZagProjectCard` rows create a long, repetitive scroll where flagship systems (`Aperture`, `StockEase`) receive the exact same visual weight as smaller builds.
2. **Header Discontinuity**: Unlike `/services` (`PavilionHeader.tsx`), `ProjectGalleryHeader.tsx` lacks the signature top-right and bottom-left Vermilion corner fumes and has extra bottom padding below its filter bar.
3. **Single Browsing Mode**: Technical recruiters often want a fast scannable index table (`INDEX`) with live hover previews, while design-focused visitors prefer a visual exhibition grid (`GALLERY`).

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Dual-Fume Zero-Gap Header** | Upgrade `ProjectGalleryHeader.tsx` to `overflow-hidden pb-0` with top-right and bottom-left radiating Vermilion corner fumes, flush category filter triggers, and a `0px` **`GALLERY` / `INDEX`** view switcher. |
| **FR-02** | **Flagship Editorial Diptych (`All` + `GALLERY`)** | Pin the first 2 flagship systems (`Aperture`, `StockEase Dashboard`) in a wide `lg:grid-cols-2` diptych with unobstructed `16:10` covers, verified 2-metric strips, grounded bottom-right red fumes, and GSAP hover elevation + image parallax zoom. |
| **FR-03** | **GSAP Curated Exhibition Wall (`GALLERY`)** | Render the remaining 8 systems (or all filtered systems) in a `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5` wall with alternating red/white `1px` frames, GSAP hover elevation (`y: -6`, `scale: 1.02`, sibling spotlight dimming `0.55`), `1px` top Vermilion scan-rule draw, outcome metric readout, inline `Geist Mono` stack, and grounded bottom-right red fume. |
| **FR-04** | **Swiss Index Ledger with Sticky Preview (`INDEX`)** | Switching to `INDEX` renders a 12-column split: Left (`7 cols`) compact 1-line selectable rows (`01`, Title, Category · Year, `↗`) with active `2px` Vermilion left border; Right (`5 cols`) sticky Carbon Obsidian preview plate with live `16:10` cover, metrics, grounded bottom-right red fume, and `Case Study →` / `Live ↗` CTAs. |
| **FR-05** | **Empty State & Filter Continuity** | Filtering works identically across both `GALLERY` and `INDEX` modes, resetting active hover/index state cleanly when changing categories. |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/projects/ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx) — Dual corner fumes, zero bottom gap, flush category bar, and `GALLERY` / `INDEX` view switcher.
- [components/projects/CuratedProjectGallery.tsx](file:///e:/Projects/portsite1/components/projects/CuratedProjectGallery.tsx) — Flagship Diptych, GSAP-animated 3-column Exhibition Wall, and `INDEX` ledger with sticky Carbon Obsidian specimen preview.

### Out-of-Scope
- Modifying [lib/case-studies.ts](file:///e:/Projects/portsite1/lib/case-studies.ts) or individual `/projects/[slug]` pages.

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | `Space Grotesk` (H1/H2/H3), `Geist Sans` (concise taglines/summaries), `Geist Mono` (`11px` coordinates, filters, metrics, inline stacks). Zero `font-serif`, zero `< 11px` text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) across all cards, toggles, covers, and CTAs. |
| **3. 3-Token Matte Palette** | `#0A0A0B`, `#121316`, `#F4F3EF`, `#8A8A8E`, `#E63216`, `1px` hairlines. |
| **4. Zero Decorative Icons** | Zero Lucide icons or emojis. Functional arrows (`→`, `↗`) only. |

---

## 6. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000/projects` returns HTTP `200` with zero runtime/hydration errors.
3. **Interactive Verification**:
   - Header fumes reach top-right and bottom-left edges with zero gap.
   - `GALLERY` mode shows the Flagship Diptych + 3-column GSAP exhibition wall with smooth hover elevation & inner shiftings.
   - `INDEX` mode shows the 12-column ledger + sticky live preview plate updating instantaneously on hover/click.
