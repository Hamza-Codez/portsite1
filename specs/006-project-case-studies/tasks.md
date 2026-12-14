# Tasks: Project Case Study Exhibition Hub

**Input**: Design documents from `/specs/006-project-case-studies/` (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`)  
**Prerequisites**: `plan.md` (required), `spec.md` (required for user stories), `research.md`, `data-model.md`, `contracts/`  
**Governance**: Constitution v1.1.0 Article X (Lean Verification Over Testing Ceremonies: zero unit test suites or mock harnesses)  
**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`[US1]`, `[US2]`, `[US3]`)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish case study data model and repository module

- [ ] T001 Synchronize project metadata and verify active feature registry in `.specify/feature.json`
- [ ] T002 [P] Create complete 7-part factual case studies data repository for 10 verified projects with query helpers in `lib/case-studies.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core case study presentation primitives and diagram instruments

**⚠️ CRITICAL**: Must complete before case study route mounting begins

- [ ] T003 Create monumental exhibit header and metric strip component in `components/projects/CaseStudyHeader.tsx`
- [ ] T004 [P] Create canonical 7-part architectural section wrapper component in `components/projects/CaseStudySection.tsx`
- [ ] T005 [P] Create interactive subsystem block and data-flow diagram schematic in `components/projects/ArchitectureDiagram.tsx`

**Checkpoint**: Foundational case study primitives ready.

---

## Phase 3: User Story 1 - Inspecting In-Depth Technical Case Studies (Priority: P1) 🎯 MVP

**Goal**: Deliver dedicated dynamic static case study routes (`/projects/[slug]`) rendering all 7 architectural sections with verified repository/live links.  
**Independent Test**: Navigate to `http://localhost:3000/projects/aperture` and verify that all 7 canonical sections (Brief, Objective, Architecture, Craft, Challenge, Result, Evidence) render with verified data and functional destination buttons.

### Implementation for User Story 1

- [ ] T006 [US1] Create dynamic static case study route with `generateStaticParams()` in `app/projects/[slug]/page.tsx`
- [ ] T007 [P] [US1] Create architectural 404 fallback page in `app/projects/[slug]/not-found.tsx`
- [ ] T008 [US1] Mount the 7 canonical sections (01 Brief, 02 Objective, 03 Architecture, 04 Craft, 05 Challenge, 06 Result, 07 Evidence) in `app/projects/[slug]/page.tsx`
- [ ] T009 [US1] Verify User Story 1 dynamic static pre-rendering and contrast compliance with `npm run build`

**Checkpoint**: User Story 1 (The Case Study Route MVP) is fully functional and testable independently.

---

## Phase 4: User Story 2 - Browsing Curated Presentation Archetypes in the Work Gallery (Priority: P2)

**Goal**: Deliver the five presentation archetypes (Monument, Editorial Split, Full Bleed, Technical Exhibit, Compact Archive) in the work gallery at `/projects`.  
**Independent Test**: Navigate to `http://localhost:3000/projects` and observe distinct visual layouts adapted to each project's editorial weight, with instant category filtering.

### Implementation for User Story 2

- [ ] T010 [P] [US2] Create Monument presentation card component in `components/projects/archetypes/MonumentCard.tsx`
- [ ] T011 [P] [US2] Create Editorial Split presentation card component in `components/projects/archetypes/EditorialSplitCard.tsx`
- [ ] T012 [P] [US2] Create Full Bleed presentation card component in `components/projects/archetypes/FullBleedCard.tsx`
- [ ] T013 [P] [US2] Create Technical Exhibit presentation card component in `components/projects/archetypes/TechnicalExhibitCard.tsx`
- [ ] T014 [P] [US2] Create Compact Archive presentation card component in `components/projects/archetypes/CompactArchiveCard.tsx`
- [ ] T015 [US2] Create polymorphic archetype dispatcher in `components/projects/ProjectExhibitCard.tsx`
- [ ] T016 [US2] Refactor curated work gallery page with category filtering in `app/projects/page.tsx`
- [ ] T017 [US2] Verify User Story 2 gallery layout and archetype rendering with `npm run build`

**Checkpoint**: User Stories 1 AND 2 are functional and cohesive.

---

## Phase 5: User Story 3 - Navigating Between Case Studies & Dispatching Scope Inquiries (Priority: P3)

**Goal**: Deliver adjacent project exhibition rail for forward/backward traversal and direct consultation call-to-action on case study pages.  
**Independent Test**: Scroll to the bottom of `/projects/aperture` and click "Next Project" to advance to the next case study, then click the consultation CTA to verify pre-selected project scope dispatch.

### Implementation for User Story 3

- [ ] T018 [US3] Create adjacent project exhibition traversal rail in `components/projects/AdjacentProjectRail.tsx`
- [ ] T019 [US3] Mount adjacent rail and direct consultation dispatch CTA in `app/projects/[slug]/page.tsx`
- [ ] T020 [US3] Verify User Story 3 adjacent traversal and scope dispatch with `npm run build`

**Checkpoint**: All case study routes are interconnected with direct inquiry conversion.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: System-wide integration, homepage link synchronization, and static compilation audit

- [ ] T021 Synchronize homepage Scene III project links in `components/sections/Projects.tsx` to link directly to `/projects/[slug]`
- [ ] T022 [P] Audit WCAG 2.1 AA text contrast across light and dark modes in `components/projects/`
- [ ] T023 [P] Verify system-level `prefers-reduced-motion` compliance across all case study pages and diagrams
- [ ] T024 Execute full static compilation build (`npm run build`) ensuring all 10 dynamic project routes compile cleanly per `specs/006-project-case-studies/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — executes immediately.
- **Foundational (Phase 2)**: Depends on Phase 1 completion — blocks all case study route building.
- **User Story 1 (Phase 3)**: Depends on Foundational completion. Serves as standalone MVP.
- **User Story 2 (Phase 4)**: Depends on Phase 1 & 2 completion. Can run in parallel with US1.
- **User Story 3 (Phase 5)**: Depends on US1 completion.
- **Polish (Phase 6)**: Depends on all user stories (Phases 3, 4, 5) being implemented.

### Parallel Opportunities

- In Phase 1: `T002` can be authored immediately.
- In Phase 2: `T004` (`CaseStudySection.tsx`) and `T005` (`ArchitectureDiagram.tsx`) can run in parallel with `T003`.
- In Phase 4: `T010`–`T014` (the 5 archetype cards) can all be authored in parallel.
- In Phase 6: `T022` (Contrast audit) and `T023` (Reduced motion verification) can run in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Phase 1 (Setup) + Phase 2 (Foundational).
2. Implement Phase 3 (User Story 1: Dynamic Case Study Routes).
3. Verify independently via `npm run build` and browser check at `/projects/aperture`.

### Incremental Delivery
1. Add User Story 2 (Gallery 5 Archetypes) $\rightarrow$ Verify `/projects` gallery.
2. Add User Story 3 (Adjacent Project Rail & Scope Dispatch) $\rightarrow$ Verify inter-project flow.
3. Complete Phase 6 (Homepage integration, contrast audit, full build).

