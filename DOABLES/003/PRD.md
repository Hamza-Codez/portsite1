# Product Requirements Document (PRD) — Phase 003: Codebase Decontamination & Morphic Primitives Unification

**Document ID**: `PRD-PHASE-003`  
**Target Milestone**: Phase 003 of Phased Remediation Blueprint  
**Status**: APPROVED & IN-PROGRESS  
**Author**: Antigravity Architecture Core  

---

## 1. Executive Summary

Phase 001 eliminated compositor drag and purged synthetic telemetry. Phase 002 deduplicated global SVG patterns and centralized shared iconography, slashing HTML payloads by ~56 KB across primary entry points.

Phase 003 targets **architectural hygiene and primitive consistency**:
1. **Total Codebase Decontamination**: Safely remove 20 verified dead/orphaned components, legacy sections, obsolete dividers, and superseded data files that clutter the repository, increase mental overhead, and pose technical debt risks.
2. **Unified Morphic Primitives**: Redesign `components/Card.tsx` and `components/Button.tsx` from generic empty stubs into production-grade architectural building blocks (`ChassisCard` and `TactileButton`) matching the portfolio's tactile hardware design language (obsidian/metallic bezels, corner screws, LED pips, and organic diffused shadows).
3. **WebGL Lifecycle & Context Protection**: Guard mobile and lower-end desktop devices against WebGL context exhaustion across dynamic 3D kinetic specimens in `Journey.tsx` and `Manifesto.tsx`.

---

## 2. Problem Statement & Scope

### 2.1 The Orphaned Code Inventory
During development across multiple iterations, 20 files were superseded or abandoned:
- Navigation & Dividers: `ChapterRail.tsx` (explicitly forbidden by Rule 5), `MobileChapterDock.tsx`, `ChapterObserver.tsx`, `SectionDivider.tsx`, `AmbientBasin.tsx`, `ArchitecturalDivider.tsx`.
- UI & Shaders: `BubbleCard.tsx`, `Weave.tsx`, `CulturalGeometryCanvas.tsx`, `PrismaticRefraction.tsx`, `QuantumWaveBG.tsx`, `WelcomeDesk.tsx`.
- Legacy Sections & Cards: `Process.tsx`, `Services.tsx`, `Skills.tsx`, `TechStack.tsx`, `ProjectExhibitCard.tsx`, `DomainPavilionCard.tsx`, `components/editorial.tsx`.
- Superseded Data: `lib/services.ts` (replaced by `lib/services-pavilion.ts`).

None of these files are imported by active production routes. They remain on disk as dead weight, risking accidental regression or confusion.

### 2.2 Drifted UI Primitives
`components/Card.tsx` and `components/Button.tsx` were generic starter stubs completely disconnected from the portfolio's actual tactile metallic aesthetic. Active pages instead constructed custom inline cards with ad-hoc classes. We must provide unified, typed primitives (`ChassisCard` and `TactileButton`) that embody Rules 1–4.

---

## 3. Success Metrics & Acceptance Criteria

| Metric | Target | Verification Method |
| :--- | :--- | :--- |
| **Dead Files Removed** | 20 orphaned files purged | `git status` / node scan verification |
| **Active Build Integrity** | 0 TypeScript errors, 0 Turbopack warnings | `npm run build` across 23 static routes |
| **Primitive Unification** | `Card.tsx` & `Button.tsx` upgraded to Morphic Primitives | Component API inspection & test import |
| **Rule Compliance** | 100% adherence to Rules 1–6 (No fake metrics, no wave dividers, no shadow clipping) | AST scan of all active code |

---

## 4. Non-Goals
- Do not alter visual appearance of active user-facing sections (`Hero`, `Capabilities`, `Projects`, `Credentials`, `Journey`, `Manifesto`, `Connect`, or `/services`).
- Do not remove files still actively referenced by live routes.
