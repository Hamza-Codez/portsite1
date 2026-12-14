# Tasks: Theatrical Stage Scenes

**Input**: Design documents from `/specs/005-theatrical-stage-scenes/` (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`)  
**Prerequisites**: `plan.md` (required), `spec.md` (required for user stories), `research.md`, `data-model.md`, `contracts/`  
**Governance**: Constitution v1.1.0 Article X (Lean Verification Over Testing Ceremonies: zero unit test suites or mock harnesses)  
**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`[US1]`, `[US2]`, `[US3]`)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Register foundational 7-chapter and 6-threshold metadata

- [x] T001 Synchronize project metadata and verify active feature registry in `.specify/feature.json`
- [x] T002 [P] Register the 7 canonical theatrical scenes (`home`, `manifesto`, `projects`, `capabilities`, `journey`, `credentials`, `contact`) with Roman numerals `I` through `VII` in `lib/chapters.ts`
- [x] T003 [P] Verify and export the 6 theatrical threshold configurations across the 7 scenes in `lib/transitions.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Navigation instruments and observer calibration for 7 scenes

**⚠️ CRITICAL**: Must complete before user story scene mounting begins

- [x] T004 Update `components/navigation/ChapterRail.tsx` to display 7 sequential chapter items (`01` through `07`, `I` through `VII`) with active illumination and typographic tooltips
- [x] T005 [P] Update `components/navigation/MobileChapterDock.tsx` to support 7 chapters (`0X / 07`) with fluid slide-up drawer navigation
- [x] T006 [P] Calibrate `components/navigation/ChapterObserver.tsx` reading zone and intersection thresholds for 7 continuous scene sections

**Checkpoint**: Foundational navigation instruments ready for 7 theatrical scenes.

---

## Phase 3: User Story 1 - Experiencing the Grand Arrival & Philosophical Foundation (Priority: P1) 🎯 MVP

**Goal**: Deliver Scene I (The Prologue) and Scene II (The Manifesto) with monumental arrival typography and the classical engineering triptych (Thought, Structure, Execution).  
**Independent Test**: Navigate to `http://localhost:3000` and inspect Scene I and Scene II. Verify that Muhammad Hamza Ahmad's professional identity is clear within 5 seconds, navigation actions work, and the Thought / Structure / Execution triptych renders as a continuous composition.

### Implementation for User Story 1

- [x] T007 [US1] Refine Scene I (The Prologue) in `components/sections/Hero.tsx` with monumental arrival typography, Hamza Ahmad's professional identity, value thesis, and dual navigation actions
- [x] T008 [P] [US1] Create Scene II (The Manifesto) component in `components/sections/Manifesto.tsx` implementing the classical triptych (Thought, Structure, Execution) per `specs/005-theatrical-stage-scenes/data-model.md`
- [x] T009 [US1] Mount Threshold 1 (`asymmetric-arc` divider) connecting Scene I to Scene II in `app/page.tsx`
- [x] T010 [US1] Verify User Story 1 independent rendering and contrast compliance with `npm run build`

**Checkpoint**: User Story 1 (The Prologue & Manifesto MVP) is fully functional and testable independently.

---

## Phase 4: User Story 2 - Exploring Curated Project Exhibits & Capabilities Workshop (Priority: P2)

**Goal**: Deliver Scene III (The Gallery of Works) and Scene IV (The Workshop of Capabilities) presenting curated project exhibits and 4 disciplined capability pavilions.  
**Independent Test**: Scroll from Scene II through Scene III and Scene IV. Verify project exhibits communicate the brief, challenge, tech stack, and verified repo/live links, and that technical skills are structured into Application Engineering, Backend & Data, Intelligent Systems, and Product Craft.

### Implementation for User Story 2

- [x] T011 [US2] Refactor Scene III (The Gallery of Works) in `components/sections/Projects.tsx` with varied editorial layouts, project briefs, technical challenges, and verified repo/live links
- [x] T012 [P] [US2] Create Scene IV (The Workshop of Capabilities) component in `components/sections/Capabilities.tsx` organizing competencies into the 4 disciplines (Application Engineering, Backend & Data, Intelligent Systems, Product Craft) with descriptive context
- [x] T013 [US2] Mount Threshold 2 (`layered-plane`) and Threshold 3 (`fluid-wave`) connecting Scene II to Scene III and Scene III to Scene IV in `app/page.tsx`
- [x] T014 [US2] Verify User Story 2 independent rendering and layout responsiveness with `npm run build`

**Checkpoint**: User Stories 1 AND 2 are functional and cohesive.

---

## Phase 5: User Story 3 - Discovering the Journey, Verified Credentials & Final Transmission (Priority: P3)

**Goal**: Deliver Scene V (The Journey), Scene VI (The Credential Chamber), and Scene VII (The Epilogue) detailing the pre-med to computer science transition, 11 verified credentials, and direct consultation dispatch.  
**Independent Test**: Scroll through Scene V, Scene VI, and Scene VII. Verify personal journey narrative clarity, institutional credentials accuracy and external links, and direct consultation contact points.

### Implementation for User Story 3

- [x] T015 [US3] Create Scene V (The Journey) component in `components/sections/Journey.tsx` rendering the authentic pre-med to computer science chronology from `lib/profile.ts`
- [x] T016 [P] [US3] Refactor Scene VI (The Credential Chamber) in `components/sections/Credentials.tsx` as a curated archival gallery with 11 verified institutional credentials and issuer trust strip
- [x] T017 [P] [US3] Refine Scene VII (The Epilogue) in `components/sections/Connect.tsx` with exhibition closing statement, contact channels (Email, LinkedIn, GitHub, Resume), and direct consultation dispatch
- [x] T018 [US3] Mount Threshold 4 (`architectural-seam`), Threshold 5 (`layered-plane`), and Threshold 6 (`ambient-basin`) in `app/page.tsx`
- [x] T019 [US3] Verify User Story 3 independent rendering and credential link accessibility with `npm run build`

**Checkpoint**: All seven theatrical scenes are functional and connected end-to-end.

---

## Phase 6: Orchestration, Polish & Cross-Cutting Concerns

**Purpose**: System-wide coherence, accessibility audit, and static compilation validation

- [x] T020 Complete homepage theatrical orchestration in `app/page.tsx`, removing redundant legacy sections (`TechStack`, `Skills`, `Process`, `Services`) and maintaining contiguous 7 scenes with 6 dividers
- [x] T021 [P] Audit WCAG 2.1 AA text contrast across light and dark modes in all 7 scenes in `app/globals.css`
- [x] T022 [P] Verify system-level `prefers-reduced-motion` compliance across all 7 scene entrances in `components/sections/`
- [x] T023 Execute full static compilation build (`npm run build`) ensuring all 13 routes compile cleanly per `specs/005-theatrical-stage-scenes/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — executes immediately.
- **Foundational (Phase 2)**: Depends on Phase 1 completion — blocks all scene implementations.
- **User Story 1 (Phase 3)**: Depends on Foundational completion. Serves as standalone MVP.
- **User Story 2 (Phase 4)**: Depends on Foundational completion and mounts after US1.
- **User Story 3 (Phase 5)**: Depends on Foundational completion and mounts after US2.
- **Polish (Phase 6)**: Depends on all user stories (Phases 3, 4, 5) being implemented.

### Parallel Opportunities

- In Phase 1: `T002` (`lib/chapters.ts`) and `T003` (`lib/transitions.ts`) can run in parallel.
- In Phase 2: `T005` (`MobileChapterDock.tsx`) and `T006` (`ChapterObserver.tsx`) can run in parallel.
- In Phase 3: `T008` (`Manifesto.tsx`) can be authored in parallel with `T007` (`Hero.tsx`).
- In Phase 4: `T012` (`Capabilities.tsx`) can be authored in parallel with `T011` (`Projects.tsx`).
- In Phase 5: `T016` (`Credentials.tsx`) and `T017` (`Connect.tsx`) can run in parallel with `T015` (`Journey.tsx`).
- In Phase 6: `T021` (Contrast audit) and `T022` (Reduced motion) can run in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Phase 1 (Setup) + Phase 2 (Foundational).
2. Implement Phase 3 (User Story 1: Prologue + Manifesto).
3. Verify independently via `npm run build` and browser check.

### Incremental Delivery
1. Add User Story 2 (Works + Capabilities) $\rightarrow$ Verify independent operation.
2. Add User Story 3 (Journey + Credentials + Epilogue) $\rightarrow$ Verify complete narrative.
3. Complete Phase 6 (Homepage unification, contrast audit, final static compilation).

