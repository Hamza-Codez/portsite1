# Implementation Plan: Synchronized Living Chapter Pagination

**Branch**: `003-synchronized-chapter-pagination` | **Date**: 2026-11-13 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/003-synchronized-chapter-pagination/spec.md`  
**Governing Authority**: `.specify/memory/constitution.md` (v1.1.0)

---

## Summary

Implement **The Living Chapter Index** as specified in PRD Section 4 and Constitution Principles 2.1 & 2.2. The system provides a unified, scroll-aware navigation instrument across the 6 narrative chapters of the homepage canvas (`#home`, `#services`, `#projects`, `#process`, `#tech-stack`, `#contact`). 

On desktop viewports, it renders a persistent, minimalist vertical chapter rail fixed along the right edge with interactive Roman/numeric pips and typographic reveals. On mobile viewports, it adapts into a docked progress pill (`0X / 06 — [Chapter]`) with an expandable touch-accessible bottom drawer. Synchronization is powered by a zero-polling `IntersectionObserver` with calibrated reading-zone margins (`-25% 0px -45% 0px`) and Lenis smooth scrolling integration.

---

## Technical Context

**Language/Version**: TypeScript 5.8+ / React 19 / Next.js 16.2.10 (App Router, Turbopack)  
**Primary Dependencies**: `framer-motion` (restrained layout & opacity transitions), `lenis/react` (architectural smooth scroll integration), `lucide-react` (navigation icons), `tailwind-merge` & `clsx` (token styling)  
**Storage**: N/A (Client-side DOM observer & history synchronization; zero database dependencies)  
**Testing**: Lean Empirical Verification (TypeScript compilation via `npm run build` + direct browser viewport validation per Constitution Principle 10.2 & 10.3)  
**Target Platform**: Evergreen desktop & mobile web browsers (Chrome, Safari, Firefox, Edge)  
**Project Type**: Next.js App Router Web Application (Client component with SSG compatibility)  
**Performance Goals**: Solid 60fps/120fps during continuous scrolling; chapter update latency < 50ms; zero layout shifts (CLS = 0.0); zero main-thread polling  
**Constraints**: Absolute spatial footprint ≤ 40px width on desktop; must not overlap with top navigation header (`components/Navigation.tsx`) or custom cursor; full WCAG AAA text contrast (> 7:1)  
**Scale/Scope**: Exactly 6 canonical narrative chapters on the home canvas; single-feature isolation per Constitution Principle 9.8  

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Constitutional Article | Compliance Status | Analysis & Evidence |
|---|---|---|
| **Principle 1.1 — Narrative-Driven Experience** | **PASS** | Establishes a coherent chapter sequence from The Entrance to The Transmission, orienting the visitor through a guided exhibition. |
| **Principle 2.1 — Synchronized Navigation** | **PASS** | Employs a single source of truth observer keeping rail, mobile dock, URL hash, and browser history fully synchronized. |
| **Principle 2.2 — Stable Section Pagination** | **PASS** | Calibrated `rootMargin` prevents section toggling/flickering. Directly supports keyboard and anchor navigation. |
| **Principle 7.1 — Responsive by Construction** | **PASS** | Seamlessly transforms from a desktop vertical edge rail into a mobile thumb-accessible docked indicator and drawer. |
| **Principle 8.4 — Reduced Motion** | **PASS** | Detects `prefers-reduced-motion` and replaces smooth-scrolling animations with instant coordinate jumping. |
| **Principle 9.8 — Strict Single-Feature Progression** | **PASS** | Strictly isolated to Feature 003 (`specs/003-synchronized-chapter-pagination`). No batching with other roadmap features. |
| **Principle 10.2 & 10.3 — Lean Verification** | **PASS** | Zero automated unit test suites or mock ceremony dependencies. Verification via build compilation and targeted browser validation. |

---

## Project Structure

### Documentation (this feature)

```text
specs/003-synchronized-chapter-pagination/
├── spec.md              # Feature specification
├── plan.md              # This implementation plan
├── research.md          # Phase 0 architectural decisions & observation math
├── data-model.md        # Phase 1 domain entities, states & registry
├── quickstart.md        # Phase 1 verification and browser validation guide
├── contracts/           # Phase 1 JSON schema for chapter registry
│   └── chapter-navigation-schema.json
└── checklists/          # Quality & specification checklist
    └── requirements.md
```

### Source Code Layout

```text
components/
├── navigation/
│   ├── ChapterRail.tsx            # Desktop vertical edge rail with numeric/roman markers & hover tooltips
│   ├── MobileChapterDock.tsx      # Mobile docked status pill (0X / 06) and expandable touch drawer
│   └── ChapterObserver.tsx        # Centralized IntersectionObserver context & scroll synchronizer
├── Navigation.tsx                 # Existing top persistent bar (integrated with chapter coordinates)
lib/
└── chapters.ts                    # Canonical CHAPTERS registry & utility helpers (offset calculation, hash sync)
app/
└── page.tsx                       # Mounts the ChapterObserver and ChapterRail across the 6 narrative sections
```

**Structure Decision**: Modular navigation components isolated under `components/navigation/`, backed by a typed registry in `lib/chapters.ts`, keeping the home canvas cleanly decoupled and performant.

---

## Complexity Tracking

> **No constitutional violations detected. Table intentionally empty.**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| *None* | *N/A* | *N/A* |
