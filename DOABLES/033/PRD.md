# Product Requirements Document (PRD) — Phase 033: Education & Credentials GSAP Choreography (`Education.tsx` & `Credentials.tsx`)

**Document ID**: `DOABLES/033/PRD.md`  
**Phase**: 033  
**Target Milestone**: Staggered Coursework Matrix & Chronology Reveals (`Education.tsx`) + GSAP Specimen Switch Choreography (`Credentials.tsx`)  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: December 2, 2026  

---

## 1. Executive Summary

Phase 033 brings the `/about` dossier sections — [Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx) and [Credentials.tsx](file:///e:/Projects/portsite1/components/sections/Credentials.tsx) — into full kinetic parity with `Manifesto.tsx`, `Hero.tsx`, and `Capabilities.tsx`. The 3×3 CS coursework grid and 2017–2026 chronology table gain staggered `ScrollTrigger` entrances and tactile GSAP hover feedback, while the sticky Carbon Obsidian credential inspection plate gains a crisp GSAP specimen cross-reveal, top Vermilion scan-rule sweep, and 90° registration crosshair pulse on every row switch.

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Coursework 3×3 Matrix Stagger & Hover Spotlight (`Education.tsx`)** | On scroll entry (`start: "top 86%"`, `once: true`), the 9 coursework plates stagger in (`y: 16 → 0`, `stagger: 0.045`, `0.5s`). Hovering any plate sweeps a `2px` top Vermilion scan-rule (`scaleX: 0 → 1`), blooms its grounded bottom-right fume (`0.42 → 1`), and lifts its inner label (`y: -2px`) while keeping the flush `1px` grid intact. |
| **FR-02** | **Chronology Row Stagger & Left Datum Bar (`Education.tsx`)** | The 2017–2026 trajectory rows stagger in via `ScrollTrigger` (`y: 18 → 0`, `stagger: 0.09`, `0.55s`) and highlight the hovered row with a `2px` left Vermilion datum bar (`scaleY: 0 → 1`). |
| **FR-03** | **Specimen Switch Cross-Reveal (`Credentials.tsx`)** | Switching `activeIdx` across the 11 credential rows triggers a fast staggered reveal (`y: 8 → 0`, `opacity: 0 → 1`, `stagger: 0.04`, `0.32s`, `power3.out`) on `[data-cred-swap]` nodes, a top `2px` Vermilion scan-rule sweep (`0 → 1`), a grounded bottom-right fume pulse, and a `90°` registration crosshair rotation. |
| **FR-04** | **Sticky Integrity & Tailwind v4 Safety** | Zero transforms applied to the `lg:sticky lg:top-20` wrapper in `Credentials.tsx`. Zero Tailwind `scale-*` or `opacity-*` classes on GSAP-owned elements (`gsap.set` inside `gsap.context` owns all initial states). |

---

## 3. In-Scope & Out-of-Scope

- **In Scope**:
  - [components/sections/Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx)
  - [components/sections/Credentials.tsx](file:///e:/Projects/portsite1/components/sections/Credentials.tsx)
- **Out of Scope**:
  - Services Pavilions (`#4`) and Connect (`#5`) animations (subsequent phases).
