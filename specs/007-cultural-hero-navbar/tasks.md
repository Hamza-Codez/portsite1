# Tasks: Apple Park & Cultural Synthesis Hero and Navbar

**Input**: Design documents from `/specs/007-cultural-hero-navbar/`  
**Prerequisites**: [plan.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/plan.md), [spec.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/spec.md), [research.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/research.md), [data-model.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/data-model.md), [ui-contracts.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/contracts/ui-contracts.md), [quickstart.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/quickstart.md)

**Tests**: In compliance with **Constitution Articles X & XIII (Lean Verification Over Testing Ceremonies)**, no automated unit test suites or mock harnesses are generated. Verification is conducted via type soundness, production compilation (`npm run build`), and direct browser inspection per [quickstart.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/quickstart.md).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

---

## Phase 1: Setup (Design Tokens & Unimode Framework)

**Purpose**: Establish the unimode daylight design tokens and enforce system-wide light mode without dark mode variations.

- [X] T001 Configure unimode daylight design tokens and color variables in `app/globals.css`
- [X] T002 [P] Lock next-themes provider to forced light unimode (`forcedTheme="light"`) in `app/providers.tsx`
- [X] T003 [P] Create typed design token definitions and constants in `lib/tokens/unimode.ts`

---

## Phase 2: Foundational (Mathematical Cultural Geometry Foundation)

**Purpose**: Core mathematical SVG primitives that MUST be complete before user stories can render cultural-scientific backdrops.

- [X] T004 Create Kashmiri & Sindhi mathematical vector component in `components/ui/CulturalGeometryCanvas.tsx`
- [X] T005 [P] Create daylight prism refraction backdrop primitive in `components/ui/PrismaticRefraction.tsx`

**Checkpoint**: Foundation ready — user story implementation can now begin.

---

## Phase 3: User Story 1 - Luminous Architectural Hero Immersion (Priority: P1) 🎯 MVP

**Goal**: Present an uncompromising single-mode (unimode) hero exhibition that unites monolithic Cupertino minimalism with organic Kashmiri and Sindhi geometric heritage and natural science principles.

**Independent Test**: Load the landing page in browser at `http://localhost:3000`; verify the Alabaster daylight stage renders with high-contrast Obsidian typography, cultural-scientific backdrop, and zero dark mode artifacts across all viewports per [quickstart.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/quickstart.md) Scenario A & C.

### Implementation for User Story 1

- [X] T006 [P] [US1] Implement hero headline architecture, taxonomy badge, and professional thesis in `components/sections/Hero.tsx`
- [X] T007 [US1] Integrate `CulturalGeometryCanvas` and `PrismaticRefraction` behind portrait aperture in `components/sections/Hero.tsx`
- [X] T008 [P] [US1] Refactor role pillar nodes (Systems Architect, AI Systems, Full-Stack Craftsman) into tactile daylight capsules with Sindhi/Kashmiri micro-accents in `components/sections/Hero.tsx`
- [X] T009 [US1] Update primary and secondary call-to-action buttons with monolithic capsule styling (`rounded-full`), subtle sheen, and magnetic reaction in `components/sections/Hero.tsx`
- [X] T010 [US1] Reconfigure social links rail and status indicator ("Available for Selected Roles") into unimode daylight styling in `components/sections/Hero.tsx`

**Checkpoint**: User Story 1 is fully functional and delivers an independently testable, high-craft MVP hero exhibition.

---

## Phase 4: User Story 2 - Apple Park-Inspired Monolithic Capsule Navigation (Priority: P2)

**Goal**: Provide a floating, ultra-refined navigation capsule inspired by Apple Park circularity and materials, infused with delicate regional micro-accents.

**Independent Test**: Interact with navigation in isolation; verify floating pill capsule with frosted quartz blur (`backdrop-blur-2xl`), Ajrak/Kashikari micro-indicators on hover/active state, scroll compression, and mobile drawer functionality per [quickstart.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/quickstart.md) Scenario B.

### Implementation for User Story 2

