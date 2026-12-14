# Product Requirements Document (PRD) — Phase 027: Case Study Detail Polish (`CaseStudyHeader.tsx` & `AdjacentProjectRail.tsx`)

**Document ID**: `DOABLES/027/PRD.md`  
**Phase**: 027  
**Target Milestone**: `/projects/[slug]` Detail Header & Bottom Traversal Rail Unification with Grounded Corner Fumes, Drafting Marks & GSAP Motion  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 29, 2026  

---

## 1. Executive Summary

Phase 027 brings all 10 individual case study detail pages (`/projects/[slug]`) — specifically [CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx) and [AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx) — into full visual and kinetic parity with `/projects`, `/services`, and `/writing`. It adds a top-right Vermilion header fume, grounded bottom-right Vermilion corner fumes on every metric card, GSAP entrance choreography (replacing the Windows-bypassed Framer Motion `useReducedMotion` check), and GSAP hover elevations + grounded fumes on the bottom `PREVIOUS / NEXT EXHIBIT` traversal rail and Direct Engagement CTA plate.

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Header Top-Right Fume & Drafting Reticle** | `CaseStudyHeader.tsx` renders a subtle top-right Vermilion corner fume (`overflow-hidden`), a `1px` Swiss drafting circle reticle beside `EXHIBIT // {year}`, and pure `#FFFFFF` high-contrast metadata. |
| **FR-02** | **Grounded Fumes on Metric Ledger Cards** | Each card in `study.metrics` renders `relative bg-[#0A0A0B] overflow-hidden` with a grounded bottom-right Vermilion corner fume (`ellipse 180px 85px at 100% 100%`) and `relative z-10` content. |
| **FR-03** | **GSAP Header Entrance Choreography** | Replace Framer Motion `useReducedMotion` wrappers with a clean GSAP staggered entrance (`gsap.context`, `y: 12 → 0`, `opacity: 0 → 1`, `stagger: 0.06`, `0.5s`, `power3.out`). |
| **FR-04** | **GSAP Hover Elevations on Adjacent Traversal Cards** | `PREVIOUS EXHIBIT` and `NEXT EXHIBIT` cards in `AdjacentProjectRail.tsx` feature grounded bottom-right Vermilion corner fumes, `1px` top Vermilion scan-rules, and Tailwind v4-safe GSAP hover elevations (`y: -4`, fume bloom `0.35 → 1`, directional arrow shift `±5px`). |
| **FR-05** | **Grounded Fume & Crosshair on Direct Engagement CTA** | The bottom Direct Engagement card renders a grounded bottom-right Vermilion corner fume (`ellipse 320px 130px at 100% 100%`), a top-right `1px` registration crosshair, and a `1px` drafting circle reticle beside `DIRECT ENGAGEMENT`. |

---

## 3. In-Scope & Out-of-Scope

### In-Scope
- [components/projects/CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx)
- [components/projects/AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx)

### Out-of-Scope
- Changes to case study copy in [lib/case-studies.ts](file:///e:/Projects/portsite1/lib/case-studies.ts), 3D stages, or `ArchitectureDiagram.tsx`.

---

## 4. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Visual & Motion Check**: Inspect `/projects/aperture` and `/projects/stockease` — header top-right fume, grounded fumes on metric cards, smooth GSAP hover elevation on Previous/Next cards, and grounded fume on Direct Engagement CTA.
