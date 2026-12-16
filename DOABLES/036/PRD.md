# Product Requirements Document (PRD) — Phase 036: Comprehensive Mobile Responsiveness & Touch Ergonomics Audit & Remediation

**Document ID**: `DOABLES/036/PRD.md`  
**Phase**: 036  
**Target Milestone**: Zero Horizontal Overflow, `44px` Touch Ergonomics, Above-the-Fold Mobile Clarity & Touch-Safe GSAP Across All 26 Routes and 21 Active Components (`360px` → `768px` → `1440px`)  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: December 16, 2026  

---

## 1. Executive Summary

While the desktop (`1024px–1440px+`) Class-A Swiss Editorial experience is complete across all 26 routes, a forensic component-by-component audit at `360px` / `375px` / `390px` / `430px` / `768px` uncovered concrete mobile layout, overflow, sticky-order, touch-target, iOS input-zoom, and hover-on-touch defects. Phase 036 systematically resolves **every single route and component** in 5 clean, independently verifiable workstreams (`036-A` through `036-E`) while strictly preserving every `AGENTS.md` architectural guardrail (`0px` planes, 3 font roles, flat 3-token palette, zero decorative icons/emojis).

---

## 2. Target Viewport & Ergonomic Standards

| Tier | Widths | Verification Target |
| :--- | :--- | :--- |
| **Compact Mobile** | `360px × 800px` / `375px × 667px` | Zero horizontal scroll (`scrollWidth <= innerWidth`), zero clipped headings, readable metadata |
| **Standard Mobile** | `390px × 844px` / `430px × 932px` | Balanced Hero portrait + wordmark, `≥ 44px` interactive tap targets, zero iOS input zoom |
| **Tablet / Portrait** | `768px × 1024px` | Clean 2-column grids, legible header coordinates, zero awkward orphan rows |
| **Touch Pointers** | `(hover: none)` / `(pointer: coarse)` | Zero stuck hover states, zero double-tap accordion bugs, zero WebGL scroll-jacking |

---

## 3. Complete Component-by-Component Defect & Requirement Matrix

### Workstream `036-A` — Global Shell, CSS Foundations & Touch Safety
| ID | File | Audited Mobile Defect | Required Fix |
| :--- | :--- | :--- | :--- |
| **MR-01** | `app/globals.css` | `.stepped-title` indents `64px` (`clamp(4rem, 18vw, 15rem)`) even at `360px`; `body { overflow-x: hidden }` can break `position: sticky` on mobile Safari; `.no-scrollbar` utility used by `PavilionHeader` is undefined. | Gate `.stepped-title` indent to `@media (min-width: 640px)` (`text-indent: 0` on mobile); switch `body` to `overflow-x: clip`; define `.no-scrollbar` cleanly. |
| **MR-02** | `components/Navigation.tsx` | Mobile drawer lacks `max-h-[calc(100dvh-3.5rem)] overflow-y-auto` & tap-outside backdrop; `HOME_SCENES` lists off-page IDs (`journey`, `credentials`) with `< 44px` grid cells; toggle button needs full `44px+` tap ergonomics. | Add scrollable drawer cap + dismissible dark backdrop, align `HOME_SCENES` to real `/` section IDs (`home`, `manifesto`, `projects`, `capabilities`, `contact`), enforce `min-h-[44px]` touch rows. |
| **MR-03** | `components/SmoothScroll.tsx` | Bottom overscroll readout (`bottom-2.5`) ignores `env(safe-area-inset-bottom)` on notched iOS devices; add safe `useFinePointer` helper or touch-aware guard so touch scrolling feels native. | Respect `env(safe-area-inset-bottom)` on bottom overscroll telemetry badge and keep Lenis touch scroll native (`syncTouch: false`). |
| **MR-04** | `lib/useMediaQuery.ts` | No shared `useIsTouchDevice` / `canHover()` helper to guard GSAP `onMouseEnter` hover animations on touch devices. | Export a tiny `canHoverPointer()` utility (`window.matchMedia("(hover: hover) and (pointer: fine)").matches`) for all GSAP hover-spotlight components. |

