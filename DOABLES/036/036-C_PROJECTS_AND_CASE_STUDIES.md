# Workstream Doable `036-C` — Projects Archive & Case Study Detail Mobile Responsiveness (`/projects` & `/projects/[slug]`)

**Document ID**: `DOABLES/036/036-C_PROJECTS_AND_CASE_STUDIES.md`  
**Parent Phase**: [DOABLES/036/PRD.md](file:///e:/Projects/portsite1/DOABLES/036/PRD.md)  
**Sequence**: 3 of 5 (`036-A` ✓ → `036-B` ✓ → **`036-C`** → `036-D` → `036-E`)  
**Status**: COMPLETED (Verified)  

---

## 1. Target Files

1. [components/projects/ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx)
2. [components/projects/CuratedProjectGallery.tsx](file:///e:/Projects/portsite1/components/projects/CuratedProjectGallery.tsx)
3. [components/projects/CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx)
4. [components/projects/3d-stages/CaseStudyArchitectureStage.tsx](file:///e:/Projects/portsite1/components/projects/3d-stages/CaseStudyArchitectureStage.tsx)
5. [components/projects/ArchitectureDiagram.tsx](file:///e:/Projects/portsite1/components/projects/ArchitectureDiagram.tsx)
6. [components/projects/AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx)

---

## 2. Exact Component Changes

### 2.1 [ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx)
- Add `flex-wrap gap-2` on top perimeter bar (`01 / ARCHIVE` + `10 SYSTEMS INDEXED // 2026`) so labels never collide at `360px`.
- Convert category filters into a single-row horizontally scrollable strip on mobile (`flex items-center gap-2 overflow-x-auto no-scrollbar whitespace-nowrap -mx-1 px-1`) with `min-h-[40px]` buttons.
- Enforce `min-h-[40px]` on `GALLERY | INDEX` view switcher buttons and upgrade remaining `#8A8A8E` muted labels to high-contrast `#FFFFFF`.

### 2.2 [CuratedProjectGallery.tsx](file:///e:/Projects/portsite1/components/projects/CuratedProjectGallery.tsx)
- **Fix INDEX View Mobile Blind Spot**: Move the Carbon Obsidian live preview plate to `order-first lg:order-none` so on `< lg` screens it sits immediately *above* the selectable rows — every tap gives instant visible feedback.
- **Readable Mobile Index Rows**: Switch index row layout from cramped `grid-cols-12` to a clean 2-line flex stack on mobile (`flex flex-col gap-1.5 sm:grid sm:grid-cols-12 sm:items-center sm:gap-3`, `min-h-[52px]`) so titles never truncate into unreadable fragments on `360px`.
- Guard gallery card & index row `onMouseEnter` / `onMouseLeave` handlers with `canHoverPointer()`.

### 2.3 [CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx)
- Add `flex-wrap gap-2` on the top back-navigation bar (`← ARCHIVE // PROJECTS` + `EXHIBIT // {year}`).
- Make `LIVE DEMONSTRATION ↗` and `SOURCE REPOSITORY ↗` buttons `w-full sm:w-auto text-center min-h-[44px] inline-flex items-center justify-center` on mobile.

### 2.4 [CaseStudyArchitectureStage.tsx](file:///e:/Projects/portsite1/components/projects/3d-stages/CaseStudyArchitectureStage.tsx)
- **Eliminate Mobile WebGL Scroll Trap**: Using `useCanHover()`, default touch-only devices to scroll-safe mode (`isOrbitUnlocked = false`), placing a transparent `touch-pan-y` scroll-passthrough overlay over `<Canvas>` paired with a crisp `0px` bottom-right toggle button (`UNLOCK 3D ORBIT` / `LOCK SCROLL`, `min-h-[38px]`). Desktop pointers retain immediate orbit interaction.
- Use responsive canvas height `h-[240px] sm:h-[340px] md:h-[390px]`, `min-h-[38px]` control bar buttons, and `flex-wrap gap-2` telemetry footer so mobile never overflows horizontally.

### 2.5 [ArchitectureDiagram.tsx](file:///e:/Projects/portsite1/components/projects/ArchitectureDiagram.tsx)
- Add `flex-wrap gap-2` to schematic header, guard hover highlighting with `canHoverPointer()` (allowing tap-to-highlight via `onClick`), and upgrade node role copy from `text-xs` to `text-[14px]`.

### 2.6 [AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx)
- Change `NEXT EXHIBIT` card alignment from `text-right` to `text-left sm:text-right` so stacked mobile cards share consistent left alignment.
- Make `INITIATE DIRECT INQUIRY →` CTA `w-full sm:w-auto text-center min-h-[44px] inline-flex items-center justify-center` on mobile and guard traversal hover elevations with `canHoverPointer()`.

---

## 3. Verification Criteria

- `npx tsc --noEmit` exits `0` with zero errors.
- At `360px × 800px` on `/projects` (`GALLERY` & `INDEX`) and `/projects/aperture`:
  - Zero horizontal overflow; `INDEX` preview updates immediately above the rows on tap.
  - Touch-scrolling past the 3D topology workbench scrolls the page smoothly until `UNLOCK 3D ORBIT` is explicitly tapped.
  - All primary buttons and traversal cards align cleanly with `≥ 44px` tap targets.
