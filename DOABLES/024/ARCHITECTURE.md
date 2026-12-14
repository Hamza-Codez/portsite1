# Architecture Specification — Phase 024: Curated Visual Exhibition & Dual-View Archive (`/projects`)

**Document ID**: `DOABLES/024/ARCHITECTURE.md`  
**Phase**: 024  
**Reference PRD**: [DOABLES/024/PRD.md](file:///e:/Projects/portsite1/DOABLES/024/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Page["app/projects/page.tsx (CuratedProjectGallery.tsx)"] --> Header["ProjectGalleryHeader.tsx (Dual Corner Fumes · Category Filters · GALLERY | INDEX Switch)"]
    Page --> ModeSwitch{"viewMode State"}

    ModeSwitch -->|"gallery"| Flagship["Section 1: Flagship Editorial Diptych (Top 2 Builds · lg:grid-cols-2 · GSAP Parallax + Fume)"]
    ModeSwitch -->|"gallery"| Wall["Section 2: Curated Exhibition Wall (lg:grid-cols-3 · GSAP Elevation + Scan-Rule + Fume)"]

    ModeSwitch -->|"index"| IndexSplit["12-Col Swiss Index Ledger"]
    IndexSplit --> Rows["Left 7 Cols: 1-Line Selectable Rows (border-l-2 #E63216 active)"]
    IndexSplit --> Preview["Right 5 Cols: Sticky Carbon Specimen Preview (16:10 Cover · Metrics · Grounded Fume · CTAs)"]
```

---

## 2. Desktop Visual Blueprint (`/projects`)

### Header (`ProjectGalleryHeader.tsx`)
```
+======================================================================================+ bg-[#0A0A0B]
|  01 / ARCHIVE                                          10 SYSTEMS INDEXED   ░░░░░░░░ | ← Top-Right Fume
| ------------------------------------------------------------------------------------ |
|  SELECTED WORKS.                                                                     |
|  Production AI agents, relational inventory engines, real-time web interfaces...     |
| ------------------------------------------------------------------------------------ |
|  [ALL (10)] [AI & AGENTS (2)] [FULL-STACK (3)] [FRONTEND (4)]   [GALLERY | INDEX]    | ← Bottom-Left Fume
+======================================================================================+ pb-0 (Zero Gap)
```

### `GALLERY` Mode
```
+======================================================================================+
|  01 // FLAGSHIP EXHIBITION                                                           |
|  +----------------------------------------+ +--------------------------------------+ |
|  | [     APERTURE 16:10 COVER           ] | | [    STOCKEASE 16:10 COVER         ] | |
|  | 01 / AI & AGENTS · 2025                | | 02 / FULL-STACK · 2025               | |
|  | APERTURE                               | | STOCKEASE DASHBOARD                  | |
|  | Metric 1 | Metric 2                    | | Metric 1 | Metric 2                  | |
|  | [Case Study →]  Live ↗      ░░░░░░░░░░ | | [Case Study →]  Live ↗    ░░░░░░░░░░ | |
|  +----------------------------------------+ +--------------------------------------+ |
|                                                                                      |
|  02 // FULL EXHIBITION WALL                                                          |
|  +-------------------------+ +-------------------------+ +-------------------------+ |
|  | [  CLIMATE TRACKER    ] | | [  JAPAN DIRECTORY    ] | | [  FLAVOURZ           ] | |
|  | 03 / AI · 2025          | | 04 / FULL-STACK · 2025  | | 05 / FRONTEND · 2025    | |
|  | Climate Tracker         | | Japan Business Dir.     | | Flavourz Restaurant     | |
|  | Python · FastAPI · AI   | | Next.js · Geoapify      | | Next.js · Tailwind      | |
|  | Case Study →  ░░░░░░░░░ | | Case Study →  ░░░░░░░░░ | | Case Study →  ░░░░░░░░░ | |
|  +-------------------------+ +-------------------------+ +-------------------------+ |
+======================================================================================+
```

### `INDEX` Mode
```
+======================================================================================+
|  01   Aperture                         AI & AGENTS · 2025   ↗ | +------------------+ |
|▌ 02   StockEase Dashboard              FULL-STACK · 2025    ↗ | | [ 16:10 COVER ]  | |
|  03   Climate Tracker                  AI & AGENTS · 2025   ↗ | | 02 / FULL-STACK  | |
|  04   Japan Business Directory         FULL-STACK · 2025    ↗ | | STOCKEASE        | |
|  ...                                                          | | Metrics + Stack  | |
|                                                               | | [Case Study →] ░ | |
|                                                               | +------------------+ |
+======================================================================================+
```

---

## 3. GSAP Hover Choreography (Tailwind v4 Safe)

- All GSAP-owned properties (`y`, `scale`, `scaleX`, `opacity`) are initialized via `gsap.set` inside `gsap.context(...)` with zero conflicting Tailwind `scale-*`/`opacity-*` classes.
- In `GALLERY` mode: hovering any card lifts it (`y: -6`, `scale: 1.02`, `0.45s`, `power3.out`), zooms its `16:10` cover (`scale: 1.06`, `0.6s`), draws the `2px` Vermilion top scan-rule (`scaleX: 0 → 1`), blooms its grounded bottom-right red corner fume (`opacity: 0.45 → 1`), and softly dims sibling cards (`opacity: 0.55`).

---

## 4. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/projects/ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx) | **MODIFY** | Add dual corner fumes (top-right & bottom-left), zero bottom gap (`pb-0`), and `GALLERY` / `INDEX` view mode switcher props. |
| [components/projects/CuratedProjectGallery.tsx](file:///e:/Projects/portsite1/components/projects/CuratedProjectGallery.tsx) | **MODIFY** | Implement `viewMode` state (`"gallery" \| "index"`), Flagship Editorial Diptych, GSAP-animated 3-column Exhibition Wall, and 12-column Swiss Index Ledger with sticky live preview specimen plate. |
