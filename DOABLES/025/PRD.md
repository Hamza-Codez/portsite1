# Product Requirements Document (PRD) — Phase 025: Writing Hub Dual-Fume Header & GSAP Essay Ledger (`WritingHub.tsx`)

**Document ID**: `DOABLES/025/PRD.md`  
**Phase**: 025  
**Target Milestone**: `/writing` Page Overhaul — Dual Corner-Fume Zero-Gap Header, Flush Track Filter Datum & GSAP Spotlight Essay Ledger  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 29, 2026  

---

## 1. Executive Summary

Phase 025 brings the **Writing Hub (`/writing`)** ([components/WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx)) into full visual and kinetic parity with `/services` (`PavilionHeader.tsx`) and `/projects` (`ProjectGalleryHeader.tsx` + `CuratedProjectGallery.tsx`). It introduces a full-bleed **dual corner-fume zero-gap header** (top-right and bottom-left Vermilion fumes with a flush track filter strip and live essay counter) paired with a **GSAP-choreographed Carbon Obsidian Essay Ledger** featuring animated `2px` Vermilion left datum bars, `1px` top scan-rules, sibling spotlight dimming, grounded bottom-right Vermilion corner fumes, and pure `#FFFFFF` high-contrast typography.

---

## 2. Problem Statement & User Value

1. **Header Discontinuity**: Both `/services` and `/projects` feature full-width dual corner-fume headers with flush bottom navigation/filter bars and zero dead padding. `/writing` currently renders a plain container block without header fumes or a flush datum bar.
2. **Flat Essay Cards**: The article rows currently rely on a simple border-color hover swap without the portfolio's signature grounded bottom-right red corner fumes or GSAP spotlight elevation.

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Dual-Fume Zero-Gap Header** | Render a full-width `<header className="relative w-full bg-[#0A0A0B] ... pt-20 sm:pt-24 lg:pt-24 pb-0 border-b overflow-hidden">` with radiating top-right and bottom-left Vermilion corner fumes (`rgba(230, 50, 22, 0.46) -> transparent`). |
| **FR-02** | **Flush Track Filter Datum Bar** | Display track filter buttons (`All`, `AI Systems`, `Full-Stack`, `UI/UX Craft`, `Perspectives`) with per-track article counts `(N)` and a right-aligned `SHOWING XX / XX` coordinate flush at the bottom of the header (`pb-0`). |
| **FR-03** | **GSAP Spotlight Essay Ledger** | Each essay row renders on `#0A0A0B` / `#121316` with Tailwind v4-safe GSAP hover choreography (zero Tailwind `scale-*`/`opacity-*` conflicts): `2px` Vermilion left datum bar (`scaleY: 0 → 1`), `1px` top Vermilion scan-rule (`scaleX: 0 → 1`), subtle lift (`y: -4`), sibling dim (`opacity: 0.55`), grounded bottom-right red fume bloom (`opacity: 0.35 → 1`), and `READ ESSAY →` kinetic shift (`x: +5px`). |
| **FR-04** | **Pure High-Contrast Typography** | All prose, metadata, dates, and track tags on dark surfaces use crisp pure white (`#FFFFFF`) paired with Vermilion (`#E63216`) accents — zero muted gray tokens. |
| **FR-05** | **Empty Filter State** | If a track filter yields 0 essays, display a clean `0px` Carbon Obsidian notice with a `Reset Filter` button. |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx) — Dual-fume zero-gap header, flush track filter datum bar with counts, and GSAP-choreographed essay ledger with grounded bottom-right corner fumes.

### Out-of-Scope
- Modifying essay content in [lib/articles.ts](file:///e:/Projects/portsite1/lib/articles.ts) or individual `/writing/[slug]` article pages.

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | `Space Grotesk` (H1/H2), `Geist Sans` (`text-[15px]`–`text-[18px]`, `leading-[1.55]`, `max-w-[58ch]`), `Geist Mono` (`11px` uppercase coordinates & track filters). Zero `font-serif`, zero `< 11px` text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) strictly enforced across header filters, essay plates, and empty state. |
| **3. 3-Token Matte Palette** | `#0A0A0B`, `#121316`, `#FFFFFF`, `#E63216`, `1px` structural hairlines. |
| **4. Zero Decorative Icons** | Zero Lucide icons or emojis. Functional directional arrow (`→`) only. |

---

## 6. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000/writing` returns HTTP `200` with zero runtime/hydration warnings.
3. **Visual & Motion Verification**:
   - Header corner fumes sit flush to top-right and bottom-left with zero dead vertical gaps.
   - Hovering any essay card smoothly spotlights it, draws the left/top Vermilion rules, blooms the grounded bottom-right fume, and reverses cleanly on leave.
