# Product Requirements Document (PRD) — Phase 016: Crafted Engineering Services Matrix (`/services`)

**Document ID**: `DOABLES/016/PRD.md`  
**Phase**: 016  
**Target Milestone**: Crafted Engineering Services & Solutions Matrix (`/services`)  
**Status**: DRAFT (Awaiting User Review & Approval)  
**Author**: Antigravity Assistant  
**Date**: November 22, 2026  

---

## 1. Executive Summary

Phase 016 refactors the comprehensive `/services` route and its 8 associated pavilion components from bloated 4D pseudo-hardware consoles ("machined titanium chassis", "physical corner screws", "traveling photon streams", "CRT scans"), 468 rule violations (heavy `rounded-2xl`/`rounded-3xl` cards, `blur-3xl` glowing orbs, glassmorphic `backdrop-blur`, and 25+ Lucide icon imports) into a strict **Class-A Swiss Architectural Services Matrix**.

The refactored `/services` suite adheres strictly to [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md) and [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md):
- **Role A (Space Grotesk)** for monumental pavilion headings and domain identifiers.
- **Role B (Geist Sans)** for technical thesis prose (`38ch` measure, leading 1.55).
- **Role C (Geist Mono)** for domain coordinates (`01–04`), delivery timelines (`WEEK 1`, `WEEKS 3–4`), and interactive estimation telemetry.
- **Strict 0px Plane Geometry**: flat matte planes (`#0A0A0B` Obsidian, `#121316` Slate, `#F4F3EF` Paper) with `1px` structural hairlines (`rgba(244,243,239,0.14)` and `rgba(10,10,11,0.14)`).
- **Zero Decorative Icons**: ban all decorative Lucide icons (`Bot`, `Server`, `Sparkles`, `Compass`, `Calculator`, `ShieldCheck`, `HelpCircle`, `Activity`, `Zap`, `Play`, `Cpu`, `Database`, `Palette`, `CheckCircle2`, `Terminal`, `Flame`, `Search`, `FileCheck2`, `Clock`, `Plus`, `Check`, `ChevronDown`). Permit only functional directional arrows (`↗`, `→`, `←`) and essential accordion toggles (`+`, `−`).

---

## 2. In-Scope Files

1. [app/services/page.tsx](file:///e:/Projects/portsite1/app/services/page.tsx) — Main services page layout organizing the dossier header, 4 domain pavilions, scope estimator, engagement standards, and FAQ accordion.
2. [components/services/PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx) — Executive pavilion header and anchor navigation bar.
3. [components/services/AISystemsPavilion.tsx](file:///e:/Projects/portsite1/components/services/AISystemsPavilion.tsx) — Domain 01: AI Systems & Agentic Engineering.
4. [components/services/FullStackPavilion.tsx](file:///e:/Projects/portsite1/components/services/FullStackPavilion.tsx) — Domain 02: Scalable Full-Stack Web Architecture.
5. [components/services/UIUXCraftPavilion.tsx](file:///e:/Projects/portsite1/components/services/UIUXCraftPavilion.tsx) — Domain 03: High-Craft UI/UX & Interactive Design Systems.
6. [components/services/CodeAuditPavilion.tsx](file:///e:/Projects/portsite1/components/services/CodeAuditPavilion.tsx) — Domain 04: Technical Strategy & Code Audits.
7. [components/services/ScopeEstimator.tsx](file:///e:/Projects/portsite1/components/services/ScopeEstimator.tsx) — Interactive Project Scope & Timeline Estimator.
8. [components/services/EngagementStandards.tsx](file:///e:/Projects/portsite1/components/services/EngagementStandards.tsx) — Institutional Hygiene & Engagement Protocols.
9. [components/services/ClientFAQAccordion.tsx](file:///e:/Projects/portsite1/components/services/ClientFAQAccordion.tsx) — Client Consultation FAQ with interactive category filtering and `+`/`−` drawers.

---

## 3. Strict Guardrail Compliance

| Guardrail | Required Implementation |
| :--- | :--- |
| **1. Typographic Roles** | Display: `Space Grotesk` (weights 700-800, tracking -0.035em). Prose: `Geist Sans` (`text-[15px]` leading-[1.55], max `45ch`). Monospace: `Geist Mono` (`11px–12px` uppercase, `tracking-[0.08em]`). Zero `font-serif`. Zero `< 11px` micro-text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) across all pavilion planes, pipeline nodes, estimator buttons, and FAQ rows. Zero `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`. |
| **3. 3-Token Matte Palette** | Canvas: `#0A0A0B` / `#121316` / `#F4F3EF`. Accent: `#E63216`. Hairlines: `1px solid rgba(244,243,239,0.14)` (Dark) and `1px solid rgba(10,10,11,0.14)` (Light). Zero gradients, zero `backdrop-blur`, zero `blur-3xl` glow orbs. |
| **4. Copy & Metadata Economy** | Deliverables rendered as crisp, unpadded hairline lists. Zero fake SLA badges or pseudo-metric pill clouds. |
| **5. Total Ban on Decorative Icons** | Zero Lucide icons in headers, lists, or cards. Functional directional arrows (`↗`, `→`, `←`) and toggles (`+`, `−`) only. |
| **6. Planar Elevation** | Contrast achieved exclusively through alternating matte planes (`#0A0A0B`, `#121316`, `#F4F3EF`) with `1px` hairlines, rather than 3D pseudo-metallic chassis or shadows. |
| **7. Fixed Nav Clearance** | Proper top datum clearance (`pt-20 sm:pt-24 lg:pt-28`) preserved below the fixed `56px` navigation bar. |

---

## 4. Verification Criteria

1. **Compliance Scan**: 0 matches for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `StudioWallPattern`, `lucide-react`, `linear-gradient`, `conic-gradient`, `backdrop-blur`, `blur-`, `font-serif`, or `< 11px` micro-text across all 9 services files.
2. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
3. **Live Server Telemetry**: `GET http://localhost:3000/services` returns HTTP `200`.
