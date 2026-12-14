---
description: "Actionable, dependency-ordered tasks for Synchronized Living Chapter Pagination"
---

# Tasks: Synchronized Living Chapter Pagination

**Feature Directory**: `specs/003-synchronized-chapter-pagination`  
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)  
**Governing Authority**: `.specify/memory/constitution.md` (v1.1.0)

**Organization**: Tasks are grouped strictly by user story to enable independent implementation and empirical verification without automated test suite ceremonies.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Parallelizable (different files, no cross-dependencies)
- **[Story]**: User story identifier (`[US1]`, `[US2]`, `[US3]`)

---

## Phase 1: Setup (Shared Data & Section Anchors)

**Purpose**: Establish the typed registry and verify HTML section anchor targets across the homepage canvas.

- [x] T001 Define `ChapterItem` interface and static `CHAPTERS` registry (6 chapters: `home`, `services`, `projects`, `process`, `tech-stack`, `contact`) in `lib/chapters.ts`
- [x] T002 Verify and add `id` anchors and `scroll-mt-20 md:scroll-mt-24` attributes to all 6 canvas sections in `components/sections/Hero.tsx`, `components/sections/Services.tsx`, `components/sections/Projects.tsx`, `components/sections/Process.tsx`, `components/sections/TechStack.tsx`, and `components/sections/Connect.tsx`

---

## Phase 2: Foundational (Visibility Observation Engine)

**Purpose**: Core visibility tracking and scroll synchronization infrastructure that MUST be complete before UI components mount.

**⚠️ CRITICAL**: Blocks all user stories. Employs zero-polling `IntersectionObserver` with calibrated reading zone (`rootMargin: -25% 0px -45% 0px`).

- [x] T003 Implement centralized `ChapterObserver` React context and hook (`useChapterNavigation`) in `components/navigation/ChapterObserver.tsx` managing `activeChapterId`, `activeIndex`, and observer registration
- [x] T004 Implement URL hash synchronizer (`window.history.replaceState`) and reduced-motion handler (`useReducedMotion` / `window.matchMedia`) in `components/navigation/ChapterObserver.tsx`

**Checkpoint**: Foundation ready — Chapter state updates deterministically during scroll without main-thread polling.

---

## Phase 3: User Story 1 - Desktop Living Chapter Index Navigation (Priority: P1) 🎯 MVP

**Goal**: Deliver a persistent, restrained vertical chapter rail along the right edge of desktop viewports (`≥ 1024px`) with active illuminated indicators, numeric/Roman markers, and smooth anchor jumps.

**Independent Test**: Load `http://localhost:3000` on desktop; verify right rail displays chapters `01` through `06`, transitions active marker cleanly across sections, and scrolls smoothly on click.

### Implementation for User Story 1
- [x] T005 [P] [US1] Build desktop vertical chapter rail component layout (`fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4`) in `components/navigation/ChapterRail.tsx`
- [x] T006 [P] [US1] Implement active chapter marker animation, Roman/numeric pips, and expanding typographic tooltips (`text-black dark:text-white` with WCAG AAA contrast) in `components/navigation/ChapterRail.tsx`
- [x] T007 [US1] Wire click and keyboard (`Enter`/`Space`) activation with Lenis smooth scrolling (`lenis.scrollTo`) and header offset in `components/navigation/ChapterRail.tsx`
- [x] T008 [US1] Mount `ChapterObserver` provider and `ChapterRail` inside `app/page.tsx` wrapping the homepage sections

**Checkpoint**: User Story 1 (MVP) is fully functional and verifiable on desktop screens.

---

## Phase 4: User Story 2 - Mobile Compact Chapter Tracker & Jump Drawer (Priority: P2)

**Goal**: Deliver a thumb-friendly floating progress pill (`0X / 06 — [Chapter Name]`) on mobile screens (`< 768px`) with an expandable slide-up drawer for touch navigation.

