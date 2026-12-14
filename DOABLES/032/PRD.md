# Product Requirements Document (PRD) — Phase 032: Hero Load Choreography & Discipline Column Hover (`Hero.tsx`)

**Document ID**: `DOABLES/032/PRD.md`  
**Phase**: 032  
**Target Milestone**: Zero-Collision Hero Above-the-Fold Entrance Timeline & Interactive 3-Column Discipline Hover Spotlight  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: December 2, 2026  

---

## 1. Executive Summary

Phase 032 upgrades [components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx) with a crisp `0.85s` Swiss Editorial load sequence that works in complete harmony with the existing `ScrollTrigger` scrubbed parallax. Monumental `HAMZA` and `AHMAD` wordmarks emerge outward from behind the cutout portrait on isolated inner nodes (preventing transform collision with outer parallax containers), followed by a staggered reveal of the perimeter coordinates, thesis statement, CTAs, and the 3 lower Carbon Obsidian discipline columns—which also gain subtle Vermilion scan-rule hover feedback.

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Zero-Collision Split Transform Architecture** | Outer `leftWordRef`, `rightWordRef`, and `portraitRef` exclusively own `ScrollTrigger` scrubbed parallax. Inner `<span>` nodes (`HAMZA`, `AHMAD`) exclusively own the entrance timeline (`x: ±28 → 0`, `opacity: 0 → 1`, `0.68s`, `power3.out`), preventing any transform override if the user scrolls immediately on load. |
| **FR-02** | **LCP-Safe Cutout Portrait Entrance** | The priority `<Image>` cutout portrait remains immediately visible (`opacity: 1`, zero `opacity: 0` delay) with only a subtle `y: 10 → 0` settle (`0.55s`, `power3.out`) to preserve instant Largest Contentful Paint (LCP). |
| **FR-03** | **Staggered Upper Perimeter, Thesis & CTAs** | Top perimeter coordinates (`01 / SYSTEMS ARCHITECT`, `FAISALABAD · UTC+5`), editorial thesis, and `View Work` / `Contact` CTA buttons stagger in cleanly (`stagger: 0.07`, `0.5s`, `power3.out`). |
| **FR-04** | **Lower 3-Column Discipline Ledger Entrance & Hover** | The 3 Carbon Obsidian discipline columns stagger in (`y: 16 → 0`, `opacity: 0 → 1`, `stagger: 0.09`, `0.55s`, `power3.out`) and gain a crisp `2px` top Vermilion scan-rule (`scaleX: 0 → 1`) on hover via Tailwind v4-safe GSAP refs. |
| **FR-05** | **Strict `AGENTS.md` & Tailwind v4 Compliance** | Zero Tailwind `scale-*` or `opacity-0` classes on GSAP-owned elements; `0px` planes, 3 font roles, zero decorative icons or emojis. |

---

## 3. In-Scope & Out-of-Scope

- **In Scope**:
  - [components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx)
- **Out of Scope**:
  - Education, Credentials, Services Pavilions, and Connect animations (subsequent phases).
