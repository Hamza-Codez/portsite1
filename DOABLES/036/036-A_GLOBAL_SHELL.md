# Workstream Doable `036-A` — Global Shell, CSS Foundations & Touch Guards

**Document ID**: `DOABLES/036/036-A_GLOBAL_SHELL.md`  
**Parent Phase**: [DOABLES/036/PRD.md](file:///e:/Projects/portsite1/DOABLES/036/PRD.md)  
**Sequence**: 1 of 5 (`036-A` → `036-B` → `036-C` → `036-D` → `036-E`)  
**Status**: COMPLETED (Verified)  

---

## 1. Target Files

1. [app/globals.css](file:///e:/Projects/portsite1/app/globals.css)
2. [lib/useMediaQuery.ts](file:///e:/Projects/portsite1/lib/useMediaQuery.ts)
3. [components/Navigation.tsx](file:///e:/Projects/portsite1/components/Navigation.tsx)
4. [components/SmoothScroll.tsx](file:///e:/Projects/portsite1/components/SmoothScroll.tsx)

---

## 2. Exact Technical Changes

### 2.1 [app/globals.css](file:///e:/Projects/portsite1/app/globals.css)
- Replace `overflow-x: hidden;` on `body` with `overflow-x: clip;` so `position: sticky` works reliably in iOS Safari and mobile Chromium without allowing horizontal scroll.
- Scope `.stepped-title` indentation so mobile (`< 640px`) stays flush-left (`text-indent: 0`) and desktop retains the Swiss stepped indent:
  ```css
  .stepped-title {
    text-indent: 0;
  }
  @media (min-width: 640px) {
    .stepped-title {
      text-indent: clamp(4rem, 18vw, 15rem);
    }
  }
  ```
- Define `.no-scrollbar` for horizontal touch filter strips across `/`, `/projects`, `/services`, and `/writing`:
  ```css
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  ```

### 2.2 [lib/useMediaQuery.ts](file:///e:/Projects/portsite1/lib/useMediaQuery.ts)
- Export `canHoverPointer()` (imperative check for event handlers like `onMouseEnter`) and `useCanHover()` (reactive hook backed by `useMediaQuery`) using `(hover: hover) and (pointer: fine)` so subsequent workstreams (`036-B`–`036-E`) can cleanly guard GSAP hover spotlights on touch devices.

### 2.3 [components/Navigation.tsx](file:///e:/Projects/portsite1/components/Navigation.tsx)
- Auto-close mobile drawer whenever `pathname` changes.
- Add a dismissible tap-outside backdrop (`fixed inset-0 top-14 z-30 bg-[#0A0A0B]/70 md:hidden`) behind the mobile drawer.
- Cap drawer height to `max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]` so short/landscape mobile screens can scroll the entire drawer smoothly.
- Enforce `>= 44px` WCAG touch targets on the menu toggle button (`min-w-[48px]`), all 5 route rows (`min-h-[48px]`), and all 6 `HOME_SCENES` quick-jump tiles (`grid-cols-2 sm:grid-cols-3`, `min-h-[44px] flex items-center justify-center`).

### 2.4 [components/SmoothScroll.tsx](file:///e:/Projects/portsite1/components/SmoothScroll.tsx)
- Update bottom overscroll readout to `bottom-[max(0.625rem,env(safe-area-inset-bottom))]` so it never collides with iOS Home Indicator bars.
- Complete `sectionLabels` mapping for all 7 real `/` scenes (`home`, `manifesto`, `projects`, `capabilities`, `journey`, `credentials`, `contact`).

---

## 3. Verification Criteria

- `npx tsc --noEmit` exits `0` with zero errors.
- At `360px × 640px` (and landscape `640px × 360px`), opening the mobile drawer shows a dark tap-outside backdrop, scrolls cleanly if viewport is short, and provides `≥ 44px` tap targets on every link and scene tile.
- `.stepped-title` renders flush-left at `360px` and stepped at `≥ 640px`.
