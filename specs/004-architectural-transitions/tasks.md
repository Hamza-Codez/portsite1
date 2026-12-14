---
description: "Actionable, dependency-ordered tasks for Architectural Organic Transitions & Atelier Palette"
---

# Tasks: Architectural Organic Transitions & Atelier Palette

**Feature Directory**: `specs/004-architectural-transitions`  
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)  
**Governing Authority**: `.specify/memory/constitution.md` (v1.1.0)

**Organization**: Tasks are grouped strictly by user story to enable independent implementation and empirical verification without automated test suite ceremonies.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Parallelizable (different files, no cross-dependencies)
- **[Story]**: User story identifier (`[US1]`, `[US2]`, `[US3]`)

---

## Phase 1: Setup (Atelier Palette Tokens & Transition Registry)

**Purpose**: Codify chromatic tokens and define transition configurations.

- [x] T001 [P] Codify Atelier chromatic tokens (`--atelier-obsidian`, `--atelier-marble`, `--atelier-gold`, `--atelier-aegean`, `--atelier-chalk`) with dark/light mode mapping in `app/globals.css`
- [x] T002 [P] Define `TransitionConfig` interface and static `TRANSITIONS` registry (5 threshold configurations) in `lib/transitions.ts`

---

## Phase 2: Foundational (Transition Primitives Engine)

**Purpose**: Build reusable SVG silhouette and ambient basin components.

**⚠️ CRITICAL**: Blocks all user stories. Establishes lightweight vector silhouettes with zero runtime dependencies.

- [x] T003 Build polymorphic `ArchitecturalDivider` component in `components/transitions/ArchitecturalDivider.tsx` rendering vector path geometry (`asymmetric-arc`, `layered-plane`, `fluid-wave`, `architectural-seam`) with responsive `viewBox="0 0 1440 120"` and `preserveAspectRatio="none"`
- [x] T004 Build `AmbientBasin` component in `components/transitions/AmbientBasin.tsx` providing atmospheric illumination pools between dark and light chapter environments

**Checkpoint**: Foundation ready — Transition primitives are ready for section boundary insertion.

---

## Phase 3: User Story 1 - Sculptural Boundary Transitions Between Exhibition Chapters (Priority: P1) 🎯 MVP

**Goal**: Replace all straight horizontal section dividers with the 5 sculpted architectural threshold boundaries across the home canvas.

**Independent Test**: Load `http://localhost:3000` on desktop; scroll between consecutive chapters and visually confirm that all 5 thresholds feature organic curves and zero straight cuts.

### Implementation for User Story 1
- [x] T005 [P] [US1] Implement Threshold 1 (`asymmetric-arc`) with antique gold hairline accent connecting Hero (`#home`) to Services (`#services`) in `components/transitions/ArchitecturalDivider.tsx`
- [x] T006 [P] [US1] Implement Threshold 2 (`layered-plane`) connecting Services (`#services`) to Projects (`#projects`) in `components/transitions/ArchitecturalDivider.tsx`
- [x] T007 [P] [US1] Implement Threshold 3 (`fluid-wave`) connecting Projects (`#projects`) to Process (`#process`) in `components/transitions/ArchitecturalDivider.tsx`
- [x] T008 [P] [US1] Implement Threshold 4 (`architectural-seam`) with gold accent connecting Process (`#process`) to TechStack (`#tech-stack`) in `components/transitions/ArchitecturalDivider.tsx`
- [x] T009 [US1] Mount the 5 `ArchitecturalDivider` thresholds between canvas sections in `app/page.tsx` eliminating all straight divider lines

**Checkpoint**: User Story 1 (MVP) is fully functional — all 5 boundaries flow through organic architectural curves.

---

## Phase 4: User Story 2 - Atelier Chromatic Scale & Atmospheric Lighting (Priority: P2)

**Goal**: Integrate the Atelier chromatic scale (Obsidian, Warm Marble, Antique Gold, Aegean Blue) across section surfaces and atmospheric ambient basins.

