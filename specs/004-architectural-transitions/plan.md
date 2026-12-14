# Implementation Plan: Architectural Organic Transitions & Atelier Palette

**Branch**: `004-architectural-transitions` | **Date**: 2026-11-13 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/004-architectural-transitions/spec.md`  
**Governing Authority**: `.specify/memory/constitution.md` (v1.1.0)

---

## Summary

Implement **The Architectural Transition System** and codify **The Atelier Chromatic Scale** as mandated by PRD Section 5 & Section 9 and Constitution Principle 2.3 ("Organic Section Transitions"). This replaces all conventional rectangular section dividers on the homepage canvas with 5 custom, responsive sculptural boundaries (asymmetric arcs, layered architectural planes, fluid wave contours, architectural seams, and ambient basins). 

Transitions are constructed using lightweight inline SVG vectors and pure CSS gradients, styled via centralized Atelier tokens in `app/globals.css` (Obsidian `#11110F`, Warm Marble `#E9E1D3`, Antique Gold `#B89A62`, Aegean Blue `#496F83`, and Chalk White `#F7F3EB`). The system maintains zero horizontal overflow, steady 60fps/120fps scrolling performance, zero CLS (≤ 0.05), and full WCAG AAA text contrast (> 7:1) across both light and dark themes.

---

## Technical Context

**Language/Version**: TypeScript 5.8+ / React 19 / Next.js 16.2.10 (App Router, Turbopack)  
**Primary Dependencies**: Tailwind CSS v4, `tailwind-merge` & `clsx` (token styling), SVG vector primitives (inline zero-dependency assets)  
**Storage**: N/A (Pure presentation & styling architecture; zero database dependencies)  
**Testing**: Lean Empirical Verification (TypeScript compilation via `npm run build` + direct browser viewport validation per Constitution Principle 10.2 & 10.3)  
**Target Platform**: Evergreen desktop & mobile web browsers (Chrome, Safari, Firefox, Edge)  
**Project Type**: Next.js App Router Web Application (Client & Server presentation components with SSG compatibility)  
**Performance Goals**: Sustained 60fps/120fps during continuous scrolling; zero layout shift (CLS ≤ 0.05); zero main-thread CPU blocking time; zero external raster image assets  
**Constraints**: Zero horizontal scrollbar/overflow (`overflow-x: hidden`); all transition vectors must declare `aria-hidden="true"` and `pointer-events-none`; full WCAG AAA contrast maintained near thresholds  
**Scale/Scope**: Exactly 5 canonical threshold transitions connecting the 6 homepage chapters; single-feature isolation per Constitution Principle 9.8  

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Constitutional Article | Compliance Status | Analysis & Evidence |
|---|---|---|
| **Principle 1.2 — Architectural Visual Language** | **PASS** | Incorporates classical geometric arcs, Renaissance proportions, and sculptural transitions. |
| **Principle 1.4 — No Generic Portfolio Patterns** | **PASS** | Completely eliminates ordinary straight horizontal divider lines and boxed section stacks. |
| **Principle 2.3 — Organic Section Transitions** | **PASS** | Implements asymmetric curves, layered architectural planes, and controlled color fields. |
| **Principle 6.1 — Lightweight by Design** | **PASS** | Employs inline SVG and CSS gradients. Zero heavy WebGL or unmotivated continuous physics. |
| **Principle 7.1 — Responsive by Construction** | **PASS** | Viewport-responsive viewBox scaling prevents spikes or overflow from 320px to 4K displays. |
| **Principle 8.4 — Reduced Motion** | **PASS** | Transition silhouettes are static structural surfaces requiring zero parallax calculation. |
| **Principle 9.8 — Strict Single-Feature Progression** | **PASS** | Strictly isolated to Feature 004 (`specs/004-architectural-transitions`). |
| **Principle 10.2 & 10.3 — Lean Verification** | **PASS** | Zero automated unit test suites or mock ceremony dependencies. Verification via build compilation and targeted browser validation. |

---

## Project Structure

### Documentation (this feature)

```text
specs/004-architectural-transitions/
├── spec.md              # Feature specification
├── plan.md              # This implementation plan
├── research.md          # Phase 0 architectural decisions & vector math
├── data-model.md        # Phase 1 domain entities, states & registry
├── quickstart.md        # Phase 1 verification and browser validation guide
├── contracts/           # Phase 1 JSON schema for transition registry
│   └── transition-schema.json
└── checklists/          # Quality & specification checklist
    └── requirements.md
```

### Source Code Layout

```text
app/
├── globals.css                       # Defines Atelier chromatic custom properties (--atelier-obsidian, marble, gold, etc.)
└── page.tsx                          # Integrates the 5 ArchitecturalDivider thresholds between the 6 chapters
components/
└── transitions/
    ├── ArchitecturalDivider.tsx      # Core polymorphic SVG transition primitive with 5 sculptural variants
    └── AmbientBasin.tsx              # Architectural lighting gradient basin for contact & hero transitions
lib/
└── transitions.ts                    # Canonical TRANSITIONS registry & variant definitions
```

**Structure Decision**: Modular transition primitives grouped under `components/transitions/`, backed by typed configuration in `lib/transitions.ts` and global tokens in `app/globals.css`.

---

## Complexity Tracking

> **No constitutional violations detected. Table intentionally empty.**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| *None* | *N/A* | *N/A* |