### Workstream `036-B` — Homepage Scenes (`/`)
| ID | File | Audited Mobile Defect | Required Fix |
| :--- | :--- | :--- | :--- |
| **MR-05** | `components/sections/Hero.tsx` | **CRITICAL**: `HAMZA` (`56px` min) + `170px` portrait + `AHMAD` (`56px` min) horizontally total `~558px` with `whitespace-nowrap`, clipping both names off `360px–430px` screens. CTAs wrap unevenly. | Scale mobile wordmark fluidly (`text-[clamp(1.85rem,9vw,9.75rem)]`), tighten mobile portrait (`w-[116px] sm:w-[220px] lg:w-[285px] xl:w-[325px]`) & overlap (`-mx-2 sm:-mx-8 lg:-mx-12`) so `HAMZA` + Portrait + `AHMAD` stay 100% inside `360px`; make CTAs `w-full sm:w-auto justify-center min-h-[44px]`. |
| **MR-06** | `components/sections/Manifesto.tsx` | `stepped-title` wastes `64px` on `360px`; `PERIMETER_ANCHORS` wraps 3+1 awkwardly; GSAP pillar hover can stick dimmed on touch tap. | Responsive `.stepped-title`, `grid-cols-2 sm:flex` perimeter anchors, and `canHoverPointer()` guard on pillar `onMouseEnter`. |
| **MR-07** | `components/sections/Projects.tsx` | Category filter wraps into multiple tall rows; `Archive (10) →` is `hidden sm:inline-block` (invisible on mobile!); hover lift can trap touch taps. | Single-row horizontally scrollable category filter strip on mobile (`overflow-x-auto no-scrollbar whitespace-nowrap`), visible mobile `Full Archive (10) →` footer button (`min-h-[44px]`), `canHoverPointer()` hover guard, and clean mobile ticker wrapping. |
| **MR-08** | `components/sections/Capabilities.tsx` | **CRITICAL TOUCH BUG**: `onMouseEnter` auto-expands rows on desktop, which on mobile touch fires right before `onClick` and can immediately double-toggle/collapse a tapped row; vertical stacking makes rows very tall on phones. | Guard `handleRowEnter` with `canHoverPointer()` so mobile relies purely on crisp tap-to-toggle; pair `01` index + `SPEC +` in a compact mobile top bar (`min-h-[44px]` tap area) so all 4 disciplines scan effortlessly on mobile. |
| **MR-09** | `components/sections/Connect.tsx` & `TransmissionConsole.tsx` | **iOS ZOOM BUG**: `<input>` & `<textarea>` use `text-[15px]` (`< 16px`), triggering Safari auto-zoom on iPhone focus. Submit button (`whitespace-nowrap`) & scope buttons need full `44px` tap targets; channel row hover needs touch guard. | Upgrade mobile form inputs to `text-[16px] sm:text-[15px]`, `min-h-[44px]` scope & submit buttons (`w-full sm:w-auto`), `canHoverPointer()` guard on `Connect.tsx` rows, and crisp mobile alignment for Email/Copy/WhatsApp/Profiles. |

### Workstream `036-C` — Projects Archive & Case Study Detail (`/projects` & `/projects/[slug]`)
| ID | File | Audited Mobile Defect | Required Fix |
| :--- | :--- | :--- | :--- |
| **MR-10** | `components/projects/ProjectGalleryHeader.tsx` | Top perimeter coordinates collide at `360px`; category filters wrap into 3 rows; legacy `#8A8A8E` muted text remains in header controls. | Add `flex-wrap gap-2`, single-row scrollable mobile filter strip (`overflow-x-auto no-scrollbar`), pure `#FFFFFF` high-contrast inactive labels, and `min-h-[40px]` tap targets. |
| **MR-11** | `components/projects/CuratedProjectGallery.tsx` | **CRITICAL INDEX UX**: In `INDEX` mode on `< lg`, 12-col rows (`col-span-2/6/4`) severely truncate titles, AND the sticky preview plate renders *below* all 10 rows so tapping a row gives zero visible feedback. | Reorder preview plate `order-first lg:order-none` on mobile so tapping any row updates the visible card right above; switch mobile rows to a clean 2-line flex layout (index + category/year top, full title below); guard gallery hover with `canHoverPointer()`. |
| **MR-12** | `components/projects/CaseStudyHeader.tsx` & `AdjacentProjectRail.tsx` | Back bar & header actions need `flex-wrap` + `w-full sm:w-auto min-h-[44px]` mobile buttons; `NEXT EXHIBIT` card is `text-right` even when stacked single-column on mobile. | Make CTAs full-width on mobile (`min-h-[44px]`), switch `NEXT EXHIBIT` to `text-left sm:text-right`, and guard hover elevations with `canHoverPointer()`. |
| **MR-13** | `components/projects/3d-stages/CaseStudyArchitectureStage.tsx` & `ArchitectureDiagram.tsx` | **CRITICAL SCROLL TRAP**: Three.js `<Canvas>` captures touch-drag gestures on phones, trapping visitors trying to scroll down a case study; caption says `"SCROLL TO ZOOM"`. `ArchitectureDiagram` header wraps poorly at `360px`. | On coarse touch devices, default the 3D stage to scroll-safe mode (`pointer-events-none` overlay with an explicit `INTERACT 3D` / `LOCK SCROLL` toggle button, `h-[240px] sm:h-[340px] md:h-[390px]`), and add `flex-wrap gap-2` + `text-[14px]` prose on `ArchitectureDiagram.tsx`. |

