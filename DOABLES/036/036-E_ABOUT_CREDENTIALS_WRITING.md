# Workstream Doable `036-E` — About Dossier, Credentials, Journey & Writing Mobile Responsiveness (`/about`, `/writing`, `/writing/[slug]`)

**Document ID**: `DOABLES/036/036-E_ABOUT_CREDENTIALS_WRITING.md`  
**Parent Phase**: [DOABLES/036/PRD.md](file:///e:/Projects/portsite1/DOABLES/036/PRD.md)  
**Sequence**: 5 of 5 (`036-A` ✓ → `036-B` ✓ → `036-C` ✓ → `036-D` ✓ → **`036-E`**)  
**Status**: COMPLETED (Verified)  

---

## 1. Target Files

1. [components/sections/Credentials.tsx](file:///e:/Projects/portsite1/components/sections/Credentials.tsx)
2. [components/sections/Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx)
3. [components/sections/About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx)
4. [components/sections/Journey.tsx](file:///e:/Projects/portsite1/components/sections/Journey.tsx)
5. [components/WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx)
6. [app/writing/[slug]/page.tsx](file:///e:/Projects/portsite1/app/writing/%5Bslug%5D/page.tsx)
7. [components/writing/AdjacentArticleRail.tsx](file:///e:/Projects/portsite1/components/writing/AdjacentArticleRail.tsx)
8. [components/writing/CodeBlock.tsx](file:///e:/Projects/portsite1/components/writing/CodeBlock.tsx)

---

## 2. Exact Component Changes

### 2.1 [Credentials.tsx](file:///e:/Projects/portsite1/components/sections/Credentials.tsx)
- **Fix Mobile Specimen Blind Spot**: Move the Carbon Obsidian inspection plate to `order-first lg:order-none` so tapping any of the 11 rows on `< lg` screens immediately updates the visible plate right above the ledger.
- **Readable Mobile Ledger Rows**: Switch rows from cramped `grid-cols-12` to clean 2-line flex stacks on mobile (`flex flex-col gap-1 sm:grid sm:grid-cols-12 sm:items-center sm:gap-3`, `min-h-[52px]`), and guard `onMouseEnter` with `canHoverPointer()`.

### 2.2 [Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx), [About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx) & [Journey.tsx](file:///e:/Projects/portsite1/components/sections/Journey.tsx)
- **Education**: Change the 9 coursework boxes from `grid-cols-1 sm:grid-cols-3` to `grid-cols-2 sm:grid-cols-3` (compact 5-row matrix instead of 9 tall blocks), remove empty mobile `< lg` vertical-axis dead gap (`hidden lg:block`), and guard coursework & chronology row hover with `canHoverPointer()`.
- **About**: Guard principle card `onMouseEnter`/`onMouseLeave` with `canHoverPointer()` so touch taps never stick dimmed.
- **Journey**: Add `flex-wrap gap-2` to perimeter bar and hide the empty `< lg` vertical-axis column (`hidden lg:flex`) to eliminate the `32px` mobile dead gap above the heading.

### 2.3 [WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx), [app/writing/[slug]/page.tsx](file:///e:/Projects/portsite1/app/writing/%5Bslug%5D/page.tsx), [AdjacentArticleRail.tsx](file:///e:/Projects/portsite1/components/writing/AdjacentArticleRail.tsx) & [CodeBlock.tsx](file:///e:/Projects/portsite1/components/writing/CodeBlock.tsx)
- **WritingHub**: `flex-wrap gap-2` perimeter header, horizontally scrollable single-row mobile track filter strip (`overflow-x-auto no-scrollbar whitespace-nowrap`, `min-h-[40px]`), and `canHoverPointer()` hover guard.
- **Article Reader (`app/writing/[slug]/page.tsx`)**: `flex-wrap gap-2` on back navigation bar (`min-h-[36px]` back link).
- **AdjacentArticleRail**: `text-left sm:text-right` on `NEXT ESSAY` card when stacked on mobile, `min-h-[44px]` on `DISCUSS THIS TOPIC →`, and `canHoverPointer()` guard.
- **CodeBlock**: Add `max-w-full overflow-hidden`, `flex-wrap gap-2` code header bar, `min-h-[36px]` copy button, and `max-w-full overflow-x-auto` `<pre>` containment.

---

## 3. Final Phase 036 Verification Criteria

- `npx tsc --noEmit` exits `0` with zero errors.
- `$env:NODE_OPTIONS="--max-old-space-size=4096"; npm run build` passes with `26/26` routes generated cleanly.
- Close out Master Phase 036 (`DOABLES/036/PRD.md`, `ARCHITECTURE.md`, `036-E_ABOUT_CREDENTIALS_WRITING.md`, `ACCOMPLISHMENT_REPORT.md`, and `walkthrough.md`).
