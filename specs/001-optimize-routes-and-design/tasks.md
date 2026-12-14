# Tasks: Portfolio Route Optimization & Precision Design System

**Input**: Design documents from `specs/001-optimize-routes-and-design/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  
**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.  

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- All tasks include exact file paths

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Design tokens standardization, global typography, and shared TypeScript models

- [x] T001 Standardize semantic color tokens and design variables for light and dark modes in `app/globals.css` per `specs/001-optimize-routes-and-design/contracts/theme-tokens.json`
- [x] T002 [P] Update root metadata template, keywords, authors, and OpenGraph defaults in `app/layout.tsx`
- [x] T003 [P] Create unified TypeScript interfaces (`DomainOffering`, `ShowcaseProject`, `TechnicalArticle`, `Credential`) in `lib/types.ts` per `specs/001-optimize-routes-and-design/data-model.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core routing infrastructure, global error/loading boundaries, and navigation contracts

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create global sci-fi wireframe loading skeleton in `app/loading.tsx` matching the precision editorial theme
- [x] T005 [P] Implement custom branded 404 recovery terminal in `app/not-found.tsx` with a single-click return path to the home canvas
- [x] T006 [P] Implement client-side error boundary with state reset mechanism in `app/error.tsx`
- [x] T007 Update `components/Navigation.tsx` to bind the 5 canonical hubs per `specs/001-optimize-routes-and-design/contracts/navigation-routes.json`
- [x] T008 Configure clean 308 permanent redirects from legacy micro-routes (`/skills`, `/credentials`, `/education`, `/process`) to their canonical sections in `next.config.ts`

**Checkpoint**: Foundation ready - user story implementation can now proceed in priority order.

---

## Phase 3: User Story 1 - Prospective Client & Founder Solution Discovery (Priority: P1) 🎯 MVP

**Goal**: Deliver transparent multi-domain service packages, deliverables, timelines, and pre-scoped inquiry pathways for founders and clients.

**Independent Test**: Navigate to `/services` or the homepage services section, click between the 4 domain tabs, click an inquiry button, and verify the contact terminal opens with the domain pre-selected and SLA response expectations displayed.

### Implementation for User Story 1

- [x] T009 [US1] Create domain service matrix data in `lib/services.ts` conforming to the `DomainOffering` interface
- [x] T010 [P] [US1] Build responsive multi-domain bento presentation component with domain switcher tabs in `components/sections/Services.tsx`
- [x] T011 [US1] Build dedicated client services landing hub in `app/services/page.tsx` with customized SEO metadata
- [x] T012 [US1] Refine `app/page.tsx` master canvas sequence (Hero $\rightarrow$ Services $\rightarrow$ Projects $\rightarrow$ Process $\rightarrow$ TechStack $\rightarrow$ Skills $\rightarrow$ Credentials $\rightarrow$ Connect)
- [x] T013 [US1] Enhance `components/sections/Connect.tsx` to support pre-selected domain inquiries from the Services flow

**Checkpoint**: At this point, User Story 1 is fully functional and delivers an immediate commercial MVP increment.

---

## Phase 4: User Story 2 - Technical Recruiter & Engineering Lead Verification (Priority: P2)

**Goal**: Provide technical leads and recruiters with category-filtered project curation and a comprehensive biographical & academic foundation hub.

**Independent Test**: Navigate to `/projects`, toggle category filter pills (`All`, `Full-Stack`, `Frontend`, `Academic`) to verify instant counts and filtered cards, and navigate to `/about` to inspect the unified biographical narrative combining degrees, coursework, and 11 verified credentials.

### Implementation for User Story 2

- [x] T014 [US2] Update `components/sections/Projects.tsx` with reactive category filter pills (`All`, `Full-Stack`, `Frontend`, `Academic`) and active count telemetry
- [x] T015 [P] [US2] Build consolidated biographical and foundations hub in `app/about/page.tsx` integrating the Triad Manifesto, Pre-Med empirical origins, coursework, and 11 verified credentials
- [x] T016 [US2] Ensure all 11 project cards in `components/sections/Projects.tsx` provide verified live preview links and GitHub source links
- [x] T017 [US2] Add metadata and search tags to `app/projects/page.tsx` and `app/about/page.tsx`

**Checkpoint**: User Stories 1 AND 2 are functional, delivering both commercial clarity and deep technical validation.

---

## Phase 5: User Story 3 - Peer Developer & Knowledge Seeker Immersion (Priority: P3)

**Goal**: Provide an editorial publication hub and static-generated reading views for technical essays, architectural post-mortems, and engineering perspectives.

**Independent Test**: Navigate to `/writing`, filter articles by track (`AI Systems`, `Full-Stack`, `UI/UX Craft`, `Perspectives`), open `/writing/illusion-of-agency`, and verify reading time estimates, responsive typography, and discussion pathways.

### Implementation for User Story 3

- [x] T018 [US3] Verify article repository and data schema in `lib/articles.ts` with 4 pre-specced publications
- [x] T019 [P] [US3] Build interactive writing archive hub with track filtering in `app/writing/page.tsx`
- [x] T020 [US3] Implement dynamic article reading view with `generateStaticParams()` and social metadata in `app/writing/[slug]/page.tsx`
- [x] T021 [US3] Add author attribution card and consultation call-to-action footer in `app/writing/[slug]/page.tsx`

**Checkpoint**: All three user stories are complete and independently testable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility validation, contrast verification, and production compilation pass

- [x] T022 [P] Verify WCAG AAA color contrast ratios across light (`#F3F4F6`) and dark (`#0B0C0E`) modes in `app/globals.css`
- [x] T023 [P] Verify `useReducedMotion()` compliance in `components/sections/Process.tsx`, `components/sections/Projects.tsx`, and `components/sections/TechStack.tsx`
- [x] T024 Execute Next.js production build (`npm run build`) and complete `specs/001-optimize-routes-and-design/quickstart.md` validation checklist

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately - no prerequisites.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion (MVP delivery).
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion; integrates with Projects and About.
- **User Story 3 (Phase 5)**: Depends on Foundational phase completion; integrates with Writing Hub.
- **Polish (Phase 6)**: Runs after all user stories are complete.

### Parallel Opportunities

- Within Phase 1: `T002` (Metadata) and `T003` (Types) can run in parallel.
- Within Phase 2: `T005` (404), `T006` (Error boundary), and `T007` (Nav) can run in parallel.
- Once Phase 2 completes, `T010` (Services UI), `T015` (About Hub), and `T019` (Writing Hub) can be implemented in parallel.
- Within Phase 6: `T022` (Contrast check) and `T023` (Reduced motion check) can run in parallel.

---

## Implementation Strategy (MVP First)

1. **Step 1**: Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. **Step 2**: Implement User Story 1 (Phase 3) $\rightarrow$ Validate `/services` and home canvas flow independently (MVP!).
3. **Step 3**: Implement User Story 2 (Phase 4) $\rightarrow$ Validate `/projects` category filter and unified `/about` hub.
4. **Step 4**: Implement User Story 3 (Phase 5) $\rightarrow$ Validate `/writing` archive and dynamic reader.
5. **Step 5**: Run Phase 6 (Polish) $\rightarrow$ Final `npm run build` static compilation check.

