# Feature Specification: Architectural Organic Transitions & Atelier Palette

**Feature Branch**: `004-architectural-transitions`  
**Created**: 2026-11-13  
**Status**: Draft  
**Input**: PRD Section 5 ("The Architectural Transition System") & Section 9 ("Design Language — The Atelier System")

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sculptural Boundary Transitions Between Exhibition Chapters (Priority: P1)

As a portfolio visitor scrolling through the home canvas, I want the boundaries between consecutive chapters to flow seamlessly through organic silhouettes, curved planes, and architectural masks rather than abrupt straight lines, so that the experience feels like exploring a unified architectural monument.

**Why this priority**:
Core aesthetic and structural mandate of PRD §5. Eliminates the generic "stacked boxes" web pattern and establishes the immersive artistic character of The Digital Atelier.

**Independent Test**:
Can be fully tested by loading the homepage on desktop and mobile, scrolling between all consecutive chapters, and visually observing that section boundaries are sculpted, curved, or layered without horizontal overflow or rendering glitches.

**Acceptance Scenarios**:
1. **Given** a visitor scrolls from `01 — The Entrance` into `02 — The Atelier`, **When** the boundary region enters the viewport, **Then** an asymmetric sculptural arc / curved boundary gracefully transitions the lighting and depth without a hard horizontal cut.
2. **Given** a visitor scrolls from `02 — The Atelier` into `03 — The Works`, **When** crossing the boundary, **Then** an architectural contour mask smoothly introduces the project gallery.
3. **Given** a visitor transitions from `03 — The Works` through `04 — The Methodology` to `05 — The Stack`, **When** moving between chapters, **Then** layered architectural silhouettes maintain visual continuity and spatial hierarchy.
4. **Given** any viewport size (mobile 375px up to desktop 4K), **When** rendering transitions, **Then** zero horizontal scrolling or layout shifts occur.

---

### User Story 2 - Atelier Chromatic Scale & Atmospheric Lighting (Priority: P2)

As a visitor exploring the portfolio, I want a refined architectural color palette (Obsidian, Warm Marble, Antique Gold, Aegean Blue) with atmospheric background lighting that shifts with narrative purpose, so that each chapter has a distinct identity while maintaining a coherent aesthetic.

**Why this priority**:
Mandated in PRD §5.4 & §5.5 and Constitution Principle 1.2. Color must behave like architectural illumination, changing because the narrative intent has changed, while maintaining WCAG contrast.

**Independent Test**:
Can be fully tested by verifying color tokens across light and dark modes, confirming that chapter backgrounds transition through cohesive tones and text contrast remains ≥ 7:1 (WCAG AAA).

**Acceptance Scenarios**:
1. **Given** the portfolio renders in light mode, **When** examining surfaces, **Then** the primary background uses warm marble / bone tones (`#F7F3EB`, `#E9E1D3`, `bg-zinc-50`) accented by antique gold and deep charcoal.
2. **Given** the portfolio renders in dark mode, **When** examining surfaces, **Then** the background uses rich obsidian tones (`#11110F`, `#0c0d10`) with bronze and subtle aegean blue ambient highlights.
3. **Given** any transition zone where background tones blend, **When** text or interactive elements overlap, **Then** typography contrast strictly exceeds 4.5:1 (AA) and 7:1 (AAA) thresholds.

---

### User Story 3 - Lightweight SVG Mask & Silhouette Primitives (Priority: P3)

As a mobile visitor on a constrained device, I want transition effects to be lightweight, CSS/SVG-driven, and GPU-accelerated, so that scrolling remains at a steady 60fps without battery drain or lag.

**Why this priority**:
PRD §5.3 and Constitution Principle 6.1 ("Lightweight by Design") require that visual ambition must never introduce heavy JavaScript calculation or rendering thrashing.

**Independent Test**:
Can be fully tested by running Lighthouse and DevTools performance audit during scroll across all transitions to verify zero layout shifts (CLS ≤ 0.1) and zero main-thread blocking time.

**Acceptance Scenarios**:
1. **Given** a visitor scrolls continuously across all 5 chapter boundaries, **When** profiling in DevTools, **Then** transition elements use purely CSS `clip-path`, SVG vectors, or GPU-accelerated transforms (`transform: translateZ(0)`).
2. **Given** `prefers-reduced-motion` is enabled, **When** scrolling, **Then** transitions remain static structural silhouettes without parallax shifting.

---

### Edge Cases

