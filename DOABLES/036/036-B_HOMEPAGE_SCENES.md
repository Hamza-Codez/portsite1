# Workstream Doable `036-B` — Homepage Scenes Mobile Responsiveness (`/`)

**Document ID**: `DOABLES/036/036-B_HOMEPAGE_SCENES.md`  
**Parent Phase**: [DOABLES/036/PRD.md](file:///e:/Projects/portsite1/DOABLES/036/PRD.md)  
**Sequence**: 2 of 5 (`036-A` ✓ → **`036-B`** → `036-C` → `036-D` → `036-E`)  
**Status**: COMPLETED (Verified)  

---

## 1. Target Files

1. [components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx)
2. [components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx)
3. [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx)
4. [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx)
5. [components/sections/Connect.tsx](file:///e:/Projects/portsite1/components/sections/Connect.tsx)
6. [components/sections/TransmissionConsole.tsx](file:///e:/Projects/portsite1/components/sections/TransmissionConsole.tsx)

---

## 2. Exact Component Changes

### 2.1 [Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx)
- **Fix `360px` Wordmark Clipping**: Change `HAMZA` / `AHMAD` font size from `text-[clamp(3.5rem,11vw,9.75rem)]` to `text-[clamp(1.85rem,9vw,9.75rem)]`, portrait width from `w-[170px] sm:w-[230px]` to `w-[116px] sm:w-[220px] lg:w-[285px] xl:w-[325px]`, and overlap from `-mx-4 sm:-mx-8` to `-mx-2 sm:-mx-8 lg:-mx-12`. Total horizontal width at `360px` drops from `~558px` to `~324px` inside `328px` usable width.
- **Mobile CTAs & Guardrails**: Set `View Work ↗` and `Contact →` to `w-full sm:w-auto justify-center min-h-[44px]`, add `flex-wrap gap-2` to top perimeter bar, and guard lower discipline column `onMouseEnter` with `canHoverPointer()`.

### 2.2 [Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx)
- Add `flex-wrap gap-2` on top perimeter bar.
- Change bottom `PERIMETER_ANCHORS` container from `flex flex-wrap justify-between` to `grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-3`.
- Guard pillar `onMouseEnter` / `onMouseLeave` with `canHoverPointer()` so touch taps never dim sibling pillars.

### 2.3 [Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx)
- Convert category filter strip to a single-row horizontally scrollable touch strip (`overflow-x-auto no-scrollbar whitespace-nowrap`) with `min-h-[40px]` buttons.
- Guard card `onMouseEnter` / `onMouseLeave` with `canHoverPointer()`.
- Make bottom inspection bar responsive (`TAP ANY FRAME TO INSPECT` on `< lg`, `HOVER ANY FRAME TO ELEVATE & INSPECT` on `lg:`) with a comfortable `min-h-[44px] inline-flex items-center` `Full Case Archive (10) →` link on mobile.

### 2.4 [Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx)
- **Fix Double-Tap Touch Bug**: Guard `handleRowEnter` and `handleListLeave` with `if (!canHoverPointer()) return;` so mobile touch taps toggle smoothly via `toggleRow` without `onMouseEnter` racing `onClick`.
- Tighten mobile row spacing (`gap-3 lg:gap-6 py-5 sm:py-7`) and enforce `min-h-[44px] inline-flex items-center` touch areas on `SPEC + / −` and the proof link.

### 2.5 [Connect.tsx](file:///e:/Projects/portsite1/components/sections/Connect.tsx) & [TransmissionConsole.tsx](file:///e:/Projects/portsite1/components/sections/TransmissionConsole.tsx)
- Guard `Connect.tsx` channel row hover with `canHoverPointer()`; ensure `PROFILES` wraps cleanly (`flex-wrap gap-4 sm:gap-6`) with `min-h-[40px]` links and `min-h-[36px]` copy button.
- **Fix iOS Safari Focus Zoom**: Upgrade `<input>` and `<textarea>` in `TransmissionConsole.tsx` from `text-[15px]` to `text-[16px] sm:text-[15px]`.
- Enforce `min-h-[44px]` on scope radio buttons, full-width `w-full sm:w-auto min-h-[44px]` on Submit & Reset buttons, and `flex-col sm:flex-row` confirmation footer.

---

## 3. Verification Criteria

- `npx tsc --noEmit` exits `0` with zero errors.
- At `360px × 800px`: `HAMZA`, cutout portrait, and `AHMAD` are 100% visible without horizontal clipping; `Capabilities` rows toggle reliably on single tap; `TransmissionConsole` inputs render at `16px` with full-width `44px` submit CTA.
