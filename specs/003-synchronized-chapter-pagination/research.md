# Technical Research & Architectural Decisions: Synchronized Living Chapter Pagination

**Feature**: `003-synchronized-chapter-pagination`  
**Date**: 2026-11-13  
**Status**: Completed

---

## 1. Viewport Observation & Scroll Synchronization

### Decision
Use a centralized, single-instance `IntersectionObserver` with calibrated `rootMargin` (`-25% 0px -45% 0px`) and an active activation threshold matrix, coupled with Lenis smooth scroll tracking.

### Rationale
- **Zero Polling Overhead**: Traditional `window.addEventListener('scroll')` handlers trigger on every frame, causing style recalculations and layout thrashing unless aggressively throttled. An `IntersectionObserver` offloads visibility calculation to the browser's compositor thread, maintaining a solid 60fps/120fps.
- **Elimination of Boundary Flickering**: When adjacent sections transition, a standard 50% threshold can oscillate if two sections share the screen. A calibrated `rootMargin` (`-25% 0px -45% 0px`) creates a single "reading zone" centered between 25% from the top and 45% from the bottom of the viewport. Exactly one section dominates this zone at any point in time.
- **Lenis Integration**: The application already uses Lenis smooth scroll (`useLenis` in `@/components/Navigation.tsx`). Integrating `lenis.scrollTo(target, { offset: -64 })` provides cinematic, architectural scrolling that respects user deceleration curves.

### Alternatives Considered
- *Framer Motion `useScroll` with individual element transforms*: Rejected because running multiple continuous scroll motion values across 6 sections creates excessive listener overhead and potential hydration mismatch.
- *Raw Scroll Listener with `getBoundingClientRect()`*: Rejected because invoking `getBoundingClientRect` during scroll causes forced synchronous layouts (jank).

---

## 2. Desktop Presentation: The Living Chapter Rail

### Decision
Render a persistent, fixed-position vertical chapter rail along the right viewport edge (`fixed right-6 top-1/2 -translate-y-1/2 z-40`), featuring minimal geometric numerals (`01`–`06`), active hairline status pips, and expanding typographic tooltips on hover/focus.

### Rationale
- **Minimal Spatial Intrusion**: A rail width of ~36px keeps screen real estate open for portfolio content while providing continuous spatial orientation.
- **Architectural Aesthetic**: Clean monospace numbering (`font-mono text-[11px]`) and an illuminated accent indicator reflect the "monumental but restrained" direction of PRD §1.1.
- **WCAG High Contrast**: Active chapters render in `text-black dark:text-white` with a solid high-contrast bar (`bg-black dark:bg-white`), while inactive chapters remain legible at `text-neutral-500 dark:text-neutral-400` (> 4.5:1 ratio).

### Alternatives Considered
- *Horizontal Top Progress Bar*: Rejected as a standalone solution because a horizontal bar does not distinguish individual scenes or provide direct random-access jump targets.
- *Floating Action Bubble*: Rejected because it conceals chapter names behind a tap, violating the narrative visibility goal.

---

## 3. Mobile Presentation: Compact Tracker & Slide Drawer

### Decision
On viewports `< 768px`, replace the fixed vertical rail with a docked floating status pill (`fixed bottom-6 left-1/2 -translate-x-1/2 z-40`) displaying `0X / 06 — [Chapter Name]`, which expands into a bottom sheet / drawer on tap.

### Rationale
- **Screen Real Estate Protection**: Mobile screens cannot accommodate a 40px right rail without crowding content and risking accidental touches.
- **Touch Ergonomics**: Positioning the progress indicator near the thumb zone (bottom center) allows effortless one-handed inspection and chapter switching.
- **Touch Target Accessibility**: The expanded drawer presents full-width chapter rows with minimum 48px height, satisfying mobile touch target guidelines (WCAG 2.5.5).

### Alternatives Considered
- *Mobile Header Sub-bar*: Clutters the existing fixed navigation header.
- *Hiding Chapter Navigation Completely on Mobile*: Violates Constitution Principle 7.1 ("Responsive by Construction").

---

## 4. History, Deep Linking & Reduced Motion

### Decision
- Synchronize active chapters to URL hashes using `window.history.replaceState` without triggering Next.js router re-renders.
- Detect `prefers-reduced-motion: reduce`: When active, bypass Lenis animated scrolling and execute instant jumps via native `element.scrollIntoView({ behavior: 'auto' })`.

### Rationale
- **Shareability**: Visitors can copy the URL at any time (e.g. `domain.com/#projects`) and share that exact scene.
- **Zero Route Thrashing**: Using Next.js `router.push()` for hash changes triggers route validation and scroll restoration checks. `window.history.replaceState` updates the address bar cleanly with zero side-effects.
- **Accessibility Compliance**: Constitution Principle 8.4 mandates that all motion must respect reduced-motion preferences.

### Alternatives Considered
- *Next.js `router.replace(hash)`*: Causes unnecessary component tree re-evaluations on scroll.