### Workstream `036-D` — Services Pavilions & Scope Estimator (`/services`)
| ID | File | Audited Mobile Defect | Required Fix |
| :--- | :--- | :--- | :--- |
| **MR-14** | `components/services/PavilionHeader.tsx` & 4 Pavilions | Perimeter bars lack `flex-wrap gap-2`; primary CTA buttons aren't full-width `44px` on mobile; `DeliverableLedger` hover dimming can stick on touch. | Add `flex-wrap gap-2`, `w-full sm:w-auto justify-center min-h-[44px]` CTAs across all 4 pavilions, and `canHoverPointer()` guard in `DeliverableLedger.tsx`. |
| **MR-15** | `components/services/ScopeEstimator.tsx` & `ClientFAQAccordion.tsx` | **CRITICAL STICKY BUG**: Scope Ledger has unconditional `sticky top-24` even in mobile single-column stack; selecting tiers/add-ons gives no immediate visible total on mobile; `text-xs` taglines under `14px`. | Scope `sticky` strictly to `lg:sticky lg:top-24`, add a crisp compact mobile bottom-pinned estimate bar (`lg:hidden` showing live timeline + jump-to-ledger button) when inside the estimator, enforce `min-h-[48px]` touch cards & `text-[14px]` prose, and `min-h-[44px]` FAQ triggers. |

### Workstream `036-E` — About Dossier, Education, Credentials & Writing (`/about`, `/writing`, `/writing/[slug]`)
| ID | File | Audited Mobile Defect | Required Fix |
| :--- | :--- | :--- | :--- |
| **MR-16** | `components/sections/Credentials.tsx` | **CRITICAL MOBILE UX**: 11-row `grid-cols-12` truncates titles on `360px`, AND the Carbon Obsidian specimen card sits *below* all 11 rows (`lg:sticky`), hiding updates on tap! | Put the Carbon Obsidian specimen plate `order-first lg:order-none` on mobile so every tap updates the visible specimen immediately; switch mobile ledger rows to clean 2-line flex stacks (`min-h-[48px]`). |
| **MR-17** | `components/sections/Education.tsx` & `About.tsx` | 9 coursework boxes stack into 9 tall single-column rows (`grid-cols-1 sm:grid-cols-3`); vertical axis label `CHRONOLOGY · 2017—2026` disappears on `< lg`; touch hover sticks on `About.tsx` & `Education.tsx`. | Use `grid-cols-2 sm:grid-cols-3` for the 9 coursework boxes on mobile, show compact horizontal chronology label on `< lg`, and add `canHoverPointer()` guards on `About.tsx` & `Education.tsx`. |
| **MR-18** | `components/WritingHub.tsx`, `app/writing/[slug]/page.tsx`, `AdjacentArticleRail.tsx`, `CodeBlock.tsx` | Perimeter headers collide at `360px`; track filter wraps; `NEXT ESSAY` card is `text-right` on mobile single-column; code blocks need strict `min-w-0 max-w-full` overflow containment. | Add `flex-wrap gap-2`, scrollable mobile track filter strip (`overflow-x-auto no-scrollbar`), `text-left sm:text-right` on `NEXT ESSAY`, `canHoverPointer()` guards, and verified `max-w-full overflow-x-auto` code containment. |

---

## 4. Acceptance Criteria

1. **Zero horizontal overflow** (`document.documentElement.scrollWidth <= window.innerWidth`) at `360px`, `375px`, `390px`, `430px`, and `768px` across all 7 representative routes (`/`, `/about`, `/projects`, `/projects/aperture`, `/services`, `/writing`, `/writing/illusion-of-agency`).
2. **Hero wordmark integrity**: `HAMZA`, cutout portrait, and `AHMAD` remain 100% visible without edge clipping at `360px` and `375px`.
3. **Interactive touch ergonomics**: Every clickable nav link, filter button, accordion trigger, form control, and CTA meets `≥ 44px` tap height; `<input>` / `<textarea>` render at `16px` on mobile to prevent iOS Safari zoom; zero double-tap hover bugs on touch devices.
4. **Visible mobile inspection feedback**: Tapping a row in `Credentials.tsx` or `CuratedProjectGallery.tsx` (Index mode) updates a immediately visible inspection plate without forcing the user to scroll past 10–11 rows.
5. **Zero WebGL scroll traps**: Touch-scrolling past `CaseStudyArchitectureStage` on `/projects/[slug]` scrolls the page smoothly unless the user explicitly engages 3D orbit mode.
6. **Build & Guardrail Integrity**: `npx tsc --noEmit` and `$env:NODE_OPTIONS="--max-old-space-size=4096"; npm run build` pass with `0` errors and `26/26` routes green; zero `AGENTS.md` violations.
