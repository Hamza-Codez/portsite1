# Implementation Plan: Project Case Study Exhibition Hub

**Branch**: `006-project-case-studies` | **Date**: 2026-11-13 | **Spec**: [spec.md](file:///f:/project/portsite1/specs/006-project-case-studies/spec.md)

**Input**: Feature specification from `/specs/006-project-case-studies/spec.md`

## Summary

Implement the dedicated Project Case Study Exhibition Hub and Curated Architectural Layouts per PRD §7 and PRD §8. 

The feature establishes dynamic static case study routes at `app/projects/[slug]/page.tsx` pre-rendered via `generateStaticParams()`, delivering the canonical 7-part architectural case study structure (01 The Brief, 02 The Objective, 03 The Architecture, 04 The Craft, 05 The Challenge, 06 The Result, 07 The Evidence) for all verified candidate projects. In addition, it enhances the work gallery (`app/projects/page.tsx` and homepage Scene III) to render projects through five distinct presentation archetypes (Monument, Editorial Split, Full Bleed, Technical Exhibit, Compact Archive) utilizing the natural mineral stone slab styling with solid black inner elements and lapis lazuli accents established in Feature 005.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 18+  
**Primary Dependencies**: Next.js 16+ (App Router, Turbopack), React 19, Tailwind CSS 4+, Framer Motion, Lucide React  
**Storage**: Static data module `lib/case-studies.ts`  
**Testing**: Lean empirical verification via static compilation (`npm run build`) and direct browser viewport inspection (per Constitution Article X; zero unit test ceremonies)  
**Target Platform**: Evergreen desktop and mobile web browsers (Chrome, Safari, Firefox, Edge)  
**Project Type**: Next.js App Router dynamic static routes (`/projects/[slug]`) and gallery components  
**Performance Goals**: Static generation for 100% of case study routes, $<0.05$ Cumulative Layout Shift, static compile time $<35$s  
**Constraints**: Zero unit test suites (Constitution 10.2 & 10.3), strict single-feature progression (Constitution 9.8), full WCAG 2.1 AA contrast compliance  
**Scale/Scope**: 10 verified project case studies, 5 presentation archetypes, dynamic static route generation  

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Principle 1.1 — Narrative-Driven Experience**: Every case study communicates an intentional architectural story through the 7-part structure (Brief to Evidence).
- [x] **Principle 1.2 — Architectural Visual Language**: Utilizes classical proportions, editorial typography, natural mineral stone textures, and solid black inner plaques.
- [x] **Principle 1.3 — Purposeful Design**: Every section provides demonstrable technical evidence, architecture diagrams, and verified code repositories.
- [x] **Principle 1.4 — No Generic Portfolio Patterns**: Eliminates uniform card grids via five curated presentation archetypes (Monument, Editorial Split, Full Bleed, Technical Exhibit, Compact Archive).
- [x] **Principle 2.1 — Synchronized Navigation**: Case studies feature fluid adjacent project traversal and direct consultation dispatch.
- [x] **Principle 9.8 — Strict Single-Feature Sequential Progression**: Confined strictly to Feature 006.
- [x] **Principle 10.2 & 10.3 — Lean Verification Over Testing Ceremonies**: Verification relies exclusively on static compilation (`npm run build`) and empirical browser viewport inspection; zero unit test files generated.

**Gate Status**: **PASSED**. No constitutional violations.

## Project Structure

### Documentation (this feature)

```text
specs/006-project-case-studies/
├── plan.md              # Implementation plan (/speckit-plan)
├── research.md          # Architectural research & decisions (/speckit-plan)
├── data-model.md        # Entities & schemas (/speckit-plan)
├── quickstart.md        # Validation guide (/speckit-plan)
├── contracts/           # Component & navigation contracts (/speckit-plan)
│   ├── case-study-contract.ts
│   └── archetype-contract.ts
└── checklists/
    └── requirements.md  # Spec quality validation
```

### Source Code Layout

```text
app/
└── projects/
    ├── page.tsx                          # Curated Work Gallery with 5 Archetypes
    └── [slug]/
        ├── page.tsx                      # Dynamic static case study route (generateStaticParams)
        └── not-found.tsx                 # Architectural 404 for missing project slugs

components/
└── projects/
    ├── CaseStudyHeader.tsx               # Monumental exhibit header & metric strip
    ├── CaseStudySection.tsx              # 7-part section wrapper with Roman/decimal numerals
    ├── ArchitectureDiagram.tsx           # Interactive subsystem block & data-flow schematic
    ├── AdjacentProjectRail.tsx           # Previous/Next exhibit traversal cards
    ├── ProjectExhibitCard.tsx            # Polymorphic renderer for the 5 archetypes
    └── archetypes/
        ├── MonumentCard.tsx              # Archetype A: Flagship monumental card
        ├── EditorialSplitCard.tsx        # Archetype B: Side-by-side technical narrative
        ├── FullBleedCard.tsx             # Archetype C: Visually immersive application
        ├── TechnicalExhibitCard.tsx      # Archetype D: Architecture & challenge focus
        └── CompactArchiveCard.tsx        # Archetype E: Streamlined record

lib/
├── case-studies.ts                       # Complete 7-part factual records for 10 verified projects
└── profile.ts                            # Project summaries (synchronized)
```

**Structure Decision**: Next.js App Router dynamic route structure under `app/projects/[slug]` with component primitives organized cleanly in `components/projects/`.

## Complexity Tracking

*No violations detected. Structure complies directly with Constitution v1.1.0, PRD §7, and PRD §8.*
