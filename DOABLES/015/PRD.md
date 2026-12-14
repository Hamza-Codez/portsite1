# Product Requirements Document (PRD) — Phase 015: Case Study Deep Dives (`/projects/[slug]`)

**Document ID**: `DOABLES/015/PRD.md`  
**Phase**: 015  
**Target Milestone**: Case Studies Architecture & Deep-Dive Exhibition (`/projects/[slug]`)  
**Status**: DRAFT (Awaiting User Review & Approval)  
**Author**: Antigravity Assistant  
**Date**: November 22, 2026  

---

## 1. Executive Summary

Phase 015 refactors the individual project deep-dive pages under `/projects/[slug]` (covering all 10 verified case studies: *Aperture*, *StockEase*, *Climate Tracker*, *Japan Business Directory*, *Flavourz*, *JoyCart*, *Global Mart*, *FrenzyFlix*, *Farm UAF*, *Essentify*) and their associated subcomponents from bubbly `rounded-2xl` cards, multi-hue neon accents (`emerald-400`, `amber-400`, `sky-400`, `#B89A62`), decorative Lucide icons, and multi-layer shadows into strict **Class-A Swiss Architectural Case Studies**.

The refactored case study layout adheres strictly to [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md) and [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md):
- **Role A (Space Grotesk)** for monumental exhibit titles and section headers.
- **Role B (Geist Sans)** for technical narrative prose constrained to a readable measure (`max-w-[58ch]`).
- **Role C (Geist Mono)** for coordinates, section indexes (`01–07`), and inline dot-separated tech stacks (replacing pill clouds).
- **Strict 0px Plane Geometry**: flat `#0A0A0B` and `#121316` matte planes with `1px` hairlines (`rgba(244,243,239,0.14)`), zero `rounded-lg/xl/2xl/3xl/full` radii, zero glassmorphism (`backdrop-blur`), and zero drop shadows.
- **Zero Decorative Icons**: replace Lucide icons (`ExternalLink`, `CheckCircle2`, `AlertCircle`, `Calendar`, `User`, `Clock`, `Boxes`, `Activity`, `RotateCcw`, `Sparkles`, `Layers`, `Workflow`, `Cpu`, `Compass`) with functional directional markers (`↗`, `→`, `←`).

---

## 2. In-Scope Files

1. [app/projects/[slug]/page.tsx](file:///e:/Projects/portsite1/app/projects/[slug]/page.tsx) — Case study dynamic route page rendering the 7 core sections: Brief, Objective, Architecture, Craft, Challenge, Result, and Evidence.
2. [components/projects/CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx) — Top exhibit header with back link, category/year coordinates, monumental title, and metadata ledger.
3. [components/projects/CaseStudySection.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudySection.tsx) — Structural section wrapper with `0px` matte styling and `1px` hairline headers.
4. [components/projects/ArchitectureDiagram.tsx](file:///e:/Projects/portsite1/components/projects/ArchitectureDiagram.tsx) — Subsystem topology grid rendered as flat `1px`-bordered modules without neon glows or Lucide icons.
5. [components/projects/3d-stages/CaseStudyArchitectureStage.tsx](file:///e:/Projects/portsite1/components/projects/3d-stages/CaseStudyArchitectureStage.tsx) — 3D interactive stage container refactored into a clean flat `0px` `#121316` workbench with `11px` Geist Mono controls.
6. [components/projects/AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx) — Traversal rail for navigating adjacent case studies rendered as flat `0px` `#121316` cards with `1px` hairlines.
7. [app/projects/[slug]/not-found.tsx](file:///e:/Projects/portsite1/app/projects/[slug]/not-found.tsx) — 404 handler for invalid project slugs refactored into a minimal Swiss typography plate.

---

## 3. Strict Guardrail Compliance

| Guardrail | Required Implementation |
| :--- | :--- |
| **1. Typographic Roles** | Display: `Space Grotesk` (weights 700-800, tracking -0.035em). Prose: `Geist Sans` (`text-[15px]` leading-[1.55], max `58ch`). Monospace: `Geist Mono` (`11px–12px` uppercase, `tracking-[0.08em]`). Zero `font-serif`. Zero `< 11px` micro-text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) across all section plates, cards, inputs, and buttons. Zero `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`. |
| **3. 3-Token Matte Palette** | Canvas: `#0A0A0B`. Surface: `#121316`. Typography: `#F4F3EF` & `#8A8A8E`. Accent: `#E63216`. Hairline: `rgba(244,243,239,0.14)`. Zero gradients, zero `backdrop-blur`, zero `blur-3xl` glow orbs, zero emerald/amber/sky/gold neon badges. |
| **4. Copy & Metadata Economy** | Tech stack rendered as inline plain `Geist Mono` string separated by middle dots (`Next.js · TypeScript · PostgreSQL · Tailwind CSS`, max 4 items). Zero bordered pill clouds or `+N` counters. |
| **5. Total Ban on Decorative Icons** | Zero Lucide icons in headings, badges, or lists. Only directional markers (`↗`, `→`, `←`) permitted. |
| **6. Unobstructed Covers** | Evidence screenshot rendered at `16:10` with `rounded-none` (`0px`), `1px solid rgba(244,243,239,0.14)`, and zero drop shadows. |
| **7. Planar Elevation** | Contrast achieved via flat matte plane boundaries and `1px` hairlines, not multi-layer shadows or glassmorphic blur. |
| **8. Fixed Nav Clearance** | Proper top clearance (`pt-20 sm:pt-24 lg:pt-28`) below the top datum navbar. |

---

## 4. Verification Criteria

1. **Compliance Scan**: 0 matches for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `lucide-react`, `linear-gradient`, `backdrop-blur`, `blur-`, `font-serif`, or `< 11px` micro-text across all refactored files.
2. **TypeScript Integrity**: `npx tsc --noEmit` exits with code `0`.
3. **Route Telemetry**: `GET http://localhost:3000/projects/aperture` and `GET http://localhost:3000/projects/stockease` return HTTP `200`.
