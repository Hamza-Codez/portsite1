# Workstream Doable `036-D` — Services Pavilions & Scope Estimator Mobile Responsiveness (`/services`)

**Document ID**: `DOABLES/036/036-D_SERVICES_AND_ESTIMATOR.md`  
**Parent Phase**: [DOABLES/036/PRD.md](file:///e:/Projects/portsite1/DOABLES/036/PRD.md)  
**Sequence**: 4 of 5 (`036-A` ✓ → `036-B` ✓ → `036-C` ✓ → **`036-D`** → `036-E`)  
**Status**: COMPLETED (Verified)  

---

## 1. Target Files

1. [components/services/PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx)
2. [components/services/DeliverableLedger.tsx](file:///e:/Projects/portsite1/components/services/DeliverableLedger.tsx)
3. [components/services/AISystemsPavilion.tsx](file:///e:/Projects/portsite1/components/services/AISystemsPavilion.tsx)
4. [components/services/FullStackPavilion.tsx](file:///e:/Projects/portsite1/components/services/FullStackPavilion.tsx)
5. [components/services/UIUXCraftPavilion.tsx](file:///e:/Projects/portsite1/components/services/UIUXCraftPavilion.tsx)
6. [components/services/CodeAuditPavilion.tsx](file:///e:/Projects/portsite1/components/services/CodeAuditPavilion.tsx)
7. [components/services/ScopeEstimator.tsx](file:///e:/Projects/portsite1/components/services/ScopeEstimator.tsx)
8. [components/services/ClientFAQAccordion.tsx](file:///e:/Projects/portsite1/components/services/ClientFAQAccordion.tsx)

---

## 2. Exact Component Changes

### 2.1 [PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx)
- Add `flex-wrap gap-2` to top perimeter coordinates (`06 / SERVICES` + `SOLUTIONS MATRIX // 2026`).
- Enforce `min-h-[40px] inline-flex items-center` touch targets on all 7 horizontal jump anchor links inside the `.no-scrollbar` strip.

### 2.2 [DeliverableLedger.tsx](file:///e:/Projects/portsite1/components/services/DeliverableLedger.tsx) & 4 Service Pavilions
- Guard `DeliverableLedger` `onMouseEnter` / `onMouseLeave` handlers with `canHoverPointer()` so touch taps never leave sibling stages dimmed.
- Across `AISystemsPavilion`, `FullStackPavilion`, `UIUXCraftPavilion`, and `CodeAuditPavilion`:
  - Add `flex-wrap gap-2` on perimeter header bars.
  - Upgrade `Initiate Domain Scope →` CTAs to `w-full sm:w-auto min-h-[44px] justify-center` on mobile and secondary proof links to `min-h-[40px] inline-flex items-center`.
  - Upgrade primary metric context copy from `text-xs` to `text-[14px]` for comfortable mobile readability.

### 2.3 [ScopeEstimator.tsx](file:///e:/Projects/portsite1/components/services/ScopeEstimator.tsx)
- **Fix Mobile Sticky Bug**: Change unconditional `sticky top-24` on the Scope Ledger card to `lg:sticky lg:top-24` (with `id="scope-ledger"`).
- **Live Mobile Summary Strip**: Add a compact `lg:hidden` live telemetry strip above Step 01 showing active timeline (`selectedTier.baseTimeline`), add-on count, and a `VIEW LEDGER ↓` jump anchor (`#scope-ledger`) so mobile visitors see live scope feedback without scrolling down.
- Enforce `min-h-[48px]` on tier & add-on buttons, `min-h-[44px]` on `TRANSMIT INQUIRY →`, and upgrade `text-xs` descriptions/deliverables to `text-[14px]`.

### 2.4 [ClientFAQAccordion.tsx](file:///e:/Projects/portsite1/components/services/ClientFAQAccordion.tsx)
- Add `flex-wrap gap-2` on perimeter coordinate header.
- Make category filter bar horizontally scrollable on mobile (`overflow-x-auto no-scrollbar whitespace-nowrap`, `min-h-[40px]` buttons).
- Enforce `min-h-[44px]` FAQ triggers, tighten mobile answer indent (`pl-6 sm:pl-12 pr-2 sm:pr-12`), and make the footer `TRANSMIT INQUIRY →` CTA `w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center`.

---

## 3. Verification Criteria

- `npx tsc --noEmit` exits `0` with zero errors.
- At `360px × 800px` on `/services`:
  - Horizontal jump bar & FAQ filter strip scroll cleanly without visible scrollbars or page overflow.
  - Scope Estimator renders the live mobile summary strip cleanly, does not trap sticky layout on mobile, and keeps all interactive controls `≥ 44px`.
