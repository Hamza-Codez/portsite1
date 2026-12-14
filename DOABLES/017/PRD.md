# Product Requirements Document (PRD) — Phase 017: Writing Hub, System Shells & Final Production Closure

**Document ID**: `DOABLES/017/PRD.md`  
**Phase**: 017  
**Target Milestone**: Technical Writing Hub, System Status Screens, Dead Asset Removal & Production Build Closure  
**Status**: DRAFT (Awaiting User Review & Approval)  
**Author**: Antigravity Assistant  
**Date**: November 22, 2026  

---

## 1. Executive Summary

Phase 017 represents the final milestone of the portfolio-wide architectural overhaul, refactoring the **Writing Hub & Articles (`/writing` and `/writing/[slug]`)**, **System Fallback Shells (`error.tsx`, `not-found.tsx`, `loading.tsx`)**, purging dead/unused assets (`StudioWallPattern.tsx`, unused `manifesto-artifacts`), and executing a full production build (`npm run build`) across all routes.

The refactored writing suite and system pages adhere strictly to [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md) and [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md):
- **Role A (Space Grotesk)** for article titles, writing hub headers, and monumental error status indicators.
- **Role B (Geist Sans)** for longform technical prose constrained strictly to `58ch` maximum reading measure (`text-[15px] sm:text-[16px]` leading 1.55).
- **Role C (Geist Mono)** for metadata coordinates (`TRACK // AI SYSTEMS`, reading time `6 MIN READ`, timestamps `2025-02-14`), and code blocks.
- **Strict 0px Plane Geometry**: flat matte planes (`#0A0A0B` Obsidian, `#121316` Slate) with `1px` structural hairlines (`rgba(244,243,239,0.14)`).
- **Zero Decorative Icons**: replace Lucide icons (`BookOpen`, `Clock`, `Tag`, `ArrowUpRight`, `ArrowLeft`, `ArrowRight`, `CheckCircle2`, `Sparkles`, `Info`, `Layers`, `AlertTriangle`, `RotateCcw`, `Home`, `Terminal`, `Compass`) with functional directional markers (`↗`, `→`, `←`).
- **Clean Reading Datum**: replace gradient/shadow reading progress bar with a clean `1px` Vermilion `#E63216` top hairline.
- **Dead File Cleanliness**: remove unreferenced `components/ui/StudioWallPattern.tsx` and unused `components/sections/manifesto-artifacts/`.

---

## 2. In-Scope Files

1. [app/writing/page.tsx](file:///e:/Projects/portsite1/app/writing/page.tsx) & [components/WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx) — Writing index and track filtering table.
2. [app/writing/[slug]/page.tsx](file:///e:/Projects/portsite1/app/writing/[slug]/page.tsx) — Longform technical article reader with adjacent traversal cards.
3. [components/writing/ArticleReadingProgress.tsx](file:///e:/Projects/portsite1/components/writing/ArticleReadingProgress.tsx) — Top datum reading progress indicator.
4. [components/writing/CodeBlock.tsx](file:///e:/Projects/portsite1/components/writing/CodeBlock.tsx) — Flat matte code specimen plate with `0px` copy trigger.
5. [app/error.tsx](file:///e:/Projects/portsite1/app/error.tsx) — Global 500 runtime error recovery screen.
6. [app/not-found.tsx](file:///e:/Projects/portsite1/app/not-found.tsx) — Global 404 route missing screen.
7. [app/loading.tsx](file:///e:/Projects/portsite1/app/loading.tsx) — Minimalist route transition skeleton screen.
8. [components/ui/StudioWallPattern.tsx](file:///e:/Projects/portsite1/components/ui/StudioWallPattern.tsx) & [components/sections/manifesto-artifacts/](file:///e:/Projects/portsite1/components/sections/manifesto-artifacts/) — Dead asset purge.

---

## 3. Strict Guardrail Compliance

| Guardrail | Required Implementation |
| :--- | :--- |
| **1. Typographic Roles** | Display: `Space Grotesk` (weights 700-800, tracking -0.035em). Prose: `Geist Sans` (`text-[15px] sm:text-[16px]` leading 1.55, max `58ch`). Monospace: `Geist Mono` (`11px–12px` uppercase, `tracking-[0.08em]`). Zero `font-serif`. Zero `< 11px` micro-text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) across all article cards, filter triggers, code blocks, and system modal plates. Zero `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`. |
| **3. 3-Token Matte Palette** | Canvas: `#0A0A0B` / `#121316`. Accent: `#E63216`. Hairlines: `1px solid rgba(244,243,239,0.14)`. Zero gradients, zero `backdrop-blur`, zero `blur-3xl` glow orbs. |
| **4. Copy & Metadata Economy** | Track tags and reading metrics rendered as plain inline `Geist Mono` strings. Zero bordered pill clouds. |
| **5. Total Ban on Decorative Icons** | Zero Lucide icons in article headers, reading progress, or system status boxes. Directional markers (`↗`, `→`, `←`) only. |
| **6. Fixed Nav Clearance** | Proper top clearance (`pt-20 sm:pt-24 lg:pt-28`) preserved below the fixed `56px` navigation bar. |

---

## 4. Verification Criteria

1. **Compliance Scan**: 0 matches for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `StudioWallPattern`, `lucide-react`, `linear-gradient`, `conic-gradient`, `backdrop-blur`, `blur-`, `font-serif`, or `< 11px` micro-text across all refactored files.
2. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
3. **Full Production Build Verification**: `npm run build` succeeds cleanly across all 15+ static & dynamic routes.
