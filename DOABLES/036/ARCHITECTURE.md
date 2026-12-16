# Architecture Specification — Phase 036: Comprehensive Mobile Responsiveness & Touch Ergonomics

**Document ID**: `DOABLES/036/ARCHITECTURE.md`  
**Phase**: 036  
**Reference PRD**: [DOABLES/036/PRD.md](file:///e:/Projects/portsite1/DOABLES/036/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Execution Workstreams (Incremental & Independently Verifiable)

```mermaid
flowchart TD
    A["036-A: Global Shell & Touch Utility<br/>(globals.css · useMediaQuery.ts · Navigation.tsx · SmoothScroll.tsx)"] --> B["036-B: Homepage Scenes<br/>(Hero · Manifesto · Projects · Capabilities · Connect · TransmissionConsole)"]
    B --> C["036-C: Projects & Case Studies<br/>(ProjectGalleryHeader · CuratedProjectGallery · CaseStudyHeader · 3D Stage · ArchitectureDiagram · AdjacentProjectRail)"]
    C --> D["036-D: Services & Estimator<br/>(PavilionHeader · 4 Pavilions · DeliverableLedger · ScopeEstimator · ClientFAQAccordion)"]
    D --> E["036-E: About, Credentials & Writing<br/>(About · Education · Credentials · WritingHub · Article Page · AdjacentArticleRail · CodeBlock)"]
    E --> V["Final Verification<br/>(tsc + next build + 360px/390px/768px QA across all 7 routes)"]
```

---

## 2. Core Architectural Patterns

### 2.1 Touch-Safe GSAP Pointer Guard (`lib/useMediaQuery.ts`)
```ts
export function canHoverPointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
```
- Every `onMouseEnter` GSAP hover spotlight (`Capabilities`, `Manifesto`, `About`, `Education`, `Projects`, `DeliverableLedger`, `Connect`, `CuratedProjectGallery`, `AdjacentProjectRail`, `AdjacentArticleRail`, `WritingHub`) checks `if (!canHoverPointer()) return;` before mutating hover state.
- Eliminates stuck dimmed siblings and prevents `Capabilities.tsx` from double-toggling on mobile taps.

### 2.2 Mobile-First Hero Scale Equation (`Hero.tsx`)
- Problem at `360px`: `HAMZA` (`56px`) + `170px` portrait + `AHMAD` (`56px`) ≈ `558px` → `198px` horizontal clip.
- Solution:
  - Wordmark spans: `text-[clamp(1.85rem,9vw,9.75rem)]` (`~32px` at `360px` → `HAMZA` ≈ `112px`, `AHMAD` ≈ `112px`).
  - Cutout portrait: `w-[116px] sm:w-[220px] lg:w-[285px] xl:w-[325px]` with `-mx-2 sm:-mx-8 lg:-mx-12`.
  - Total width at `360px`: `112 + 116 + 112 - 16 = 324px` inside `328px` usable width (`360px - 32px` padding) → **100% visible, zero clip, full dramatic silhouette preserved!**

### 2.3 Scroll-Safe 3D Viewport on Touch (`CaseStudyArchitectureStage.tsx`)
- On coarse touch pointers (`!canHoverPointer()`), default `isTouchInteractive = false` and overlay a transparent scroll-pass layer with a crisp `0px` bottom-right toggle (`UNLOCK 3D ORBIT` / `LOCK PAGE SCROLL`).
- Users scroll smoothly past the 3D stage with zero OrbitControls scroll-jacking, and can tap once to orbit freely whenever they want.

### 2.4 Sticky-Order Inversion for Master-Detail Ledgers (`Credentials.tsx`, `CuratedProjectGallery.tsx`)
- Desktop (`lg:`): Left 7-col selectable ledger + Right 5-col `lg:sticky` inspection plate.
- Mobile (`< lg`): `order-first lg:order-none` places the inspection plate immediately above the ledger so every tap gives instant visual feedback in viewport.

### 2.5 iOS Safari Anti-Zoom & Safe-Area Hygiene
- All `<input>` and `<textarea>` fields render `text-[16px] sm:text-[15px]` so iOS Safari never forces viewport zoom on focus.
- Fixed bottom telemetry (`SmoothScroll.tsx` overscroll badge, mobile estimator summary) adds `pb-[env(safe-area-inset-bottom)]`.
- `app/globals.css` switches `body` from `overflow-x: hidden` to `overflow-x: clip` (preserving `position: sticky` across all mobile browsers) and scopes `.stepped-title` `text-indent` to `@media (min-width: 640px)`.

---

## 3. Verification Matrix

| Check | Scope | Pass Criteria |
| :--- | :--- | :--- |
| `npx tsc --noEmit` | Entire workspace | Exit code `0`, zero errors |
| `$env:NODE_OPTIONS="--max-old-space-size=4096"; npm run build` | All 26 routes | Exit code `0`, `26/26` static/SSG routes green |
| Viewport Overflow Audit | `360px`, `390px`, `768px` across `/`, `/about`, `/projects`, `/projects/aperture`, `/services`, `/writing`, `/writing/illusion-of-agency` | `scrollWidth <= innerWidth`, zero clipped typography, all interactive targets `≥ 44px` |
