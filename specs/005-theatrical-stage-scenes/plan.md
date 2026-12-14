# Implementation Plan: Theatrical Stage Scenes

**Branch**: `005-theatrical-stage-scenes` | **Date**: 2026-11-13 | **Spec**: [spec.md](file:///f:/project/portsite1/specs/005-theatrical-stage-scenes/spec.md)

**Input**: Feature specification from `/specs/005-theatrical-stage-scenes/spec.md`

## Summary

Refactor and sculpt the homepage into the seven sequential theatrical scenes defined in PRD §6 ("The Experience as a Stage Play"): Scene I (The Prologue), Scene II (The Manifesto), Scene III (The Gallery of Works), Scene IV (The Workshop of Capabilities), Scene V (The Journey), Scene VI (The Credential Chamber), and Scene VII (The Epilogue). 

The scenes will be connected seamlessly by six architectural threshold transitions (Feature 004) and fully synchronized with the Living Chapter Index (Feature 003: 7 Roman numeral chapters in `lib/chapters.ts`). The implementation replaces disjointed cards with cohesive editorial compositions, integrates the genuine pre-medical to CS journey from `lib/profile.ts`, structures capabilities into 4 distinct disciplines, and ensures full WCAG 2.1 AA accessibility and zero-polling IntersectionObserver synchronization.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 18+  
**Primary Dependencies**: Next.js 14+ (App Router), React 18+, Tailwind CSS 3.4+, Framer Motion, Lucide React  
**Storage**: Static data sources (`lib/profile.ts`, `lib/portfolio-data.ts`, `lib/chapters.ts`, `lib/transitions.ts`)  
**Testing**: Lean empirical verification via static compilation (`npm run build`) and direct browser viewport inspection (per Constitution Article X; zero unit test ceremonies)  
**Target Platform**: Evergreen desktop and mobile web browsers (Chrome, Safari, Firefox, Edge)  
**Project Type**: Next.js Single-Page Application with dedicated sub-routes  
**Performance Goals**: 60 FPS scrolling compositing, $<0.1$ Cumulative Layout Shift, static compile time $<30$s  
**Constraints**: Zero unit test suites (Constitution 10.2 & 10.3), strict single-feature progression (Constitution 9.8), full WCAG 2.1 AA contrast compliance  
**Scale/Scope**: 7 homepage theatrical scenes, 6 architectural threshold transitions, 7 synchronized chapter rails/docks  

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Principle 1.1 — Narrative-Driven Experience**: All 7 scenes sequence a continuous exhibition with beginning (Prologue), philosophical core (Manifesto), evidence (Works & Capabilities), human story (Journey), credentials (Chamber), and conclusion (Epilogue).
- [x] **Principle 1.2 — Architectural Visual Language**: Utilizes classical proportions, editorial typography, Atelier chromatic tokens, and sculptural SVG boundaries.
- [x] **Principle 1.3 — Purposeful Design**: Every scene element conveys verified information, directs attention, or enables action.
- [x] **Principle 1.4 — No Generic Portfolio Patterns**: Replaces generic boxed-card grids with varied asymmetric editorial exhibits and continuous triptych compositions.
- [x] **Principle 2.1 — Synchronized Navigation**: All 7 scenes map 1:1 to `CHAPTERS` in `lib/chapters.ts`, synchronized via centralized zero-polling `IntersectionObserver`.
- [x] **Principle 9.8 — Strict Single-Feature Sequential Progression**: Confined strictly to Feature 005.
- [x] **Principle 10.2 & 10.3 — Lean Verification Over Testing Ceremonies**: Verification relies exclusively on static compilation (`npm run build`) and empirical browser viewport inspection; zero unit test files generated.

**Gate Status**: **PASSED**. No constitutional violations.

## Project Structure

### Documentation (this feature)

```text
specs/005-theatrical-stage-scenes/
├── plan.md              # Implementation plan (/speckit-plan)
├── research.md          # Architectural research & decisions (/speckit-plan)
├── data-model.md        # Entities & schemas (/speckit-plan)
├── quickstart.md        # Validation guide (/speckit-plan)
├── contracts/           # Component & navigation contracts (/speckit-plan)
│   ├── scene-contract.ts
│   └── navigation-sync-contract.ts
└── checklists/
    └── requirements.md  # Spec quality validation
```

### Source Code Layout

```text
app/
├── globals.css                       # Atelier palette tokens & utility classes
└── page.tsx                          # Theatrical orchestrator mounting 7 scenes & 6 dividers

components/
├── navigation/
│   ├── ChapterObserver.tsx           # Central zero-polling IntersectionObserver
│   ├── ChapterRail.tsx               # Desktop vertical edge rail (01-07, I-VII)
│   └── MobileChapterDock.tsx         # Mobile docked pill & slide-up drawer
├── transitions/
│   ├── ArchitecturalDivider.tsx      # Polymorphic sculptural SVG divider
│   └── AmbientBasin.tsx              # Elliptical illumination pool (Threshold 6)
└── sections/
    ├── Hero.tsx                      # Scene I: The Prologue
    ├── Manifesto.tsx                 # Scene II: The Manifesto (Thought / Structure / Execution)
    ├── Projects.tsx                  # Scene III: The Gallery of Works
    ├── Capabilities.tsx              # Scene IV: The Workshop of Capabilities (4 disciplines)
    ├── Journey.tsx                   # Scene V: The Journey (Pre-med to CS transition)
    ├── Credentials.tsx               # Scene VI: The Credential Chamber (11 verified items)
    └── Connect.tsx                   # Scene VII: The Epilogue

lib/
├── chapters.ts                       # 7 canonical chapters with Roman numerals
├── profile.ts                        # Verified factual data (journey, skills, credentials)
└── transitions.ts                    # Threshold configuration constants
```

**Structure Decision**: Monorepo Next.js App Router structure with localized component presentation under `components/sections/` and shared navigation/transition instruments.

## Complexity Tracking

*No violations detected. Structure complies directly with Constitution v1.1.0 and PRD §6.*
