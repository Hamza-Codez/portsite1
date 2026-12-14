# Tasks: Crafted Services & Solutions Pavilion

**Input**: Design documents from `specs/002-crafted-services-page/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  
**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.  

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- All tasks include exact file paths

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Data contracts, TypeScript models, and static pavilion repository

- [x] T001 Create dedicated services data structure and type interfaces in `lib/types.ts` for `DomainPavilion`, `ScopeTier`, `ScopeAddon`, `ScopeManifest`, `EngagementProtocol`, and `ClientFAQ` per `specs/002-crafted-services-page/data-model.md`
- [x] T002 [P] Build comprehensive pavilion static repository in `lib/services-pavilion.ts` detailing all 4 pavilions (theses, schematics, sprint deliverables, proof links), 4 scope tiers, 4 add-ons, 4 engagement protocols, and 8 client FAQs per `specs/002-crafted-services-page/contracts/services-schema.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Component workspace initialization, homepage isolation check, and executive pavilion header

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Verify homepage services section isolation in `components/sections/Services.tsx` and `app/page.tsx`, confirming zero regressions on the master canvas
- [x] T004 [P] Implement executive dossier transmission header and anchor navigator in `components/services/PavilionHeader.tsx` supporting `#ai-systems`, `#full-stack`, `#ui-ux`, `#consulting`, and `#estimator`

**Checkpoint**: Foundation ready - user story implementation can now proceed in priority order.

---

## Phase 3: User Story 1 - Founder & Client Comprehensive Solution Exploration (Priority: P1) 🎯 MVP

**Goal**: Transform `/services` into an expansive, deep-dive architectural exhibition detailing all 4 engineering disciplines with visual schematics, deliverable matrices, and case study proof points, keeping the homepage untouched.

**Independent Test**: Navigate to `/services`, scroll through all 4 Domain Pavilions (`#ai-systems`, `#full-stack`, `#ui-ux`, `#consulting`), inspect the hardware schematics and deliverable checklists, and verify that all case study proof points open verified projects.

### Implementation for User Story 1

- [x] T005 [US1] Build responsive domain pavilion renderer component in `components/services/DomainPavilionCard.tsx` displaying domain thesis, problem-vs-solution breakdown, and core stack tags
- [x] T006 [US1] Implement interactive visual hardware schematics (Typed State Machine, Distributed Edge Pipeline, Mathematical Motion Stack, Audit Funnel) inside `components/services/DomainPavilionCard.tsx`
- [x] T007 [P] [US1] Build sprint phase timeline strip and structured handover artifact matrix in `components/services/DomainPavilionCard.tsx`
- [x] T008 [US1] Implement verified project proof points integration linking to *Aperture*, *StockEase*, *Climate Tracker*, *Essentify+*, and *Flavourz* inside `components/services/DomainPavilionCard.tsx`
- [x] T009 [US1] Assemble the master architectural exhibition and configure SEO metadata in `app/services/page.tsx` rendering all 4 domain pavilions

**Checkpoint**: At this point, User Story 1 is fully functional and delivers an immediate commercial MVP increment on `/services`.

---

## Phase 4: User Story 2 - Interactive Project Scope & Timeline Estimator (Priority: P2)

**Goal**: Deliver a reactive, client-facing project scope and timeline configurator on `/services` that allows clients to model their engagement parameters and pre-populate an inquiry transmission.

**Independent Test**: Navigate to `#estimator` on `/services`, select a domain, toggle an engagement tier and add-ons, verify that sprint duration and deliverable lists update reactively in <16ms, and click the inquiry button to confirm pre-filled transmission.

### Implementation for User Story 2

- [x] T010 [US2] Implement stateful project scope and duration calculator logic in `components/services/ScopeEstimator.tsx` handling domain selection, engagement tier, and technical add-ons
- [x] T011 [P] [US2] Build responsive multi-step selector UI with real-time sprint timeline and deliverable updates in `components/services/ScopeEstimator.tsx`
- [x] T012 [US2] Implement 1-click transmission bridge generating formatted email subjects and WhatsApp messages with the tailored scope manifest in `components/services/ScopeEstimator.tsx`
- [x] T013 [US2] Mount the Scope Estimator section (`#estimator`) into `app/services/page.tsx`

**Checkpoint**: User Stories 1 AND 2 are functional, delivering deep domain exhibitions and self-service scope estimation.

---

## Phase 5: User Story 3 - Engineering Lead & Due-Diligence Rigor Inspection (Priority: P3)

**Goal**: Provide technical leads and enterprise evaluators with explicit operational hygiene standards (SLAs, IP ownership, sprint cadences) and an interactive client FAQ accordion.

**Independent Test**: Review the Operational Hygiene matrix and test the FAQ accordion on `/services` to confirm all policies regarding IP ownership, communication SLAs, milestone billing, and post-launch support are addressed.

### Implementation for User Story 3

- [x] T014 [P] [US3] Build Operational Hygiene & Standards matrix component in `components/services/EngagementStandards.tsx` displaying communication SLAs, 100% IP ownership, and zero-debt policies
- [x] T015 [P] [US3] Build accessible client consultation FAQ accordion in `components/services/ClientFAQAccordion.tsx` covering sprint milestones, revisions, and post-launch guarantees
- [x] T016 [US3] Mount Engagement Standards and FAQ Accordion into `app/services/page.tsx` with smooth-scroll anchor bindings

**Checkpoint**: All three user stories are complete and independently testable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility verification, color contrast audit, and production build pass

- [x] T017 [P] Verify WCAG AAA color contrast ratios across light (`#F3F4F6`) and dark (`#0B0C0E`) modes in `components/services/*`
- [x] T018 [P] Verify `useReducedMotion()` compliance in `components/services/ScopeEstimator.tsx` and visual schematic loops
- [x] T019 Execute Next.js production build (`npm run build`) and complete `specs/002-crafted-services-page/quickstart.md` validation checklist

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately - no prerequisites.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion (MVP delivery).
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion; integrates with ScopeEstimator.
- **User Story 3 (Phase 5)**: Depends on Foundational phase completion; integrates with EngagementStandards and FAQ.
- **Polish (Phase 6)**: Runs after all user stories are complete.

### Parallel Opportunities

- Within Phase 1: `T001` (Types) and `T002` (Data) can run in parallel.
- Within Phase 2: `T003` (Homepage isolation) and `T004` (PavilionHeader) can run in parallel.
- In Phase 3: `T007` (Sprint timeline) and `T008` (Proof points) can run in parallel.
- Across stories: Once Phase 2 completes, `T005` (US1), `T010` (US2), and `T014` (US3) can be developed independently.
- In Phase 6: `T017` (Contrast) and `T018` (Reduced motion) can run in parallel.

---

## Implementation Strategy (MVP First)

1. **Step 1**: Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. **Step 2**: Implement User Story 1 (Phase 3) $\rightarrow$ Validate `/services` domain pavilions and proof points independently (MVP!).
3. **Step 3**: Implement User Story 2 (Phase 4) $\rightarrow$ Validate the interactive Scope & Timeline Estimator.
4. **Step 4**: Implement User Story 3 (Phase 5) $\rightarrow$ Validate Engagement Standards and FAQ Accordion.
5. **Step 5**: Run Phase 6 (Polish) $\rightarrow$ Final `npm run build` static compilation check.

