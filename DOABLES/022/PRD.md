# Product Requirements Document (PRD) — Phase 022: About Page 01 / Architecture Principles Carbon Plates & GSAP Spotlight

**Document ID**: `DOABLES/022/PRD.md`  
**Phase**: 022  
**Target Milestone**: About Page Section 01 (`About.tsx`) Carbon Obsidian Principle Plates, Grounded Red Corner Fumes & Subtle GSAP Hover Spotlight  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 26, 2026  

---

## 1. Executive Summary

Phase 022 elevates **01 / Architecture Principles** ([components/sections/About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx)) on the `/about` page by transforming its 3 engineering principles (`01 / ARCHITECTURE`, `02 / AI-NATIVE`, `03 / CRAFTSMANSHIP`) from flat white-on-white columns into high-contrast **Carbon Obsidian (`#0A0A0B`) architectural plates** anchored with grounded bottom-right Vermilion (`#E63216`) corner fumes, restrained pure-CSS Swiss drafting marks, and a subtle **GSAP hover spotlight** (sibling dimming + top Vermilion scan-rule draw + fume bloom).

This harmonizes Section 01 of `/about` directly with **02 / Academic Foundation** (`Education.tsx` — 9 coursework mini-boxes with bottom-right red fumes) directly below it, as well as **Scene II (`Manifesto.tsx`)** and **Scene IV (`Capabilities.tsx`)** on the Homepage.

---

## 2. Problem Statement & User Value

1. **Visual Disconnect on `/about`**: Immediately below `#about`, Section 02 (`Education.tsx`) and Section 03 (`Credentials.tsx`) feature dark Carbon Obsidian plates with grounded bottom-right Vermilion corner fumes. Section 01 (`About.tsx`) currently renders flat text on `#F4F3EF`, feeling visually lighter than the rest of the dossier.
2. **Static Interaction**: Adding a calm, GSAP-choreographed hover spotlight (sibling dimming, `1px` top Vermilion scan-rule draw, and fume bloom) gives each principle tactile weight without introducing layout shifts or clutter.

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Preserve Paper White Editorial Header** | Keep the `#F4F3EF` section canvas, `01 / ARCHITECTURE PRINCIPLES` eyebrow, `Engineering for the Long Term.` Space Grotesk H2, and `38ch` thesis prose. |
| **FR-02** | **3-Column Carbon Obsidian Principle Plate** | Render the 3 principles inside a unified `bg-[#0A0A0B] text-[#F4F3EF]` 3-column grid with `1px` outer border (`rgba(10,10,11,0.2)`) and `1px` internal hairline dividers (`divide-y md:divide-y-0 md:divide-x divide-[rgba(244,243,239,0.14)]`), strictly `rounded-none`. |
| **FR-03** | **Grounded Bottom-Right Red Corner Fume** | Each principle `<article>` renders a Full-Bleed Inset fume (`absolute inset-0` at `100% 100%`, `ellipse 240px 110px`) sticking flush to the bottom border at resting `opacity: 0.55`, blooming smoothly to `opacity: 1` on hover. |
| **FR-04** | **GSAP Hover Spotlight & Scan-Rule** | Hovering a principle softly dims inactive siblings (`opacity: 0.58`, `0.42s`, `power2.inOut`) and draws a `1px` Vermilion top scan-rule (`scaleX: 0 → 1`, GSAP-owned, zero Tailwind v4 `scale-x-0` conflict) with smooth reversal on leave. |
| **FR-05** | **Pure-CSS Drafting Marks & Inline Stack** | Display a `1px` Swiss drafting circle reticle (`w-3.5 h-3.5 rounded-full` + `2px` `#E63216` dot) beside each coordinate and a `1px` 3-segment datum rule above the plain inline `Geist Mono` token string (`Maintainable · Scalable · Observable`). Zero decorative Lucide icons. |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/sections/About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx) — 3-column Carbon Obsidian principle plates, grounded bottom-right Vermilion corner fumes, pure-CSS drafting marks, and GSAP hover spotlight choreography.

### Out-of-Scope
- Changes to principle copy (`PRINCIPLES` array) or other `/about` sections (`Education.tsx`, `Credentials.tsx`).

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | `Space Grotesk` (H2/H3), `Geist Sans` (`text-sm`–`text-base`, `leading-[1.55]`, `max-w-[36ch]`), `Geist Mono` (`11px`, uppercase, `tracking-[0.08em]`). Zero `font-serif`, zero `< 11px` micro-text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) strictly enforced (`rounded-full` used exclusively for the `1px` drafting circle reticle per Rule 2). |
| **3. 3-Token Matte Palette** | Outer canvas `#F4F3EF`, inner plate `#0A0A0B`, accent `#E63216`, `1px` hairlines. Zero `backdrop-blur` or multi-hue accents. |
| **4. Zero Decorative Icons** | Zero Lucide icons or emojis. Pure-CSS `1px` drafting geometry only. |

---

## 6. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000/about` returns HTTP `200` with zero runtime/hydration warnings.
3. **Visual Inspection**:
   - All 3 Carbon Obsidian principle plates contrast crisply on `#F4F3EF` with grounded bottom-right red corner fumes.
   - Hovering across `01` → `02` → `03` smoothly spotlights the active card, draws the top Vermilion scan-rule, blooms the corner fume, and reverses cleanly on leave.
