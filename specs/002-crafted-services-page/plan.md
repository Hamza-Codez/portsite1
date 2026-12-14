# Implementation Plan: Crafted Services & Solutions Pavilion

**Branch**: `002-crafted-services-page` | **Date**: 2026-11-10 | **Spec**: [specs/002-crafted-services-page/spec.md](spec.md)

**Input**: Feature specification from `specs/002-crafted-services-page/spec.md`

---

## Summary

Transform the dedicated `/services` destination page into an expansive, deep-dive Craftsman Architectural Exhibition while preserving the existing concise 4-tab bento switcher on the homepage (`/`) completely untouched. The new `/services` page provides comprehensive pavilions for all 4 engineering disciplines (AI Systems, Full-Stack Architecture, UI/UX Craft, Technical Strategy) complete with visual hardware schematics, sprint deliverables matrices, and project proof points. It also introduces an interactive Scope & Timeline Estimator widget that allows clients to model their project parameters and pre-populate an inquiry transmission.

---

## Technical Context

**Language/Version**: TypeScript 5+ / React 19 / Node.js 20+  
**Primary Dependencies**: Next.js 16 (App Router with Turbopack), Framer Motion, Lucide React, Tailwind CSS v4  
**Storage**: In-memory static data models (`lib/services-pavilion.ts`); client URL/state management for the estimator widget  
**Testing**: End-to-end interactive verification scenarios (`quickstart.md`); Next.js static production build verification (`npm run build`)  
**Target Platform**: Modern desktop and mobile web browsers (Chrome, Safari, Firefox, Edge) with full responsive touch ergonomics  
**Project Type**: Next.js App Router Web Application (Static Site Generation / Prerendered)  
**Performance Goals**: 100% static compilation (`○ Static`), sub-300ms First Contentful Paint, 60fps animations, <16ms reactive state updates in the estimator  
**Constraints**: Zero regression on homepage services section; WCAG AAA color contrast adherence; strict `useReducedMotion()` compliance; no third-party database dependencies  
**Scale/Scope**: 1 dedicated destination page (`app/services/page.tsx`), 4 comprehensive domain pavilions, 1 interactive configurator widget, 1 standards matrix, 1 FAQ accordion  

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Principle I: Self-Contained & Tested**: All pavilion data structures and estimator calculations are isolated in `lib/services-pavilion.ts` and independently testable. (PASS)
- **Principle II: Clean Separation**: Homepage (`/`) and dedicated destination (`/services`) maintain decoupled component architectures (`components/sections/Services.tsx` vs. `components/services/*`). (PASS)
- **Principle III: Observability & Type Safety**: Strict TypeScript interfaces defined in `data-model.md` and validated against `contracts/services-schema.json`. (PASS)
- **Principle IV: Accessibility & Contrast**: Strict adherence to semantic CSS variables with >7:1 (WCAG AAA) contrast ratios across light and dark modes. (PASS)

---

## Project Structure

### Documentation (this feature)

```text
specs/002-crafted-services-page/
├── plan.md              # Implementation Plan (/speckit-plan output)
├── research.md          # Technical decisions and architectural resolutions
├── data-model.md        # Entity definitions (DomainPavilion, ScopeTier, ScopeManifest)
├── quickstart.md        # Interactive validation and testing scenarios
├── contracts/
│   └── services-schema.json # JSON schema contract for pavilion data
└── checklists/
    └── requirements.md  # Quality checklist (16/16 validated)
```

### Source Code Layout

```text
app/
├── services/
│   └── page.tsx                     # Dedicated craftsman services hub (Server Component with metadata)
├── page.tsx                         # Master canvas (Hero -> Services -> Projects ...) UNCHANGED
components/
├── sections/
│   └── Services.tsx                 # Homepage 4-domain bento switcher (UNCHANGED)
└── services/
    ├── PavilionHeader.tsx           # Dossier transmission header & anchor navigator
    ├── DomainPavilionCard.tsx       # Deep-dive pavilion renderer with schematic & deliverables
    ├── ScopeEstimator.tsx           # Interactive client scope, timeline & deliverable configurator
    ├── EngagementStandards.tsx      # Operational hygiene, SLAs, and guarantees
    └── ClientFAQAccordion.tsx       # Interactive client consultation questions
lib/
├── services-pavilion.ts             # Rich static data repository for all pavilions, tiers, and FAQs
└── types.ts                         # Unified TypeScript models
```

**Structure Decision**: Deconstruct the dedicated `/services` page into focused components in `components/services/`, driven by a single typed data repository in `lib/services-pavilion.ts`. This ensures modularity, zero bundle bloat, and complete isolation from the homepage section.

---

## Complexity Tracking

*No violations identified. Architecture adheres to zero-dependency static generation and clean component decomposition.*
