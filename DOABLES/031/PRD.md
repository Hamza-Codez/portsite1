# Product Requirements Document (PRD) — Phase 031: Manifesto Pillars GSAP Spotlight & Entrance Choreography (`Manifesto.tsx`)

**Document ID**: `DOABLES/031/PRD.md`  
**Phase**: 031  
**Target Milestone**: Interactive 5-Layer GSAP Pillar Spotlight, Sibling Focus Dimming & Staggered ScrollTrigger Entrance on `#manifesto`  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: December 2, 2026  

---

## 1. Executive Summary

Phase 031 elevates the 3-column Carbon Obsidian pillar ledger in [components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx) from static editorial plates to a responsive, tactile Swiss Architectural showcase matching `About.tsx`, `Capabilities.tsx`, and `AdjacentProjectRail.tsx`. Hovering any pillar orchestrates 5 synchronized GPU-accelerated GSAP layers (top `2px` Vermilion scan-rule, grounded bottom-right fume bloom, 90° registration crosshair rotation, inner content micro-lift, and bottom Vermilion datum dash extension) while softly attenuating unselected sibling pillars.

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **5-Layer GSAP Pillar Hover Spotlight** | Hovering any pillar animates: (1) top `2px` Vermilion scan-rule `scaleX: 0 → 1`, (2) grounded bottom-right fume `opacity: 0.42 → 1, scale: 0.94 → 1.02`, (3) top-right registration crosshair `rotation: 0 → 90deg, opacity: 0.35 → 0.95`, (4) inner content lift `y: 0 → -3px`, and (5) bottom Vermilion datum dash `scaleX: 1 → 1.75`. |
| **FR-02** | **Sibling Focus Attenuation** | While one pillar is hovered, the other two pillars softly dim (`content opacity: 0.72`, `fume opacity: 0.25`) and restore cleanly to `1` / `0.42` on `onMouseLeave`. |
| **FR-03** | **Razor-Sharp Unified Grid Integrity** | Micro-lift is applied strictly to the inner content wrapper (`z-10`), preserving the flush `divide-x` 3-column Carbon Obsidian hairline grid with zero border separation. |
| **FR-04** | **Staggered `ScrollTrigger` Pillar & Anchor Reveal** | On scroll entry (`start: "top 82%"`, `once: true`), the 3 pillar content blocks stagger in (`y: 18 → 0`, `stagger: 0.1`, `0.6s`, `power3.out`) followed by the 4 bottom perimeter anchors (`stagger: 0.05`, `0.45s`). |
| **FR-05** | **Strict Tailwind v4 + `AGENTS.md` Compliance** | Zero Tailwind `scale-*` or `opacity-*` utility classes on GSAP-animated refs (all initial values owned by `gsap.set` inside `gsap.context`). Strict `0px` planes, 3 font roles, pure `#FFFFFF` on dark, zero decorative icons or emojis. |

---

## 3. In-Scope & Out-of-Scope

- **In Scope**:
  - [components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx)
- **Out of Scope**:
  - Hero, Education, Credentials, Services Pavilions, and Connect animations (planned as separate phases if requested).
