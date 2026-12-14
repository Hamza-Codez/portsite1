# Feature Specification: Synchronized Living Chapter Pagination

**Feature Branch**: `003-synchronized-chapter-pagination`  
**Created**: 2026-11-13  
**Status**: Draft  
**Input**: PRD Section 4 ("The Synchronized Pagination System — The Living Chapter Index") & Constitution Articles I–XIII (v1.1.0)

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Desktop Living Chapter Index Navigation (Priority: P1)

As a desktop visitor exploring the portfolio, I want a persistent, restrained vertical chapter rail that shows my exact location within the narrative journey, so that I can comprehend the structure of the exhibition, see my progress, and seamlessly jump to any scene with a single click.

**Why this priority**:
Core architectural differentiator defined in PRD Section 4. Eliminates the feeling of disconnected web sections by establishing a unified narrative guide ("The Living Chapter Index") that keeps the visitor oriented at all times without cluttering the screen.

**Independent Test**:
Can be fully tested by loading the homepage on desktop, scrolling through all consecutive sections to observe smooth, flicker-free chapter updates, and clicking any chapter on the rail to jump smoothly to that section.

**Acceptance Scenarios**:
1. **Given** a visitor lands on the homepage at the top, **When** the page renders, **Then** the chapter rail shows `01 — The Entrance` in an illuminated active state with a fine indicator marker.
2. **Given** a visitor scrolls downward past the hero into the philosophy section, **When** the philosophy section becomes dominant in the viewport, **Then** the active marker deterministically transitions to `02 — The Philosophy` without flickering or jitter.
3. **Given** a visitor hovers or focuses on an inactive chapter dot or label on the rail, **When** hovered, **Then** a clean editorial tooltip/label reveals the chapter title and number with high-contrast typography.
4. **Given** a visitor clicks on chapter `03 — The Works` or `06 — The Transmission`, **When** clicked, **Then** the viewport smoothly scrolls to the corresponding section anchor, the active state updates immediately, and the URL hash synchronizes cleanly without page reloads.

---

### User Story 2 - Mobile Compact Chapter Tracker & Jump Drawer (Priority: P2)

As a mobile visitor on a smartphone or tablet, I want a lightweight, non-intrusive progress counter displaying my current chapter and total narrative depth, with an optional one-tap chapter drawer, so that I can navigate efficiently without a desktop rail encroaching on limited screen width.

**Why this priority**:
PRD §4.3 and Constitution Principle 7.1 mandate mobile-first responsive architecture. Narrow viewports cannot fit a permanent vertical rail, requiring an adaptive, touch-friendly progress indicator.

**Independent Test**:
Can be fully tested on viewports under 768px by verifying that the desktop vertical rail is hidden, a compact chapter indicator (e.g., `03 / 06 — The Works`) appears at the screen edge/dock, and tapping it expands an accessible modal/drawer of all chapters.

**Acceptance Scenarios**:
1. **Given** a visitor accesses the homepage on a mobile device (< 768px wide), **When** scrolling through sections, **Then** a compact floating or docked pill displays the current chapter formatted as `[Current] / [Total] — [Chapter Name]`.
2. **Given** the mobile chapter indicator is visible, **When** the visitor taps it, **Then** a sleek, accessible chapter drawer opens displaying all available narrative chapters with touch-friendly target areas (≥ 44px height).
3. **Given** the chapter drawer is open, **When** the visitor taps any chapter item, **Then** the drawer dismisses smoothly and the viewport scrolls to the chosen section.

---

### User Story 3 - Direct Anchor Links & Deep-Link Synchronization (Priority: P3)

As a visitor arriving via a shared link containing a hash (e.g. `/#projects` or `/#contact`), I want the page to automatically scroll to that target section and activate the exact corresponding chapter index, so that external references land on the intended chapter predictably.

**Why this priority**:
Ensures external navigability, bookmarks, and sharing integrity while maintaining synchronization between browser history and the living chapter index (PRD §4.4, Constitution Principle 2.1).

**Independent Test**:
Can be fully tested by entering `/#projects` directly into the browser URL and verifying that the page lands on `#projects` and chapter `03 — The Works` is immediately marked as active.

**Acceptance Scenarios**:
1. **Given** a visitor opens the portfolio with an anchor hash in the URL, **When** the page finishes initial render, **Then** the viewport lands precisely at the targeted section without awkward double-jumping.
2. **Given** a visitor scrolls between chapters, **When** an active chapter transition occurs, **Then** the browser URL hash updates via shallow history replace so the URL can be copied/shared at any moment.
3. **Given** a visitor clicks browser Back or Forward buttons, **When** history changes, **Then** the chapter index immediately updates to reflect the history destination.

---

### Edge Cases

