# Architecture Specification — Phase 017: Writing Hub, System Shells & Final Production Closure

**Document ID**: `DOABLES/017/ARCHITECTURE.md`  
**Phase**: 017  
**Reference PRD**: [DOABLES/017/PRD.md](file:///e:/Projects/portsite1/DOABLES/017/PRD.md)  
**Status**: DRAFT (Awaiting User Review & Approval)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Writing["app/writing/page.tsx (WritingHub.tsx)"] --> TrackFilters["Track Filter Bar: 0px Hairline Buttons (All · AI Systems · Full-Stack · UI/UX)"]
    Writing --> ArticleRows["1px-Divided Article Ledger on #0A0A0B / #121316"]

    Article["app/writing/[slug]/page.tsx"] --> Progress["ArticleReadingProgress.tsx (1px Vermilion Top Hairline)"]
    Article --> Header["Article Header: Track Coordinate · Space Grotesk H1 · Reading Time"]
    Article --> Content["Longform Prose (Geist Sans, max-w-[58ch], 1.55 leading)"]
    Content --> Code["CodeBlock.tsx (0px #121316 Plate · 1px Hairline · [COPY] Trigger)"]
    Article --> Traversal["Adjacent Traversal Rail (2-Col 0px Plates · ← Prev / Next →)"]

    subgraph SystemPages["System Status Screens"]
        Error["app/error.tsx (0px #121316 Plate · STATUS 500 · Space Grotesk · [RELOAD RUNTIME])"]
        NotFound["app/not-found.tsx (0px #121316 Plate · STATUS 404 · Space Grotesk · [RETURN HOME])"]
        Loading["app/loading.tsx (0px #121316 Skeleton · 1px Hairline Blocks)"]
    end
```

---

## 2. Desktop Blueprint (`/writing` & `/writing/[slug]`)

```
+=================================================================================+ bg-[#0A0A0B]
|  08 / WRITING                                         ARCHITECTURAL ESSAYS      | pt-20 sm:pt-24
| ------------------------------------------------------------------------------- | border-b 1px
|  ARCHITECTURAL NOTES & ESSAYS                                                   | Space Grotesk
|  Observations on building autonomous agents, scalable web systems, and the     | 45ch Geist Sans
|  empirical discipline behind resilient software engineering.                    |
| ------------------------------------------------------------------------------- | border-b 1px
|  [ALL]  [AI SYSTEMS]  [FULL-STACK]  [UI/UX CRAFT]  [PERSPECTIVES]               | 11px Mono Filter
+=================================================================================+
|                                                                                 |
|  01  AI SYSTEMS · 8 MIN READ                                        2025-02-14  | 1px hairline row
|      BUILDING DETERMINISTIC AGENTIC WORKFLOWS                                   | Space Grotesk H3
|      Why unconstrained LLM autonomy fails in production...           [READ →]   | 45ch Geist Sans
| ------------------------------------------------------------------------------- | border-b 1px
|  02  FULL-STACK · 6 MIN READ                                        2025-01-20  |
|      EVENT-DRIVEN STREAMING TOPOLOGIES IN REACT 19                              |
|      Handling sub-second streaming pipelines with zero memory leaks. [READ →]   |
+=================================================================================+
```

---

## 3. Component Refactoring Specifications

### A. `components/WritingHub.tsx`
- Remove `BookOpen`, `Clock`, `Tag`, `ArrowUpRight` Lucide icons.
- Track filters: `0px` buttons (`border border-[rgba(244,243,239,0.14)] bg-[#121316]` with `#E63216` active state).
- Article list: 1-column hairline ledger (`border border-[rgba(244,243,239,0.14)] bg-[#121316] p-6 sm:p-8 hover:border-[#E63216] transition-colors rounded-none`).

### B. `app/writing/[slug]/page.tsx`
- Remove all Lucide icons (`ArrowLeft`, `Clock`, `Calendar`, `Tag`, `ArrowUpRight`, `ArrowRight`, `CheckCircle2`, `Sparkles`, `Info`, `Layers`).
- Back button: `← ARCHIVE // WRITING` in `11px` Geist Mono.
- Article prose: constrained to `max-w-[58ch]` measure in `Geist Sans`, with headings in `Space Grotesk`.
- Adjacent articles: 2-column grid of `0px` `#121316` cards with `1px` hairlines and Unicode markers (`← PREVIOUS ESSAY`, `NEXT ESSAY →`).

### C. `components/writing/ArticleReadingProgress.tsx`
- Replace multi-color gradient and glow shadow with a flat `2px` `#E63216` Vermilion hairline resting at the top datum.

### D. `components/writing/CodeBlock.tsx`
- Remove `Terminal`, `Check`, `Copy`, `rounded-2xl`, `rounded-lg`, `rounded-full`, and drop shadows.
- Render on `#121316` with `border border-[rgba(244,243,239,0.14)] rounded-none`.
- Header: `font-mono text-[11px] text-[#F4F3EF]`, `0px` `COPY` / `COPIED` trigger.

### E. `app/error.tsx` & `app/not-found.tsx` & `app/loading.tsx`
- Remove `linear-gradient` grid overlays, `rounded-*` geometry, Lucide icons, and `backdrop-blur`.
- Render as minimal Swiss status plates on `#0A0A0B` with `border border-[rgba(244,243,239,0.14)] bg-[#121316]`, `Space Grotesk` headings, and sharp `0px` action triggers (`bg-[#E63216]`).
