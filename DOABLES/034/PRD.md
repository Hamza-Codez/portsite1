# Product Requirements Document (PRD) — Phase 034: Services Pavilions Deliverable Ledger GSAP Choreography (`/services`)

**Document ID**: `DOABLES/034/PRD.md`  
**Phase**: 034  
**Target Milestone**: Shared GSAP DeliverableLedger Component Across All 4 Service Pavilions (`AI Systems`, `Full-Stack`, `UI/UX Craft`, `Code Audit`)  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: December 2, 2026  

---

## 1. Executive Summary

Phase 034 brings all 4 service domain pavilions on `/services` into full kinetic parity with `Manifesto.tsx`, `Education.tsx`, and `Capabilities.tsx`. Rather than duplicating GSAP timelines across 4 files, it introduces a single reusable [components/services/DeliverableLedger.tsx](file:///e:/Projects/portsite1/components/services/DeliverableLedger.tsx) client component wired into `AISystemsPavilion.tsx`, `FullStackPavilion.tsx`, `UIUXCraftPavilion.tsx`, and `CodeAuditPavilion.tsx` with staggered `ScrollTrigger` entrances, a 4-layer Tailwind v4-safe GSAP hover spotlight, sibling attenuation, and Role-B `14px–15px` prose compliance.

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Reusable `DeliverableLedger.tsx` Component** | Accept `deliverables` and `surface` (`"obsidian"` `#0A0A0B` for light sections, `"elevated"` `#121316` for dark sections) and render the 3-stage delivery package ledger cleanly across all 4 pavilions. |
| **FR-02** | **Staggered `ScrollTrigger` Stage Reveal** | On scroll entry (`start: "top 85%"`, `once: true`), the 3 deliverable stages stagger in (`y: 18 → 0`, `opacity: 0.001 → 1`, `stagger: 0.09`, `0.55s`, `power3.out`). |
| **FR-03** | **4-Layer GSAP Hover Spotlight & Sibling Attenuation** | Hovering any stage sweeps a `2px` left Vermilion datum bar (`scaleY: 0 → 1`), blooms the grounded bottom-right fume (`opacity: 0.45 → 1, scale: 0.94 → 1.03`), rotates the top-right `1px` registration crosshair `90°`, and glides the stage copy `x: +4px` while siblings dim softly (`opacity: 0.72`). |
| **FR-04** | **Role-B Prose & Tailwind v4 Compliance** | Upgrade deliverable prose from `text-[13px]` to `text-[14px] sm:text-[15px]` (`AGENTS.md` Role B). Zero Tailwind `scale-*` or `opacity-*` classes on GSAP-owned refs. |

---

## 3. In-Scope & Out-of-Scope

- **In Scope**:
  - `components/services/DeliverableLedger.tsx` (new)
  - `components/services/AISystemsPavilion.tsx`
  - `components/services/FullStackPavilion.tsx`
  - `components/services/UIUXCraftPavilion.tsx`
  - `components/services/CodeAuditPavilion.tsx`
- **Out of Scope**:
  - `ScopeEstimator.tsx`, `PavilionHeader.tsx`, and `Connect.tsx` (`#5`, next phase).