- **Fast Rapid Scrolling / Momentum Flick**: When a user rapidly flings or scrolls the page through 4 sections in half a second, the chapter indicator must not strobe, queue up cascading animation lags, or freeze on an intermediate chapter; it must smoothly settle on the final settled dominant section.
- **Two Sections Simultaneously Visible (Split Viewport)**: When two adjacent sections both occupy approximately 50% of the viewport, the system must apply a deterministic threshold formula (e.g., section closest to the top 35% reading zone) to prevent erratic toggling.
- **Reduced Motion Preference**: When `prefers-reduced-motion: reduce` is active in the visitor's operating system, clicking a chapter MUST jump instantly to the section anchor rather than animating smooth scroll, and visual transitions must use opacity without positional drift.
- **Extremely Short Viewports (Landscape Mobile / Small Laptops)**: If viewport height is under 500px, the desktop rail must automatically collapse labels to minimal numeric pips or switch to the compact indicator to prevent vertical overflow clipping.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST register stable identifiers for all narrative chapters on the homepage:
  - Chapter 01: `#hero` (`The Entrance`)
  - Chapter 02: `#about` (`The Philosophy`)
  - Chapter 03: `#projects` (`The Works`)
  - Chapter 04: `#services` (`The Atelier`)
  - Chapter 05: `#tech` (`The Credentials & Stack`)
  - Chapter 06: `#contact` (`The Transmission`)
- **FR-002**: The system MUST employ a single-source-of-truth observer mechanism to monitor section visibility, completely avoiding continuous scroll event polling on the main execution thread.
- **FR-003**: On desktop viewports (≥ 1024px), the system MUST render a persistent vertical chapter rail fixed along the viewport edge with minimal visual footprint.
- **FR-004**: Each chapter item in the rail MUST feature an active visual indicator (accent color marker / glowing pip), a numeric index (`01` through `06`), and accessible label text.
- **FR-005**: On mobile viewports (< 768px), the system MUST hide the desktop vertical rail and display a compact progress indicator reflecting the current active chapter.
- **FR-006**: The mobile progress indicator MUST support an expandable chapter menu/drawer with touch-accessible targets of at least 44×44px.
- **FR-007**: Clicking or activating any chapter MUST navigate smoothly to the corresponding section header with proper scroll offset accounting for any fixed header navigation.
- **FR-008**: The system MUST update the active chapter indicator deterministically without flickering when scrolling across boundaries.
- **FR-009**: The chapter rail and drawer MUST be fully navigable via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`) with visible high-contrast focus rings.
- **FR-010**: All chapter indicators, labels, and tooltips MUST meet WCAG AAA contrast standards (> 7:1 for normal text against background).
- **FR-011**: The system MUST support deep linking via URL hashes (`/#about`, `/#projects`, etc.), synchronizing the active chapter immediately upon initial page arrival.
- **FR-012**: The system MUST respect user motion preferences by replacing animated smooth scrolls with instant navigation when `prefers-reduced-motion` is enabled.

---

### Key Entities

- **Chapter**: Represents a narrative chapter scene on the homepage.
  - `id`: Stable string identifier matching section HTML id (e.g. `"hero"`, `"about"`, `"projects"`).
  - `number`: Two-digit formatted string (e.g. `"01"`, `"02"`).
  - `title`: Short title displayed in navigation (e.g. `"The Entrance"`, `"The Works"`).
  - `subtitle`: Brief contextual description shown on hover/focus.
- **ChapterState**: Live navigation state managed by the observer.
  - `activeChapterId`: String identifier of currently dominant visible chapter.
  - `progress`: Number between 0 and 1 indicating overall narrative scroll progress.
  - `isDrawerOpen`: Boolean indicating whether the mobile chapter drawer is expanded.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Chapter activation responds within **50ms** of a section becoming the dominant reading zone during standard scrolling.
- **SC-002**: Direct chapter click navigation reaches the target section anchor in **≤ 600ms** (or **0ms** instant jump under reduced-motion).
- **SC-003**: The entire chapter pagination system adds **zero frame drops** during scroll (maintains steady 60fps / 120fps on modern displays).
- **SC-004**: Zero flickering or double-triggering observed during 100 consecutive scroll passes across section boundaries.
- **SC-005**: 100% of chapters on the rail and mobile drawer are accessible via keyboard navigation with visible focus states.
- **SC-006**: Clean production build (`npm run build`) with zero TypeScript, Turbopack, or hydration warnings.

---

## Assumptions

- The homepage currently hosts the core narrative sections (`#hero`, `#about`, `#projects`, `#services`, `#tech`, `#contact`).
- Fixed header navigation (`components/Navigation.tsx`) remains functional and coordinates with the chapter rail without visual collision or z-index conflicts.
- Section elements have appropriate `scroll-margin-top` or top offsets so scrolling to an anchor does not obscure section headings beneath fixed banners.
- No automated unit testing ceremony frameworks or mock runners are required (per Constitution Principle 10.2 & 10.3); verification will be verified via production build compilation and hands-on browser validation.