**Independent Test**: Toggle DevTools mobile view (< 768px); verify right rail is hidden, bottom dock pill tracks active chapter, and tapping pill opens drawer with accessible $\ge 48\text{px}$ touch targets.

### Implementation for User Story 2
- [x] T009 [P] [US2] Build compact floating status pill component (`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex lg:hidden`) in `components/navigation/MobileChapterDock.tsx`
- [x] T010 [US2] Implement slide-up chapter navigation drawer with backdrop blur, full chapter list, and accessible escape/dismiss handlers in `components/navigation/MobileChapterDock.tsx`
- [x] T011 [US2] Mount `MobileChapterDock` inside `app/page.tsx` synchronized with `ChapterObserver` context

**Checkpoint**: User Stories 1 AND 2 are functional across both desktop and mobile viewports.

---

## Phase 5: User Story 3 - Direct Anchor Links & Deep-Link Synchronization (Priority: P3)

**Goal**: Enable direct cold URL hash arrivals (e.g. `/#projects`) and browser Back/Forward (`popstate`) navigation to seamlessly jump to and activate the matching chapter.

**Independent Test**: Enter `/#services` or `/#contact` directly in browser address bar; verify page loads directly at the target anchor with corresponding chapter highlighted.

### Implementation for User Story 3
- [x] T012 [US3] Implement cold deep-link hash detector on component mount in `components/navigation/ChapterObserver.tsx` scrolling to target section and setting initial active chapter
- [x] T013 [US3] Add `popstate` event listener in `components/navigation/ChapterObserver.tsx` to synchronize chapter highlight when visitor uses browser Back and Forward buttons

**Checkpoint**: Deep-linking, history navigation, and sharing work flawlessly.

---

## Phase 6: Polish & Cross-Cutting Verification

**Purpose**: Coordinate z-index layers, verify accessibility, and confirm production build integrity per Constitution v1.1.0.

- [x] T014 Verify z-index hierarchy and pointer-events compatibility across `ChapterRail`, `MobileChapterDock`, `Navigation.tsx`, and `CustomCursor.tsx`
- [x] T015 Execute empirical verification suite: verify `npm run build` succeeds with zero errors and validate desktop and mobile scenarios per `quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies
1. **Phase 1 (Setup)**: Can start immediately. Defines `lib/chapters.ts` and prepares anchor IDs.
2. **Phase 2 (Foundational)**: Depends on Phase 1 completion. Implements `ChapterObserver.tsx`. BLOCKS all user stories.
3. **Phase 3 (User Story 1 - Desktop Rail)**: Depends on Phase 2. Delivers the core MVP.
4. **Phase 4 (User Story 2 - Mobile Dock)**: Depends on Phase 2. Integrates with `ChapterObserver`.
5. **Phase 5 (User Story 3 - Deep Linking)**: Depends on Phase 2 and 3. Refines hash handling.
6. **Phase 6 (Polish & Verification)**: Depends on all user stories being implemented.

### Parallel Execution Opportunities
- `T001` & `T002` can be executed in parallel.
- `T005` (Rail layout) & `T006` (Rail animations/tooltips) can be authored in parallel.
- `T009` (Mobile pill) can be drafted in parallel with `T005` once Phase 2 is complete.

---

## Implementation Strategy: MVP First

1. **Step 1**: Complete Phase 1 (`T001`, `T002`) & Phase 2 (`T003`, `T004`).
2. **Step 2**: Complete Phase 3 (`T005`–`T008`) $\rightarrow$ Desktop MVP is fully operational.
3. **Step 3**: Complete Phase 4 (`T009`–`T011`) $\rightarrow$ Mobile experience is fully responsive.
4. **Step 4**: Complete Phase 5 (`T012`, `T013`) $\rightarrow$ Deep-linking and history navigation complete.
5. **Step 5**: Complete Phase 6 (`T014`, `T015`) $\rightarrow$ Zero-error production build verified.
