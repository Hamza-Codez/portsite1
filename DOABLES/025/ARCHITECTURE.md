# Architecture Specification — Phase 025: Writing Hub Dual-Fume Header & GSAP Essay Ledger

**Document ID**: `DOABLES/025/ARCHITECTURE.md`  
**Phase**: 025  
**Reference PRD**: [DOABLES/025/PRD.md](file:///e:/Projects/portsite1/DOABLES/025/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Page["app/writing/page.tsx (WritingHub.tsx)"] --> Header["Full-Width Dual-Fume Header (bg-[#0A0A0B] · pt-20 pb-0 · overflow-hidden)"]
    Header --> Fumes["Top-Right & Bottom-Left Vermilion Corner Fumes (z-0)"]
    Header --> HeaderContent["Coordinates (08 / WRITING) · Space Grotesk H1 · Thesis · Flush Track Filter Bar"]

    Page --> Main["Essay Ledger Section (max-w-7xl py-12 sm:py-16)"]
    Main --> Ledger["1-Col GSAP Spotlight Ledger (onMouseLeave -> reset)"]
    Ledger --> Card["Essay Link Card (relative bg-[#121316] border overflow-hidden)"]
    Card --> LeftBar["GSAP 2px Vermilion Left Datum Bar (scaleY: 0 -> 1)"]
    Card --> TopSeam["GSAP 1px Vermilion Top Scan-Rule (scaleX: 0 -> 1)"]
    Card --> CardFume["Grounded Bottom-Right Red Corner Fume (at 100% 100% · opacity 0.35 -> 1)"]
    Card --> CardBody["Elevated Content (z-10): Index · Track · Reading Time · Date · H2 · Summary · READ ESSAY →"]
```

---

## 2. Desktop Visual Blueprint (`/writing`)

```
+======================================================================================+ bg-[#0A0A0B]
|  08 / WRITING                                  ARCHITECTURAL ESSAYS & NOTES ░░░░░░░░ | ← Top-Right Fume
| ------------------------------------------------------------------------------------ |
|  ARCHITECTURAL NOTES & ESSAYS.                                                       |
|  Observations on building autonomous agents, scalable web systems...                 |
| ------------------------------------------------------------------------------------ |
|  [ALL (N)] [AI SYSTEMS] [FULL-STACK] [UI/UX CRAFT] [PERSPECTIVES]   SHOWING XX / XX  | ← Bottom-Left Fume
+======================================================================================+ pb-0 (Zero Gap)
|                                                                                      |
|  +================================================================================+  | ← 1px Top Seam
|  |▌ 01  AI SYSTEMS · 8 MIN READ                                        2025-02-14 |  | ← 2px Left Datum
|  |▌ BUILDING DETERMINISTIC AGENTIC WORKFLOWS                                      |  | bg-[#121316]
|  |▌ Why unconstrained LLM autonomy fails in production...                         |  |
|  |▌ READ ESSAY →                                                      ░░░░░░░░░░░ |  | ← Bottom-Right Fume
|  +================================================================================+  |
+======================================================================================+
```

---

## 3. GSAP Hover Choreography (Tailwind v4 Safe)

All animated transforms/opacities are owned exclusively by `gsap.set` / `gsap.to` inside `gsap.context(...)` keyed on `filteredArticles`:

| Target | Resting State | Hovered Card State | Non-Hovered Sibling State |
| :--- | :--- | :--- | :--- |
| **Card (`cardRef`)** | `y: 0`, `opacity: 1` | `y: -4`, `opacity: 1` (`0.42s`, `power3.out`) | `y: 0`, `opacity: 0.55` (`0.4s`, `power2.out`) |
| **Left `2px` Bar (`leftBarRef`)** | `scaleY: 0`, `origin: top` | `scaleY: 1` (`0.42s`, `power2.inOut`) | `scaleY: 0` (`0.35s`, `power2.inOut`) |
| **Top `1px` Seam (`seamRef`)** | `scaleX: 0`, `origin: left` | `scaleX: 1` (`0.48s`, `power2.inOut`) | `scaleX: 0` (`0.38s`, `power2.inOut`) |
| **Corner Fume (`fumeRef`)** | `opacity: 0.35`, `scale: 0.94` | `opacity: 1`, `scale: 1` (`0.52s`, `sine.out`) | `opacity: 0.35`, `scale: 0.94` (`0.4s`, `sine.inOut`) |
| **CTA Arrow (`ctaRef`)** | `x: 0` | `x: 5` (`0.38s`, `power3.out`) | `x: 0` (`0.32s`, `power2.out`) |

---

## 4. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx) | **MODIFY** | Add full-bleed dual corner-fume zero-gap header, flush track filter datum bar with counts, and GSAP spotlight essay ledger with grounded bottom-right Vermilion corner fumes. |
