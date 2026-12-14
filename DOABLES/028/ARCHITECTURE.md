# Architecture Specification — Phase 028: Article Reader Polish (`/writing/[slug]`)

**Document ID**: `DOABLES/028/ARCHITECTURE.md`  
**Phase**: 028  
**Reference PRD**: [DOABLES/028/PRD.md](file:///e:/Projects/portsite1/DOABLES/028/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    ArticlePage["app/writing/[slug]/page.tsx (Server Component)"] --> Progress["ArticleReadingProgress.tsx"]
    ArticlePage --> Header["Full-Bleed Dual-Fume <header> (Top-Right + Bottom-Left Fumes · Drafting Reticle)"]
    ArticlePage --> Body["Container max-w-3xl: Takeaways (Grounded Fume) · Callout · CodeBlock · 58ch Prose"]
    ArticlePage --> Rail["AdjacentArticleRail.tsx (Client: GSAP Prev/Next Cards + Grounded-Fume Author Colophon)"]
```

---

## 2. GSAP Motion & Grounding Specification (Tailwind v4 Safe)

| Component | Element | Grounded Fume / Motion Spec |
| :--- | :--- | :--- |
| **Article Header** | Full-Bleed `<header>` | Top-right (`ellipse at top right`, `rgba(230,50,22,0.38)`) + bottom-left (`ellipse at bottom left`, `rgba(230,50,22,0.28)`), zero top dead gap (`pt-20 sm:pt-24 lg:pt-28` inside `<header>`). |
| **Takeaways Plate** | Carbon Obsidian Card | `relative bg-[#0A0A0B] border border-[rgba(244,243,239,0.14)] overflow-hidden` + `radial-gradient(ellipse 260px 110px at 100% 100%, rgba(230,50,22,0.45) 0%, rgba(230,50,22,0.16) 40%, transparent 78%)` + top-right `1px` crosshair. |
| **AdjacentArticleRail** | Prev / Next Essay Cards | Hover: `y: -4`, `seamRef scaleX: 0 → 1`, `fumeRef opacity: 0.35 → 1`, arrow `x: ±5px` (`power3.out`, initialized purely via `gsap.set` inside `gsap.context`). |
| **AdjacentArticleRail** | Author Colophon | `relative bg-[#0A0A0B] border border-[rgba(244,243,239,0.14)] overflow-hidden` + `ellipse 300px 120px at 100% 100%` + top-right `1px` crosshair + drafting reticle beside `WRITTEN BY`. |

---

## 3. Verification Plan

1. Run `npx tsc --noEmit` to confirm zero TypeScript errors across `app/writing/[slug]/page.tsx` and `components/writing/AdjacentArticleRail.tsx`.
2. Audit `AGENTS.md` compliance: `0px` planes, 3 font roles only, `14px–16px` Role B prose, pure `#FFFFFF` on dark, zero decorative icons or emojis, Tailwind v4-safe GSAP transforms.