**Independent Test**: Verify surfaces in both light and dark modes; confirm warm marble tones on light mode and obsidian tones on dark mode with high contrast.

### Implementation for User Story 2
- [x] T010 [P] [US2] Apply Atelier surface tokens across section wrappers in `components/sections/Hero.tsx`, `components/sections/Services.tsx`, `components/sections/Projects.tsx`, `components/sections/Process.tsx`, and `components/sections/Connect.tsx`
- [x] T011 [US2] Mount `AmbientBasin` threshold between TechStack (`#tech-stack`) and Connect (`#contact`) in `app/page.tsx` creating atmospheric illumination into the final chapter

**Checkpoint**: User Stories 1 AND 2 are complete — rich architectural color palette harmonizes with organic boundaries.

---

## Phase 5: User Story 3 - Lightweight SVG Mask & Silhouette Primitives (Priority: P3)

**Goal**: Guarantee 60fps GPU-accelerated rendering, zero horizontal overflow (`overflow-x: hidden`), and `prefers-reduced-motion` compliance.

**Independent Test**: Run mobile viewport audit (375px to 768px); verify zero horizontal scrollbar and sustained 60fps scroll.

### Implementation for User Story 3
- [x] T012 [P] [US3] Add GPU compositing layer (`transform: translateZ(0)`), `pointer-events-none`, and `aria-hidden="true"` to all transition SVG containers in `components/transitions/ArchitecturalDivider.tsx`
- [x] T013 [US3] Enforce `w-full overflow-hidden block select-none` across all transition containers preventing horizontal scrollbars across all screen widths in `components/transitions/ArchitecturalDivider.tsx`

**Checkpoint**: Transitions are lightweight, performant, and fully responsive.

---

## Phase 6: Polish & Cross-Cutting Verification

**Purpose**: Confirm text contrast integrity, verify responsive layouts, and validate zero build errors per Constitution v1.1.0.

- [x] T014 Audit text contrast ratios (> 7:1) for all typography and interactive controls adjacent to transition zones in both light and dark themes
- [x] T015 Execute empirical verification suite: verify `npm run build` succeeds with zero errors and validate desktop and mobile scenarios per `quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies
1. **Phase 1 (Setup)**: Can start immediately. Defines `app/globals.css` tokens and `lib/transitions.ts`.
2. **Phase 2 (Foundational)**: Depends on Phase 1 completion. Implements `ArchitecturalDivider.tsx` and `AmbientBasin.tsx`. BLOCKS all user stories.
3. **Phase 3 (User Story 1 - Sculptural Boundaries)**: Depends on Phase 2. Delivers the core MVP.
4. **Phase 4 (User Story 2 - Atelier Palette)**: Depends on Phase 2 and 3.
5. **Phase 5 (User Story 3 - Lightweight Performance)**: Refines vector rendering.
6. **Phase 6 (Polish & Verification)**: Depends on all user stories being implemented.

### Parallel Execution Opportunities
- `T001` & `T002` can be executed in parallel.
- `T005`, `T006`, `T007`, `T008` can be authored in parallel within the divider component.
- `T010` & `T012` can run in parallel.

---

## Implementation Strategy: MVP First

1. **Step 1**: Complete Phase 1 (`T001`, `T002`) & Phase 2 (`T003`, `T004`).
2. **Step 2**: Complete Phase 3 (`T005`–`T009`) $\rightarrow$ Organic boundaries MVP is fully operational.
3. **Step 3**: Complete Phase 4 (`T010`, `T011`) $\rightarrow$ Atelier palette and ambient basins integrated.
4. **Step 4**: Complete Phase 5 (`T012`, `T013`) $\rightarrow$ Performance and responsive overflow secured.
5. **Step 5**: Complete Phase 6 (`T014`, `T015`) $\rightarrow$ Zero-error production build verified.
