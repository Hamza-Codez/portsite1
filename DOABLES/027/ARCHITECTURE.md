# Architecture Specification — Phase 027: Case Study Detail Polish

**Document ID**: `DOABLES/027/ARCHITECTURE.md`  
**Phase**: 027  
**Reference PRD**: [DOABLES/027/PRD.md](file:///e:/Projects/portsite1/DOABLES/027/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    SlugPage["app/projects/[slug]/page.tsx"] --> Header["CaseStudyHeader.tsx (GSAP Entrance · Top-Right Fume · Metric Cards with Grounded Fumes)"]
    SlugPage --> Body["3D Stage + CaseStudySection + ArchitectureDiagram"]
    SlugPage --> Rail["AdjacentProjectRail.tsx (2-Col GSAP Traversal Cards + Grounded-Fume Direct Engagement CTA)"]
```

---

## 2. GSAP Motion & Grounding Specification (Tailwind v4 Safe)

| Component | Element | Grounded Fume / Motion Spec |
| :--- | :--- | :--- |
| **CaseStudyHeader** | Header entrance items (`[data-cs-reveal]`) | `gsap.fromTo(els, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" })` |
| **CaseStudyHeader** | Metric Cards | `relative bg-[#0A0A0B] overflow-hidden` + `radial-gradient(ellipse 180px 85px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, transparent 78%)` |
| **AdjacentProjectRail** | Prev / Next Cards | Hover: `y: -4`, `seamRef scaleX: 0 → 1`, `fumeRef opacity: 0.35 → 1`, arrow `x: ±5px` (`power3.out`) |
| **AdjacentProjectRail** | Direct Engagement CTA | `relative bg-[#0A0A0B] border border-[rgba(244,243,239,0.14)] overflow-hidden` + `ellipse 320px 130px at 100% 100%` + top-right `1px` crosshair |

---

## 3. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/projects/CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx) | **MODIFY** | Add header top-right fume, drafting reticle, GSAP staggered entrance, and grounded bottom-right red fumes on metric cards. |
| [components/projects/AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx) | **MODIFY** | Add Tailwind v4-safe GSAP hover elevations, top Vermilion scan-rules, grounded red fumes on Prev/Next cards, and grounded fume + drafting marks on Direct Engagement CTA. |
