# Product Requirements Document (PRD) — Phase 019: Interactive Scope & Timeline Estimator Unification

**Document ID**: `DOABLES/019/PRD.md`  
**Phase**: 019  
**Target Milestone**: Services Page Section 05 (`ScopeEstimator.tsx`) Symmetrical Grid, Grounded Red Corner Fumes & Pure-CSS Drafting Artifacts  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 26, 2026  

---

## 1. Executive Summary

Phase 019 elevates **Section 05: Interactive Scope & Timeline Estimator** ([components/services/ScopeEstimator.tsx](file:///e:/Projects/portsite1/components/services/ScopeEstimator.tsx)) on the `/services` page so it visually harmonizes with the 4 refactored Domain Pavilions above it and the Phase 018 Capabilities Specimen Plates.

Currently, the estimator has a 4-item tier list squeezed into a 3-column grid (leaving an orphan 4th card), flat state feedback on active selections, an unused `idealFor` data field, and a right-hand commercial summary ledger that lacks the portfolio's signature **Carbon Obsidian (`#0A0A0B`) + Grounded Bottom-Right Vermilion Corner Fume + Pure-CSS Architectural Drafting Artifacts**. Phase 019 resolves the layout imbalance, grounds active selections and the sticky summary ledger with bottom-right red fumes, adds restrained pure-CSS drafting marks, and surfaces the `idealFor` business fit note and a one-click add-on reset control.

---

## 2. Problem Statement & User Value

1. **Orphan Card Geometry**: Rendering 4 `scopeTiers` inside `sm:grid-cols-3` creates an unbalanced 3+1 layout on desktop viewports. Switching to a symmetrical `sm:grid-cols-2` 2×2 matrix restores Swiss grid equilibrium.
2. **Visual Discontinuity with Services Pavilions**: The 4 domain pavilions directly above `#scope-estimator` use grounded bottom-right Vermilion corner fumes (`absolute inset-0` at `100% 100%`) and sharp `#0A0A0B` specimen plates. The estimator currently feels flat by comparison.
3. **Underutilized Client Context**: `ScopeTier.idealFor` is already authored in [lib/services-pavilion.ts](file:///e:/Projects/portsite1/lib/services-pavilion.ts) but never displayed in the summary ledger, missing an opportunity to reinforce business value for founders.

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Symmetrical 2×2 Tier Grid** | Render the 4 `scopeTiers` in a balanced `grid-cols-1 sm:grid-cols-2 gap-3` matrix with zero orphan rows. |
| **FR-02** | **Active Tier & Add-On Grounded Red Fumes** | Selected tier cards and toggled add-on cards render `relative overflow-hidden bg-[#0A0A0B] border-l-2 border-l-[#E63216]` with a grounded bottom-right Vermilion corner fume (`absolute inset-0` at `100% 100%`) and `aria-pressed={isSelected}`. |
| **FR-03** | **Carbon Obsidian Sticky Scope Ledger** | Upgrade the right-hand sticky summary card to `relative bg-[#0A0A0B] overflow-hidden` with a grounded bottom-right Vermilion corner fume (`ellipse 320px 140px at 100% 100%`) flush to the bottom border. |
| **FR-04** | **Pure-CSS Architectural Drafting Artifacts** | Embed restrained Swiss drafting geometry inside the sticky ledger and active tier: a `1px` top-right corner registration crosshair, a `1px` drafting circle reticle with a Vermilion center datum dot beside `ESTIMATED SCOPE`, and a `1px` 3-segment architectural datum rule above the CTA. Zero decorative Lucide icons. |
| **FR-05** | **Business Fit Context & Reset Control** | Display `selectedTier.idealFor` concisely in the summary ledger and provide a subtle `RESET` button (`font-mono text-[11px]`) when one or more add-ons are selected. |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/services/ScopeEstimator.tsx](file:///e:/Projects/portsite1/components/services/ScopeEstimator.tsx) — Symmetrical 2×2 tier grid, active card fumes, sticky Carbon Obsidian summary ledger with grounded fume and pure-CSS drafting artifacts, `idealFor` readout, and add-on reset.

### Out-of-Scope
- Changes to `scopeTiers` or `scopeAddons` data in [lib/services-pavilion.ts](file:///e:/Projects/portsite1/lib/services-pavilion.ts).
- Backend inquiry API or contact form changes.

---

## 5. Strict Guardrail Compliance ([AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md))

| Guardrail | Compliance Verification |
| :--- | :--- |
| **1. 3-Role Font Scale** | Display: `Space Grotesk` (H2/H3/H4 & delivery window). Prose: `Geist Sans` (`text-xs`–`text-[16px]`, `leading-[1.55]`). Coordinates: `Geist Mono` (`11px`, uppercase, `tracking-[0.08em]`). Zero `font-serif`, zero `< 11px` micro-text. |
| **2. Zero Bubbly Radius** | `rounded-none` (`0px`) across all cards, toggles, and CTA buttons (`rounded-full` used exclusively for the `1px` drafting circle reticle per Rule 2). |
| **3. 3-Token Matte Palette** | Void `#0A0A0B` / `#121316`, Paper `#F4F3EF` / `#8A8A8E`, Vermilion `#E63216`, `1px` hairlines. Zero `backdrop-blur` or multi-hue Tailwind accents. |
| **4. Zero Decorative Icons** | Zero Lucide icons or emojis. Functional markers (`+`, `−`, `—`, `→`) and pure-CSS `1px` drafting geometry only. |

---

## 6. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Route Health**: `http://localhost:3000/services` returns HTTP `200` with zero hydration or runtime errors.
3. **Visual Inspection**:
   - The 4 tiers render in a clean 2×2 grid on desktop and stack cleanly on mobile.
   - Active tier, selected add-ons, and sticky Scope Ledger display bottom-right red fumes anchored flush to the bottom border with zero elevation gap.
   - Toggling add-ons updates the summary list and reveals the `RESET` trigger cleanly.
