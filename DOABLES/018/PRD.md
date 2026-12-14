# Product Requirements Document (PRD) — Phase 018: Scene IV Capabilities Accordion Specimen Plates

**Document ID**: `DOABLES/018/PRD.md`  
**Phase**: 018  
**Target Milestone**: Homepage Scene IV (`Capabilities.tsx`) High-Contrast Carbon Spec Plates & Grounded Corner Fume Unification  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 26, 2026  

---

## 1. Executive Summary

Phase 018 refines **Scene IV: Core Systems & Stack** ([components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx)) on the Homepage so its interactive `01–04` accordion rows visually harmonize with the high-contrast **Paper White (`#F4F3EF`) + Carbon Obsidian (`#0A0A0B`) + Grounded Vermilion Corner Fume** design language established across Services (`FullStackPavilion`, `CodeAuditPavilion`), About (`Education`), and Credentials (`Credentials`).

Currently, expanding a discipline row (`01` through `04`) reveals a low-contrast `#EAE9E4` muted grey band that blends into the `#F4F3EF` paper canvas and lacks an active datum indicator. Phase 018 upgrades the expanded disclosure into a sharp, full-bleed **Carbon Obsidian (`#0A0A0B`) 3-column specimen plate** with `1px` internal hairlines, a grounded bottom-right `#E63216` Vermilion corner fume anchored flush to the bottom border, a `2px` Vermilion active left datum bar on the expanded row, and a crisp `0px` action trigger linking directly to the primary proof system.

---

## 2. Problem Statement & User Value

1. **Weak Visual Contrast on Expansion**: The existing `#EAE9E4` expanded sub-row provides minimal tonal separation from `#F4F3EF`, reducing perceived depth and scannability when visitors inspect engineering rigor.
2. **Design Language Discontinuity**: Domains 02 & 04 on `/services` and Scene VI (`Credentials.tsx`) establish a signature rule on Paper White sections: *inner inspection plates are Dark Carbon Black (`#0A0A0B`) with grounded bottom-right red corner fumes*. Scene IV currently breaks this rhythm.
3. **Unclear Active Row Anchoring**: When an accordion row is open, there is no left-edge datum bar anchoring the active discipline to its expanded specification sheet.

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Carbon Obsidian Expanded Spec Plate** | Expanding any discipline (`01–04`) renders a full-width `bg-[#0A0A0B] text-[#F4F3EF]` specimen plate with `rounded-none` geometry and `1px` hairline column dividers (`rgba(244,243,239,0.14)`). |
| **FR-02** | **Grounded Bottom-Right Red Corner Fume** | Each expanded spec plate renders an `absolute inset-0 pointer-events-none select-none z-0` radial fume anchored at `100% 100%` (`ellipse 340px 120px`), sticking flush to the bottom border with zero elevation gap. |
| **FR-03** | **Active Row Vermilion Datum Indicator** | The currently expanded row displays a `2px` left Vermilion border (`border-l-2 border-l-[#E63216]`) and highlights the `SPEC −` trigger in `#E63216`. Collapsed rows use `border-l-2 border-l-transparent` to prevent horizontal layout shift. |
| **FR-04** | **3-Column Specification Ledger** | Inside the Carbon plate (`relative z-10`), render 3 hairline-divided columns: `01 // ARCHITECTURE FOCUS`, `02 // VERIFICATION STANDARD`, and `03 // PRIMARY PROOF SYSTEM` with a `0px` `#E63216` CTA (`Inspect {proofLabel} ↗`). |
| **FR-05** | **Accessible Keyboard & ARIA Controls** | Preserve semantic `<button type="button">` with `aria-expanded={isExpanded}`, `aria-controls`, and `cursor-pointer` for deterministic toggling without hydration mismatches. |
| **FR-06** | **Restrained CSS Architectural Artifacts** | Embed subtle, pure-CSS Swiss drafting artifacts inside the expanded Carbon plate: a `1px` top-right corner registration crosshair, a `1px` circular drafting reticle with a `2px` Vermilion center datum dot (permitted per `AGENTS.md` Rule 2), and a flat `1px` segmented datum bar in Column 3. Decorative Lucide icons are intentionally excluded to preserve Class-A Swiss restraint (`AGENTS.md` Rule 5). |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx) — Expanded specimen plate, grounded bottom-right corner fume, active row left border indicator, and CTA styling.

### Out-of-Scope
- Changes to the 4 discipline copy entries, stack arrays, or proof routes (`/projects/joycart`, `/projects/stockease`, `/projects/aperture`, `/services`).
- Changes to the baseline-clipped monumental index typography (`01–04`) or `app/globals.css` tokens.

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | Display: `Space Grotesk` (H2/H3). Prose: `Geist Sans` (`text-sm`, `leading-[1.55]`, `max-w-[36ch]`). Coordinates: `Geist Mono` (`11px`, uppercase, `tracking-[0.08em]`). Zero `font-serif`, zero `< 11px` text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) strictly enforced across the row, spec plate, and CTA button. Zero box-inside-a-box nesting. |
| **3. 3-Token Matte Palette** | Outer canvas `#F4F3EF`, inner spec plate `#0A0A0B`, accent `#E63216`, hairlines `rgba(10,10,11,0.14)` / `rgba(244,243,239,0.14)`. Zero `backdrop-blur` or multi-hue Tailwind accents. |
| **4. Inline Coordinates** | Tech stacks remain plain inline middle-dot `Geist Mono` strings (`React 19 · Next.js 16 · TypeScript · Tailwind CSS`). |
| **5. Zero Decorative Icons** | Zero Lucide icons or emojis. Functional markers (`+`, `−`, `→`, `↗`) only. |

---

## 6. Verification Criteria

1. **TypeScript Check**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000` returns HTTP `200` with zero runtime/hydration errors.
3. **Visual Inspection**:
   - All 4 rows toggle smoothly between collapsed and expanded states without horizontal shift.
   - Expanded Carbon Black spec plate shows crisp text contrast (`z-10`) over the grounded bottom-right red fume (`z-0`), with the fume flush against the bottom hairline rule.
   - Mobile (`< 768px`) stacks the 3 spec columns cleanly with `divide-y` hairlines.
