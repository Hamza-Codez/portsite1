# Product Requirements Document (PRD) — Phase 020: Scene II Systems Manifesto Carbon Pillar Plates

**Document ID**: `DOABLES/020/PRD.md`  
**Phase**: 020  
**Target Milestone**: Homepage Scene II (`Manifesto.tsx`) Carbon Obsidian Pillar Plates, Grounded Red Corner Fumes & Pure-CSS Drafting Artifacts  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 26, 2026  

---

## 1. Executive Summary

Phase 020 elevates **Scene II: Systems Manifesto** ([components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx)) on the Homepage by transforming its 3 engineering pillars (`01 / SPECIFICATION`, `02 / DETERMINISM`, `03 / EXECUTION`) from flat white-on-white columns into high-contrast **Carbon Obsidian (`#0A0A0B`) architectural plates** anchored with grounded bottom-right Vermilion (`#E63216`) corner fumes and restrained pure-CSS Swiss drafting artifacts.

The iconic Swiss Paper White (`#F4F3EF`) outer canvas, Reference 2 stepped display statement (*"Engineering built to survive year two..."*), narrow offset hanging prose column, and bottom perimeter anchors remain untouched, preserving the exact editorial cadence while unifying Scene II with the visual rhythm established in Scene IV (`Capabilities.tsx`), Scene VI (`Credentials.tsx`), and Services Domains 02 & 04.

---

## 2. Problem Statement & User Value

1. **Tonal Flatness on Paper Canvas**: Sitting directly between the dark Hero lower plane (`#0A0A0B`) and the dark Constructivist Projects wall (`#0A0A0B`), the current 3 pillars in Scene II lack high-contrast planar weight, making the engineering principles read like secondary footnotes rather than foundational pillars.
2. **Design System Continuity**: Across the portfolio, every Paper White (`#F4F3EF`) section now pairs with **Carbon Obsidian (`#0A0A0B`) inner plates + grounded bottom-right red corner fumes + pure-CSS `1px` drafting marks**. Upgrading Scene II completes this visual thread from the very first scroll after the Hero.

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Preserve Stepped Editorial Header** | Retain the `#F4F3EF` section canvas, top perimeter coordinates (`02 / PRINCIPLES`), stepped `Space Grotesk` H2, offset hanging prose (`lg:col-start-7 lg:col-span-5`), and bottom perimeter anchors (`SPECIFICATION · DETERMINISM · ARCHITECTURE · EXECUTION`). |
| **FR-02** | **3-Column Carbon Obsidian Pillar Ledger** | Render `PILLARS` inside a unified `bg-[#0A0A0B] text-[#F4F3EF]` 3-column grid with `1px` outer border (`rgba(10,10,11,0.2)`) and `1px` internal hairline dividers (`divide-y md:divide-y-0 md:divide-x divide-[rgba(244,243,239,0.14)]`), strictly `rounded-none`. |
| **FR-03** | **Grounded Bottom-Right Red Corner Fume** | Each pillar `<article>` uses `relative overflow-hidden` and renders a Full-Bleed Inset fume (`absolute inset-0` at `100% 100%`, `ellipse 240px 110px`) sticking flush to the bottom border with zero elevation gap. |
| **FR-04** | **Pure-CSS Swiss Drafting Artifacts** | Embed three restrained pure-CSS drafting marks per pillar: a top-right `1px` corner registration crosshair, a `1px` drafting circle reticle with a `2px` Vermilion datum dot beside each pillar coordinate, and a `1px` 3-segment architectural datum rule above the inline stack string. Zero decorative Lucide icons. |
| **FR-05** | **Inline Monospace Stack Ribbon** | Keep each pillar's stack string (`Zod · OpenAPI · TypeScript · SQL`, etc.) as plain `11px` `Geist Mono` text in `#8A8A8E` / `#F4F3EF/75` with zero pill borders. |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx) — 3-column Carbon Obsidian pillar ledger, grounded bottom-right Vermilion corner fumes, and pure-CSS Swiss drafting artifacts.

### Out-of-Scope
- Changes to the stepped title typography (`stepped-title` in `app/globals.css`), hanging prose copy, or pillar content copy.
- Addition of interactive state or animations (Scene II remains a fast, zero-JS-overhead static architectural statement).

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | Display: `Space Grotesk` (H2/H3). Prose: `Geist Sans` (`text-sm`–`text-base`, `leading-[1.55]`, `max-w-[34ch]`–`38ch`). Coordinates: `Geist Mono` (`11px`, uppercase, `tracking-[0.08em]`). Zero `font-serif`, zero `< 11px` text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) strictly enforced across the 3-column ledger and all pillars (`rounded-full` used exclusively for the `1px` drafting circle reticle per Rule 2). |
| **3. 3-Token Matte Palette** | Outer canvas `#F4F3EF`, inner plates `#0A0A0B`, accent `#E63216`, hairlines `rgba(10,10,11,0.14)` / `rgba(244,243,239,0.14)`. Zero `backdrop-blur` or multi-hue accents. |
| **4. Zero Decorative Icons** | Zero Lucide icons or emojis. Pure-CSS `1px` drafting geometry only. |

---

## 6. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000` returns HTTP `200` with zero runtime/hydration errors.
3. **Visual Inspection**:
   - The 3 Carbon Obsidian pillars sit cleanly on `#F4F3EF` with sharp `1px` internal dividers.
   - Bottom-right red corner fumes adhere flush to the bottom border of each pillar with zero elevation gap.
   - Mobile (`< 768px`) stacks the 3 pillars cleanly with `divide-y` hairlines.
