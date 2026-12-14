# Product Requirements Document (PRD) — Phase 028: Article Reader Polish (`/writing/[slug]`)

**Document ID**: `DOABLES/028/PRD.md`  
**Phase**: 028  
**Target Milestone**: Full-Bleed Dual-Fume Essay Header, Grounded-Fume Takeaways & Colophon, Role-B Prose Compliance & GSAP Traversal Rail  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 29, 2026  

---

## 1. Executive Summary

Phase 028 elevates all 4 longform technical essay pages (`/writing/[slug]`) to full visual, typographic, and kinetic parity with `/writing`, `/projects`, `/projects/[slug]`, and `/services`. It promotes the essay header to a full-bleed dual-fume architectural plane (eliminating the top dead gap), upgrades the Key Architectural Takeaways and Author Colophon plates with grounded bottom-right Vermilion corner fumes and pure-CSS drafting marks, fixes `text-xs` (`12px`) prose violations to comply with Role B (`14px–16px`), and extracts the bottom `PREVIOUS / NEXT ESSAY` traversal rail into a Tailwind v4-safe GSAP client component (`AdjacentArticleRail.tsx`).

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Full-Bleed Dual-Fume Essay Header** | Hoist `<header>` above `<Container className="max-w-3xl">` with `pt-20 sm:pt-24 lg:pt-28 pb-10` inside `<header>`, anchored top-right and bottom-left Vermilion corner fumes, and a `1px` Swiss drafting circle reticle beside `{article.track}`. |
| **FR-02** | **Grounded-Fume Takeaways Plate** | Upgrade `KEY ARCHITECTURAL TAKEAWAYS` to a Carbon Obsidian (`#0A0A0B`) plate (`relative overflow-hidden`) with a grounded bottom-right Vermilion corner fume (`ellipse 260px 110px at 100% 100%`) and top-right `1px` registration crosshair. |
| **FR-03** | **Strict Role-B Prose & High-Contrast Compliance** | Replace `text-xs sm:text-sm` (`12px`) prose in Takeaways, Callout, and Colophon with `text-[14px] sm:text-[15px]` (`14px–16px` per `AGENTS.md` Role B). Ensure pure `#FFFFFF` text on dark surfaces and `58ch` max measure in longform body. |
| **FR-04** | **GSAP Adjacent Essay Traversal Rail** | Create [components/writing/AdjacentArticleRail.tsx](file:///e:/Projects/portsite1/components/writing/AdjacentArticleRail.tsx) (`"use client"`) with Tailwind v4-safe GSAP hover elevations (`y: -4`, top Vermilion scan-rule `scaleX: 0 → 1`, grounded bottom-right fume bloom `0.35 → 1`, directional arrow nudge `±5px`). |
| **FR-05** | **Grounded-Fume Author Colophon** | Upgrade the Author Colophon inside `AdjacentArticleRail.tsx` to a Carbon Obsidian (`#0A0A0B`) plate with grounded bottom-right Vermilion corner fume (`ellipse 300px 120px at 100% 100%`), top-right `1px` crosshair, and `1px` drafting circle reticle beside `WRITTEN BY`. |

---

## 3. In-Scope & Out-of-Scope

- **In Scope**:
  - [app/writing/[slug]/page.tsx](file:///e:/Projects/portsite1/app/writing/%5Bslug%5D/page.tsx)
  - [components/writing/AdjacentArticleRail.tsx](file:///e:/Projects/portsite1/components/writing/AdjacentArticleRail.tsx) (new client component)
- **Out of Scope**:
  - `lib/articles.ts` essay content, `CodeBlock.tsx`, `ArticleReadingProgress.tsx`, and `/writing` hub (`WritingHub.tsx`).
