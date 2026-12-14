# Product Requirements Document (PRD) — Phase 2: Payload Shrinkage & SVG Deduplication

**Document ID**: `DOABLES/002/PRD.md`  
**Phase**: 002  
**Status**: APPROVED FOR IMPLEMENTATION  
**Target Milestone**: 50% HTML Payload Reduction on Home Route & Icon Centralization  

---

## 1. Problem Statement
The static export analysis from [COMPREHENSIVE_SYSTEMS_AUDIT.md](file:///f:/project/portsite1/AUDIT/COMPREHENSIVE_SYSTEMS_AUDIT.md) confirmed that `app/page.tsx` (`/`) generates a **380.9 KB prerendered HTML file**.

Upon AST inspection, the root cause is clear:
1. `Hero.tsx` inlines 281 lines of manual SVG pattern definitions (`#itWallPatternDark`, `#it-chip`, `#it-database`, `#it-cloud`, etc.).
2. `Connect.tsx` inlines 220 lines of the identical SVG pattern definitions (`#connectDarkStrokePop`, `#hero-it-chip`, etc.).
3. Both files duplicate the exact same SVG symbol sets that are already cleanly encapsulated in [components/ui/StudioWallPattern.tsx](file:///f:/project/portsite1/components/ui/StudioWallPattern.tsx).
4. `WhatsappIcon` is duplicated ad-hoc inside `Connect.tsx` and `ScopeEstimator.tsx` instead of residing in [components/SocialIcons.tsx](file:///f:/project/portsite1/components/SocialIcons.tsx).

This redundancy bloats the prerendered HTML, slows down the browser DOM parser, increases initial memory overhead, and creates maintenance friction.

---

## 2. Goals & Success Criteria

### Quantitative Metrics
- **HTML Payload Reduction**: Reduce `index.html` from **380.9 KB down to < 200 KB** (~50% shrinkage).
- **Source Code Lines**: Remove over **500 lines** of duplicate SVG definitions from `Hero.tsx` and `Connect.tsx`.
- **Deduplication Rate**: Exactly **1 shared implementation** of `StudioWallPattern` and `WhatsappIcon`.
- **Build Status**: `npm run build` succeeds with **0 errors** across all 23 static routes.

### Qualitative Metrics
- Zero visual difference: The background wall patterns on `Hero` and `Connect` must look 100% identical to the current design.
- Faster main-thread parsing and DOM hydration on mobile phones and low-power devices.

---

## 3. Scope of Work

### In-Scope
1. **Refactor `Hero.tsx`**:
   - Import `<StudioWallPattern id="heroWall" theme="zinc" />` from `@/components/ui/StudioWallPattern`.
   - Remove lines 20–287 of duplicate inline SVG symbols and lighting divs.
2. **Refactor `Connect.tsx`**:
   - Import `<StudioWallPattern id="connectWall" theme="zinc" className="opacity-30" />`.
   - Delete `HeroMatchedWallPattern` function and all its internal SVG symbol defs.
3. **Centralize `WhatsappIcon`**:
   - Add `WhatsappIcon` to `components/SocialIcons.tsx`.
   - Import `WhatsappIcon` in `Connect.tsx` and `ScopeEstimator.tsx`, removing local duplicate function definitions.
4. **Build & Payload Verification**:
   - Verify `npm run build` outputs 0 errors.
   - Measure `index.html` size reduction.

### Out-of-Scope (Deferred to Phase 3)
- Deletion of the 22 dead/orphaned files.
- Re-architecting `ChassisCard` and `TactileButton` primitives.
