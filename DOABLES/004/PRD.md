# Product Requirements Document (PRD) — Phase 004: Smooth Scroll Physics, Spring-Damped Gallery & CSS Motion Unblocking

**Document ID**: `DOABLES/004/PRD.md`  
**Phase**: 004 (Audit 002 — Phase 1)  
**Source Audit**: [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md)  
**Status**: APPROVED FOR IMPLEMENTATION  
**Target Milestone**: Uninterrupted Smooth Scroll, Spring-Damped Horizontal Gallery & Ergonomic `/services` Entry  

---

## 1. Problem Statement & Background

From [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md#3-deep-dive-finding-2-smooth-scroll-physics-css-kill-switches--scroll-ergonomics), three motion and scroll bottlenecks degrade the portfolio's tactile polish:

1. **Global CSS Reduced-Motion Kill-Switch (`app/globals.css`, L336–347)**:
   - A global `@media (prefers-reduced-motion: reduce)` rule applies `animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important;` to `*`, `*::before`, `*::after`.
   - On Windows 10/11 machines where OS window animations are disabled for desktop snappiness, Chromium activates `prefers-reduced-motion: reduce`, killing every CSS card hover transition (`transition-all duration-300`), hover lift (`hover:-translate-y-1.5`), image scale (`group-hover:scale-105`), and status pulse (`animate-pulse`) across the entire site.
2. **Stiff Linear Horizontal Scroll & Cramped Card Geometry in Scene III (`components/sections/Projects.tsx`)**:
   - Horizontal translation `x` and the bottom progress bar bind directly to raw linear `scrollYProgress` via `useTransform` without a `useSpring` physics damper, causing wheel notches to step rigidly instead of gliding with natural inertia.
   - Project cards inside the `100dvh` sticky viewport are overly compressed (`h-[282px]..h-[292px]`, `rounded-xl`, `p-3`, `h-[118px]` preview window with a heavy `1.5px` black border), leaving excess empty vertical space on desktop while pinching card content.
3. **The `320vh` Vertical Scroll Lock on `/services` (`components/services/PavilionHeader.tsx`, L637)**:
   - `PavilionHeader` locks the viewport for `320vh` (3.2 full screens of scrolling) just to cycle through 4 tabs (`01`–`04`) in the right-hand instrument while the left-hand hero text remains static, delaying access to the actual Service Pavilions.

---

## 2. Goals & Success Criteria

### Quantitative Metrics
- **CSS Transition Blocking**: **0** global `!important` transition/animation overrides in `app/globals.css`.
- **Spring Physics Damping**: Horizontal gallery track `x` and progress indicator driven by `useSpring` (`stiffness: 105, damping: 28, mass: 0.35`).
- **Project Card Proportions**: Outer radius upgraded to `rounded-2xl` (`16px`), card height expanded to `h-[325px] sm:h-[335px] lg:h-[345px]`, preview chamber expanded to `h-[142px] sm:h-[148px]` with `rounded-xl` and direct `<Link>` clickability.
- **Services Hero Scroll Track**: Reduced from `lg:h-[320vh]` to `lg:h-[175vh]` (~45% less dead scroll distance before reaching `AISystemsPavilion`).
- **Build Status**: `npx tsc --noEmit` and `npm run build` succeed with **0 errors**.

### Qualitative Metrics
- Silky, spring-damped horizontal card movement in Scene III that glides to a gentle stop when wheel or trackpad scrolling pauses.
- Uninterrupted CSS hover elevations, border glows, and status pulses on all Windows machines.
- Immediate, responsive progression from the `/services` header into the 4 Domain Pavilions.

---

## 3. Scope of Work

### In-Scope
1. **`app/globals.css`**:
   - Remove lines 336–347 (`@media (prefers-reduced-motion: reduce)` global `*` kill-switch).
2. **`components/sections/Projects.tsx`**:
   - Wrap `scrollYProgress` in `useSpring` and feed `smoothProgress` into `x` and the footer scrub bar.
   - Upgrade `ProjectCard` geometry (`rounded-2xl`, `p-4`, taller preview chamber `rounded-xl`, clickable media preview linking to `/projects/${project.slug}`).
3. **`components/services/PavilionHeader.tsx`**:
   - Reduce outer track height from `lg:h-[320vh]` to `lg:h-[175vh]` so all 4 modes remain scroll-scrubbable and clickable without trapping the user for 3+ screens.

### Out-of-Scope (Deferred to Phases 005–007)
- Migrating `/projects/[slug]` brutalist cards and system error pages (Phase 005).
- Full executive copy and `10px–11px` pill-tag sweep across all sections (Phase 006).
- Deleting the 8 remaining orphaned archetype/token files (Phase 007).
