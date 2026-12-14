# Product Requirements Document (PRD) — Phase 021: Choreographed GSAP Accordion Showcase Protocol (`Capabilities.tsx`)

**Document ID**: `DOABLES/021/PRD.md`  
**Phase**: 021  
**Target Milestone**: Homepage Scene IV (`Capabilities.tsx`) Dedicated GSAP 4-Act Choreographed Hover Accordion Showcase  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 26, 2026  

---

## 1. Executive Summary

Phase 021 replaces the basic CSS/Framer toggle in **Scene IV: Core Systems & Stack** ([components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx)) with a dedicated, **GSAP-powered 4-Act Choreographed Accordion Showcase**. Rather than abruptly snapping or bouncing open/closed, hovering any discipline row (`01–04`) orchestrates a slow, weighted, butter-smooth architectural sequence: spotlight dimming of sibling rows, a vertical `2px` Vermilion datum lock, a horizontal `1px` Vermilion seam draw, a slow `power3.inOut` Carbon Obsidian curtain unfold, staggered 3-column typographic reveals, and a soft bottom-right Vermilion fume bloom — all **100% interruptible and symmetrically reversible** on exit.

All motion protocols remain strictly governed by [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md): zero decorative Lucide icons, zero bubbly radiuses (`0px` planes), strict 3-role typography, and flat matte Swiss color discipline.

---

## 2. Problem Statement & Motion Goals

1. **Mechanical "Shut Up and Down" Feel**: Standard React conditional mounting (`AnimatePresence`) and fast CSS transitions feel abrupt and binary — especially when switching between adjacent accordion rows.
2. **Lack of Theatrical Hierarchy**: A single simultaneous height transition treats the border, background curtain, typography, and atmospheric fume as one flat block instead of a staged editorial reveal.
3. **Mid-Flight Reversal Glitches**: Rapid pointer movement across stacked rows can cause height-jump jitter unless each row owns a persistent, interruptible GSAP timeline (`tl.play()` / `tl.reverse()`).

---

## 3. Motion & Interaction Protocols (Functional Requirements)

| Protocol ID | Protocol Name | Specification & Acceptance Criteria |
| :--- | :--- | :--- |
| **MP-01** | **GSAP Dedicated Timeline Engine** | Install `gsap` and bind a persistent, paused `gsap.timeline({ paused: true })` per accordion row inside a cleanup-safe `gsap.context()` hook. Never unmount the panel DOM during transitions so reverse playback is 100% deterministic. |
| **MP-02** | **Act I — Spotlight & Datum Lock (`0.00s → 0.25s`)** | On hover intent (`80ms` debounce), inactive sibling rows softly dim (`opacity: 0.52`, `duration: 0.45s`), the active row's `2px` Vermilion left datum bar draws downward (`scaleY: 0 → 1`), and the `01–04` numeral glides `+6px` right into `#E63216`. |
| **MP-03** | **Act II — Weighted Carbon Curtain & Seam Draw (`0.05s → 0.72s`)** | A `1px` Vermilion top hairline draws left-to-right (`scaleX: 0 → 1`, `0.50s`, `power3.inOut`) while the Carbon Obsidian (`#0A0A0B`) chamber unfolds smoothly (`height: 0 → auto`, `0.72s`, `power3.inOut`) with zero initial snap. |
| **MP-04** | **Act III — Staggered 3-Column Reveal (`0.22s → 0.78s`)** | Columns `01 // ARCHITECTURE FOCUS`, `02 // VERIFICATION STANDARD`, and `03 // PRIMARY PROOF` stagger in left-to-right (`stagger: 0.09s`, `y: 14 → 0`, `opacity: 0 → 1`, `0.55s`, `power3.out`). |
| **MP-05** | **Act IV — Grounded Vermilion Fume Bloom (`0.30s → 0.85s`)** | The bottom-right corner fume (`absolute inset-0` at `100% 100%`) blooms softly into view (`opacity: 0 → 1`, `scale: 0.94 → 1`, `transformOrigin: "bottom right"`, `0.60s`, `power2.out`) while remaining locked flush to the bottom border. |
| **MP-06** | **Symmetric Reverse & Interruptibility** | Moving off a row (or onto another row) smoothly reverses the active timeline (`tl.timeScale(1.15).reverse()`). Moving the cursor back mid-close seamlessly resumes `tl.timeScale(1).play()` from its exact current frame — zero snap, zero bounce. |
| **MP-07** | **Touch, Keyboard & Reduced Motion Protocol** | Mobile tap and keyboard Enter/Space on `SPEC +`/`SPEC −` toggle the exact same GSAP timeline. Under `prefers-reduced-motion: reduce`, timelines jump instantaneously via `tl.progress(1)` / `tl.progress(0)` without motion sickness. |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- `package.json` — Add `gsap` dependency.
- [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx) — Full GSAP 4-Act Choreographed Accordion Showcase with persistent per-row timelines, spotlight dimming, datum lock, top seam draw, staggered 3-column reveal, and grounded fume bloom.

### Out-of-Scope
- Modifying copy, discipline stack strings, or proof routes.
- Refactoring other homepage sections (`Hero`, `Manifesto`, `Projects`, `Journey`, `Credentials`, `Connect`).

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | `Space Grotesk` (H2/H3), `Geist Sans` (body prose), `Geist Mono` (`11px` coordinates + uncropped `01–04` numerals). |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) strictly enforced across all rows, Carbon plates, and the `1px` Paper White CTA. |
| **3. 3-Token Matte Palette** | `#F4F3EF` Paper White canvas, `#0A0A0B` Carbon Obsidian chamber, `#E63216` Vermilion datum/seam/fume, `1px` hairlines. |
| **4. Zero Decorative Icons** | Zero Lucide icons or emojis. Only functional directional arrows (`→`, `↗`) and toggles (`+`, `−`). |

---

## 6. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000` returns HTTP `200` with zero console/hydration warnings.
3. **Kinetic Feel Verification**:
   - Hovering `01` → `02` → `03` → `04` produces slow, velvety, choreographed opening and closing with zero "shut up and down" bounce.
   - Mid-flight cursor reversal seamlessly changes direction without snapping.
   - All `01–04` numerals remain 100% uncropped and Carbon plates remain flush edge-to-edge.
