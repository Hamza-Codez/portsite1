# Technical Architecture Specification — Phase 004: Smooth Scroll Physics, Spring-Damped Gallery & CSS Motion Unblocking

**Document ID**: `DOABLES/004/ARCHITECTURE.md`  
**Phase**: 004 (Audit 002 — Phase 1)  
**Status**: APPROVED FOR IMPLEMENTATION  

---

## 1. Architectural Changes Overview

```mermaid
flowchart TD
    subgraph CSS_Unblock["1. Global CSS Motion Unblocking (app/globals.css)"]
        KillSwitch["@media (prefers-reduced-motion: reduce)<br/>* { animation-duration: 0.001ms !important }"]
        CleanCSS["Removed global !important override<br/>(Restores all hover lifts, pulses & transitions on Windows)"]
        KillSwitch -->|Removed| CleanCSS
    end

    subgraph Gallery_Physics["2. Scene III Spring-Damped Gallery (Projects.tsx)"]
        RawScroll["useScroll -> scrollYProgress (Linear)"]
        SpringDamper["useSpring(scrollYProgress, { stiffness: 105, damping: 28, mass: 0.35 })"]
        TrackX["x = useTransform(smoothProgress, [0, 1], [0, -maxScrollDistance])"]
        CardGeo["ProjectCard: rounded-2xl, p-4, h-[345px], clickable rounded-xl media"]
        RawScroll --> SpringDamper --> TrackX
        TrackX --> CardGeo
    end

    subgraph Services_Scroll["3. Services Hero Ergonomics (PavilionHeader.tsx)"]
        OldTrack["lg:h-[320vh] (3.2-screen scroll lock)"]
        NewTrack["lg:h-[175vh] (Compact 4-step scroll + instant keycap switching)"]
        OldTrack -->|Streamlined| NewTrack
    end
```

---

## 2. File-by-File Technical Directives

### 2.1 `app/globals.css` — Remove Global CSS Animation Kill-Switch
- **Location**: Lines 336–347
- **Directive**: Delete the following block at the bottom of `app/globals.css`:
  ```css
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *,
    *::before,
    *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }
  }
  ```

---

### 2.2 `components/sections/Projects.tsx` — Spring Physics & Rounded Card Proportions
- **Imports (Line 6)**:
  - Add `useSpring` to the `framer-motion` import:
    ```tsx
    import { motion, useScroll, useSpring, useTransform } from "framer-motion";
    ```
- **Spring Damper (Lines 64–75)**:
  - Wrap `scrollYProgress` in `useSpring`:
    ```tsx
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 105,
      damping: 28,
      mass: 0.35,
    });

    const x = useTransform(
      smoothProgress,
      [0, 1],
      [0, -maxScrollDistance]
    );
    ```
- **Footer Progress Bar (Line 324)**:
  - Bind `scaleX: smoothProgress` instead of `scaleX: scrollYProgress`.
- **`ProjectCard` Proportions & Curvature (Lines 374–485)**:
  - Outer `<article>`: Upgrade from `rounded-xl ... h-[282px] sm:h-[288px] lg:h-[292px] ... p-3 pb-3.5` to:
    `rounded-2xl ... h-[325px] sm:h-[335px] lg:h-[345px] ... p-4`
  - Media Chamber (`div` -> `<Link href={`/projects/${project.slug}`}>`):
    - Upgrade from `h-[118px] sm:h-[122px] lg:h-[126px] w-full rounded-lg` with `border: 1.5px solid rgba(0, 0, 0, 0.85)` to:
      `block relative h-[142px] sm:h-[148px] lg:h-[154px] w-full rounded-xl overflow-hidden group/media shrink-0` with `border: 1px solid rgba(255, 255, 255, 0.14)`.
    - Upgrade the corner Year/Role badge inside the media frame from `rounded-md ... text-[7.5px]` to `rounded-full px-2.5 py-0.5 ... text-[9.5px]`.

---

### 2.3 `components/services/PavilionHeader.tsx` — Compact Scroll Track
- **Location**: Line 637
- **Directive**: Change outer container height from `className="relative w-full lg:h-[320vh]"` to:
  ```tsx
  className="relative w-full lg:h-[175vh]"
  ```
- **Effect**: Visitors still experience the scroll-synchronized mode transitions across `01`–`04` on desktop, but reach `AISystemsPavilion` in less than one extra screen of scrolling.

---

## 3. Verification Protocol
1. Run `npx tsc --noEmit` to confirm zero TypeScript errors.
2. Verify in browser that Scene III cards glide with spring inertia and hover transitions work smoothly across all cards.
3. Document completion in `DOABLES/004/ACCOMPLISHMENT_REPORT.md`.