- **Extreme Aspect Ratios (Ultra-wide 32:9 or Mobile 9:21)**: Sculptural SVG silhouettes must scale via `preserveAspectRatio="none"` or responsive viewBox geometry so curves never stretch into sharp spikes or clip content.
- **Theme Switching at Transition Boundaries**: If the user toggles dark/light theme while their viewport is centered on a transition boundary, both adjacent scenes and the transitional silhouette must switch colors instantly without flashing or showing raw white/black seams.
- **Browser Compatibility**: Where modern `clip-path` is used, a graceful fallback with layered SVG shapes must ensure older browsers render clean curved boundaries rather than broken boxes.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST implement reusable architectural transition primitives:
  - `ArchitecturalDivider`: Asymmetric sculptural arcs and layered planes placed between consecutive chapters.
  - `AtelierContour`: Organic contour lines and curved masks.
  - `AmbientBasin`: Soft architectural lighting pools that visually tether adjacent scenes.
- **FR-002**: Section boundaries between all 6 consecutive chapters on the home canvas MUST NOT be separated by straight horizontal divider lines:
  - Transition 1 (`#home` $\rightarrow$ `#services`): Asymmetric curved threshold dissolving from hero monument into atelier pavilion.
  - Transition 2 (`#services` $\rightarrow$ `#projects`): Layered architectural plane introducing the curated project gallery.
  - Transition 3 (`#projects` $\rightarrow$ `#process`): Fluid wave contour transitioning into the deterministic methodology.
  - Transition 4 (`#process` $\rightarrow$ `#tech-stack`): Sculptural seam with hairline gold accent entering credentials and tooling.
  - Transition 5 (`#tech-stack` $\rightarrow$ `#contact`): Elliptical ambient basin opening into the final transmission point.
- **FR-003**: The system MUST codify the Atelier chromatic tokens in `app/globals.css`:
  - Obsidian: `#11110F` / `var(--atelier-obsidian)`
  - Warm Marble: `#E9E1D3` / `var(--atelier-marble)`
  - Antique Gold: `#B89A62` / `var(--atelier-gold)`
  - Aegean Blue: `#496F83` / `var(--atelier-aegean)`
  - Chalk White: `#F7F3EB` / `var(--atelier-chalk)`
- **FR-004**: All transition primitives MUST be constructed using lightweight CSS (`clip-path`, gradients, pseudo-elements) and inline SVG vectors, with zero external heavy animation library dependencies.
- **FR-005**: All transition elements MUST be responsive and adaptive, ensuring zero horizontal overflow (`overflow-x: hidden`) on screens from 320px to 4K.
- **FR-006**: Text and interactive elements within or adjacent to transition regions MUST maintain a minimum 7:1 contrast ratio against the blended background in both light and dark themes.
- **FR-007**: Transition elements MUST be marked `aria-hidden="true"` and `pointer-events-none` so they never trap keyboard focus or interfere with user clicks.
- **FR-008**: Transition silhouettes MUST respect `prefers-reduced-motion` by remaining purely static architectural surfaces without parallax displacement.

---

### Key Entities

- **TransitionSilhouette**: Geometry configuration for an architectural boundary.
  - `variant`: String identifier (`"asymmetric-arc"`, `"layered-plane"`, `"fluid-contour"`, `"architectural-seam"`, `"ambient-basin"`).
  - `fillUpper`: Background color token of preceding chapter.
  - `fillLower`: Background color token of succeeding chapter.
  - `accentColor`: Optional gold/bronze hairline token.
  - `height`: Responsive height range (e.g. 48px to 120px).

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the 5 boundary transitions between the 6 chapters feature organic/architectural curves, with zero straight rectangular divider lines remaining on the home canvas.
- **SC-002**: Zero horizontal scrollbar or viewport overflow across all tested responsive widths (375px, 768px, 1024px, 1440px, 1920px).
- **SC-003**: Sustained **60fps/120fps** frame rate during continuous scrolling across all transition zones with zero layout thrashing.
- **SC-004**: Cumulative Layout Shift (CLS) remains **≤ 0.05** throughout the entire page scroll journey.
- **SC-005**: 100% of text and touch targets adjacent to transitions maintain WCAG AAA contrast ratio (> 7:1 for normal text).
- **SC-006**: Production build (`npm run build`) compiles cleanly with zero TypeScript errors or Turbopack warnings.

---

## Assumptions

- Transition components are placed at the boundary between canvas sections or integrated as end-caps within the section wrappers.
- Existing section IDs (`#home`, `#services`, `#projects`, `#process`, `#tech-stack`, `#contact`) and the Living Chapter Index (`ChapterObserver`) remain intact and unaffected.
- No automated unit testing ceremony frameworks or mock runners are required (per Constitution Principle 10.2 & 10.3); verification is empirical via build check and browser viewport validation.

