# Product Requirements Document (PRD) — Phase 037: Interlocking 6-Slot 3D Prism-Flip Exhibition Wall & Central Slogan Stage (`Projects.tsx`)

**Document ID**: `DOABLES/037/PRD.md`  
**Phase**: 037  
**Target Milestone**: Opposing L-Bracket 6-Slot Perimeter Grid, Open Stepped Central Slogan Stage & Smooth Physical 3D Cube-Flip Project Rotation  
**Status**: COMPLETED  
**Author**: Antigravity Assistant  
**Date**: December 17, 2026  

---

## 1. Executive Summary

Phase 037 transforms the homepage Selected Works section ([components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx)) from a static `5×2` 10-card grid into a kinetic architectural installation. Six project frames form two opposing L-shaped perimeter enclaves (`Row 1: cols 1, 4, 5` and `Row 2: cols 1, 2, 5`), carving out a stepped diagonal central negative space dedicated to bold monumental slogans. All 10 projects remain continuously represented through a true double-sided **3D prism-flip engine**: at smooth, staggered intervals, individual slots perform a weighted 3D rotation (`rotateY` / `rotateX` with `perspective: 1200px`) to reveal one of the 4 off-stage standby projects.

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Interlocking 6-Slot L-Bracket Grid (`lg:grid-cols-5 lg:grid-rows-2`)** | Desktop renders exactly 6 perimeter project slots: Left L (`col 1 row 1`, `col 1 row 2`, `col 2 row 2`) and Right Inverted-L (`col 4 row 1`, `col 5 row 1`, `col 5 row 2`). |
| **FR-02** | **Stepped Central Slogan Stage (4 Vacated Middle Slots)** | Upper open zone (`col 2..3 row 1`) and lower open zone (`col 3..4 row 2`) display bold monumental typographic slogans (`Space Grotesk` `800`, Vermilion `#E63216` accent, crisp `1px` architectural hairlines) with smooth masked vertical transitions + live stage pool telemetry (`6 ON STAGE · 4 IN ROTATION`). |
| **FR-03** | **True Double-Sided 3D Prism-Flip Animation** | Each slot uses a `perspective: 1200px` wrapper and `transform-style: preserve-3d` prism with dedicated front & back `backface-visibility: hidden` faces. Incoming standby projects mount onto the back face *before* rotation starts, eliminating mid-flip image flashes. |
| **FR-04** | **Weighted Cinema-Grade Flip Choreography** | Flips trigger at staggered random intervals (`2.4s–3.2s`) on a non-repeating random slot: anticipation micro-recess (`scale: 0.96`), top Vermilion scan-rule pulse, silky `0.8s` `power3.inOut` `180deg` flip (`rotateY` or `rotateX`), and smooth settle (`scale: 1`). |
| **FR-05** | **Hover-Safe, Viewport-Aware & Filter-Aware Pool** | Never flips a slot currently hovered by the user; pauses automatically when `#projects` is off-screen (`IntersectionObserver`) or tab is hidden (`document.hidden`). When a category filter yields `≤ 6` projects, displays only matching projects cleanly without duplicate rotations. |
| **FR-06** | **Full Mobile Responsiveness (`360px`–`768px`)** | Below `lg`, the Slogan Stage renders as a clean full-width editorial centerpiece above a `grid-cols-1 sm:grid-cols-2` 6-slot rotating showcase with `canHoverPointer()` guards and horizontally scrollable category filters. |

---

## 3. In-Scope & Out-of-Scope

- **In Scope**:
  - [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx)
- **Out of Scope**:
  - `/projects` full archive page (`CuratedProjectGallery.tsx`), `/projects/[slug]` detail pages, and `lib/case-studies.ts` data.
