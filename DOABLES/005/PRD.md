# Product Requirements Document (PRD) — Phase 005: Rounded Card Geometry, Diffused Shadow Unification & Corner-Screw Removal

**Document ID**: `DOABLES/005/PRD.md`  
**Phase**: 005 (Audit 002 — Phase 2)  
**Source Audit**: [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md)  
**Status**: APPROVED FOR IMPLEMENTATION  
**Target Milestone**: 100% Rounded Card Curvature (`rounded-2xl`/`rounded-3xl`), Zero Brutalist Offset Shadows & Zero Cluttering Corner Screws  

---

## 1. Problem Statement & Background

As detailed in [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md §2](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md#2-deep-dive-finding-1-sharp-edges-brutalist-shadows--visual-fragmentation), the portfolio currently suffers from severe geometric fragmentation when navigating from the Homepage or `/projects` into individual Case Studies (`/projects/[slug]`), the Writing Hub (`/writing`, `/writing/[slug]`), or System Boundary pages (`error.tsx`, `not-found.tsx`, `loading.tsx`):

1. **Brutalist Sharp-Edged Case Study Pages (`/projects/[slug]`)**:
   - `CaseStudyHeader.tsx`, `CaseStudySection.tsx`, `ArchitectureDiagram.tsx`, `AdjacentProjectRail.tsx`, `app/projects/[slug]/page.tsx`, and `app/projects/[slug]/not-found.tsx` use sharp `rounded-sm` / `rounded-md` corners, hard brutalist offset block shadows (`shadow-[5px_5px_0px_#18181b]`, `shadow-[4px_4px_0px_#1877F2]`, `shadow-[6px_6px_0px_#1877F2]`), legacy parchment/Facebook-blue colors (`bg-[#FBF9F5]`, `#1877F2`, `#B89A62`), and `font-serif` headings.
2. **90-Degree Sharp Corners on System Boundaries (`app/error.tsx`, `app/not-found.tsx`, `app/loading.tsx`)**:
   - `error.tsx` and `not-found.tsx` use `0px` sharp corners (`border-2`) with `shadow-[8px_8px_0px_rgba(255,255,255,0.8)]` and square buttons.
3. **Flat Boilerplate Cards on `/writing` & `/writing/[slug]`**:
   - `WritingHub.tsx` and `app/writing/[slug]/page.tsx` use flat `bg-background` boxes with `rounded-xl` and `rounded` (`4px`) square badges instead of the portfolio's softly elevated 3D morphic cards and `rounded-full` pills.
4. **Decorative Corner Screws Crowding Rounded Corners**:
   - `ZigZagProjectCard.tsx`, `Education.tsx`, `About.tsx`, and `EngagementStandards.tsx` render absolute-positioned corner screw divs at `top-3 left-3` inside `rounded-2xl` cards, creating visual clutter near the curved borders.

---

## 2. Goals & Success Criteria

### Quantitative Metrics
- **Brutalist Offset Shadows**: **0** instances of `shadow-[*px_*px_0px_*]` across all active routes and components.
- **Sharp Container Corners**: **0** instances of `0px`, `rounded-sm`, or `rounded-md` on cards, sections, or CTA buttons (all cards standardized to `rounded-2xl` / `rounded-3xl`, inner panels/buttons to `rounded-xl`, badges/tags to `rounded-full`).
- **Decorative Corner Screws on Content Cards**: **0** corner screw divs on `ZigZagProjectCard`, `Education`, `About`, and `EngagementStandards`.
- **Build Status**: `npx tsc --noEmit` and `npm run build` succeed with **0 errors**.

### Qualitative Metrics
- Visiting any `/projects/[slug]` case study or `/writing` article feels like a seamless continuation of the Homepage and `/services` studio aesthetic.
- Every card across the site exhibits smooth, generous corner curvature (`rounded-2xl`/`rounded-3xl`) and soft, organic diffused shadows (Rule 2 compliance).

---

## 3. Scope of Work

### In-Scope
1. **Case Study Suite (`/projects/[slug]`)**:
   - Refactor `components/projects/CaseStudyHeader.tsx`
   - Refactor `components/projects/CaseStudySection.tsx`
   - Refactor `components/projects/ArchitectureDiagram.tsx`
   - Refactor `components/projects/AdjacentProjectRail.tsx`
   - Refactor `app/projects/[slug]/page.tsx`
   - Refactor `app/projects/[slug]/not-found.tsx`
2. **Writing Suite (`/writing` & `/writing/[slug]`)**:
   - Refactor `components/WritingHub.tsx`
   - Refactor `app/writing/[slug]/page.tsx`
3. **System Boundary Pages**:
   - Refactor `app/error.tsx`
   - Refactor `app/not-found.tsx`
   - Refactor `app/loading.tsx`
4. **Corner-Screw Removal**:
   - Remove corner screw markup from `components/projects/ZigZagProjectCard.tsx`, `components/sections/Education.tsx`, `components/sections/About.tsx`, and `components/services/EngagementStandards.tsx`.