- [X] T011 [P] [US2] Redesign top navigation container into floating curved pill capsule (`rounded-full`) with frosted glass optics and top sheen in `components/Navigation.tsx`
- [X] T012 [US2] Remove theme toggles (Sun/Moon icons) and replace active/hover route indicators with geometric Kashmiri jali / Sindhi Kashikari micro-rosettes in `components/Navigation.tsx`
- [X] T013 [P] [US2] Implement scroll-compression dynamics (height transition from 52px to 44px on scrollY > 40px) in `components/Navigation.tsx`
- [X] T014 [US2] Overhaul mobile navigation trigger and drawer into a frosted quartz modal sheet with spring physics and Lenis scroll-lock in `components/Navigation.tsx`

**Checkpoint**: User Stories 1 and 2 work harmoniously together.

---

## Phase 5: User Story 3 - Natural Science & Sacred Geometry Micro-Interactions (Priority: P3)

**Goal**: Elevate micro-interactions and visual accents reflecting natural science principles (wave refractions, cursor proximity physics, reduced-motion compliance).

**Independent Test**: Observe mouse hover states, ambient subtle refraction effects, and focal badge transitions within the hero space; test reduced-motion preference in browser devtools.

### Implementation for User Story 3

- [X] T015 [P] [US3] Implement cursor proximity refraction physics using Framer Motion `MotionValue` in `components/sections/Hero.tsx` and `components/ui/PrismaticRefraction.tsx`
- [X] T016 [US3] Add interactive focus and expansion states on role pillar nodes with sacred geometry micro-details in `components/sections/Hero.tsx`
- [X] T017 [US3] Implement full reduced-motion safeguards in `components/sections/Hero.tsx` and `components/Navigation.tsx` that bypass motion and render crisp static vector layout

**Checkpoint**: All three user stories are complete and responsive.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: System integration, accessibility validation, responsive stability, and production build verification.

- [ ] T018 [P] Update hero and navigation layout integration and verify threshold transition to Manifesto in `app/page.tsx`
- [ ] T019 Audit WCAG AA contrast (≥ 4.5:1 text, ≥ 3:1 display) across all hero and navbar typography in `components/sections/Hero.tsx` and `components/Navigation.tsx`
- [ ] T020 Verify mobile (<375px), tablet, and desktop (4K / ultra-wide) layout stability per `quickstart.md`
- [ ] T021 Run lean compilation verification (`npm run build`) ensuring zero TypeScript errors and flawless static generation per Constitution Article XIII

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately (T001, T002, T003).
- **Foundational (Phase 2)**: Depends on Phase 1 completion (T004, T005).
- **User Story 1 (Phase 3)**: Depends on Phase 2 completion (T006–T010). Delivers MVP!
- **User Story 2 (Phase 4)**: Can start after Phase 2 completion; integrates with US1 (T011–T014).
- **User Story 3 (Phase 5)**: Depends on US1 & US2 components (T015–T017).
- **Polish (Phase 6)**: Depends on all user stories complete (T018–T021).

### Parallel Opportunities

- **Phase 1**: `T002` (providers) and `T003` (tokens) can run in parallel with `T001` (globals.css).
- **Phase 2**: `T005` (prismatic refraction) can run in parallel with `T004` (cultural geometry canvas).
- **Phase 3 (US1)**: `T006` (headline) and `T008` (role pillars) can run in parallel.
- **Phase 4 (US2)**: `T011` (capsule styling) and `T013` (scroll compression) can run in parallel.
- **Phase 5 (US3)**: `T015` (cursor physics) can run in parallel with `T017` (reduced motion).
- **Phase 6**: `T018` (layout) can run in parallel with `T019` (contrast audit).

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Phase 1 (Tokens & Unimode) + Phase 2 (Cultural Geometry Primitives).
2. Complete Phase 3 (Hero Exhibition).
3. **Validate**: View `http://localhost:3000` to confirm the standalone luminous hero delivers high-craft impact.

### Incremental Delivery
1. Add User Story 2 (Apple Park Navigation Capsule) → Validate floating pill, micro-indicators, and drawer.
2. Add User Story 3 (Micro-interactions & Physics) → Validate cursor refraction and reduced-motion fallback.
3. Complete Phase 6 (Polish & Build Gate) → Run `npm run build` to confirm zero errors.

