# Architecture Specification — Phase 012: Scene III Selected Works & `/projects` Archive

**Document ID**: `DOABLES/012/ARCHITECTURE.md`  
**Phase**: 012  
**Reference PRD**: [DOABLES/012/PRD.md](file:///e:/Projects/portsite1/DOABLES/012/PRD.md)  

---

## 1. Layout & Scroll Architecture Flow

```mermaid
flowchart TB
    subgraph HomeRail["Scene III: Projects.tsx (bg-[#0A0A0B])"]
        FilterRow["03 / SELECTED WORKS + Slash Filter Bar + 01/10 Counter + (← / →)"] --> SpringEngine["useScroll -> useSpring -> x translate"]
        SpringEngine --> CardTrack["Open Horizontal Studio Rail"]
        CardTrack --> Plate["Unobstructed 16:10 0px Cover Plate (1px Hairline Border)"]
        CardTrack --> Meta["11px Coordinate + Space Grotesk H3 + 36ch Summary + Dot Stack + Case Study ->"]
        SpringEngine --> ScrubRule["2px Sharp Horizontal Progress Line (#E63216)"]
    end

    subgraph ArchivePage["/projects: CuratedProjectGallery + ProjectGalleryHeader + ZigZagProjectCard"]
        GalleryHdr["0px Obsidian Header + Space Grotesk H1 + 1px Category Strip"] --> HairlineList["1px Divided Alternating 12-Col Spreads"]
        HairlineList --> VisualCol["col-span-7: Clean 16:10 0px Cover Plate"]
        HairlineList --> ProseCol["col-span-5: Index + Title + 42ch Summary + 1px Metric Strip + Actions"]
    end
```

---

## 2. Structural Blueprints

### 2.1 Scene III Horizontal Rail (`Projects.tsx` on `#0A0A0B`)
```
+=================================================================================+ bg-[#0A0A0B]
| 03 / SELECTED WORKS             ALL · AI & AGENTS · FULL-STACK · FRONTEND · ACAD| 11px Geist Mono
| Selected Systems.               01 / 10                             [←] [→]    | Space Grotesk H2
+---------------------------------------------------------------------------------+ border-b 1px
|                                                                                 |
|  +----------------------------------+    +----------------------------------+   |
|  |                                  |    |                                  |   |
|  |     CLEAN 16:10 COVER PLATE      |    |     CLEAN 16:10 COVER PLATE      |   | border 1px
|  |     rounded-none (0px corners)   |    |     rounded-none (0px corners)   |   | Zero HUD / Dots
|  |                                  |    |                                  |   |
|  +----------------------------------+    +----------------------------------+   |
|  01 / AI & AGENTS / 2025                 02 / FULL-STACK / 2025                 | 11px Geist Mono
|  Aperture                                StockEase                              | Space Grotesk H3
|  Storefront AI digital employee...       Multi-store real-time inventory core.  | 36ch Geist Sans
|  Next.js · OpenAI SDK · MCP · PG         TypeScript · React · PostgreSQL · Node | Dot-split <=4
|  Case Study ->   Live ↗   Source ↗       Case Study ->   Live ↗   Source ↗      | 1px top rule
+---------------------------------------------------------------------------------+
  CASE STUDIES                             [=============--------------] Archive ->  #E63216 2px bar
```

### 2.2 `/projects` Alternating Spread (`ZigZagProjectCard.tsx`)
```
+=================================================================================+ bg-[#0A0A0B]
| +-------------------------------------------+  01 / AI & AGENTS / 2025          | 11px Geist Mono
| |                                           |  Aperture                         | Space Grotesk H2
| |        UNOBSTRUCTED 16:10 COVER           |  42ch Engineering Brief...        | Geist Sans
| |        (Direct Link to Case Study)        |  +--------------+---------------+ |
| |                                           |  | METRIC 01    | METRIC 02     | | border-y 1px
| |                                           |  +--------------+---------------+ | 11px labels
| +-------------------------------------------+  Next.js · TypeScript · MCP · SQL | Dot-split <=4
|                                                [CASE STUDY ->] [LIVE ↗] [GH ↗]  | 0px Sharp Links
+---------------------------------------------------------------------------------+ border-b 1px
```

---

## 3. Preserved Runtime Behavior

- Preserves exact spring damping (`stiffness: 105, damping: 28, mass: 0.35`), `ResizeObserver` physical scroll measurement, dynamic `scrollHeightVh`, and mobile snap-x scrolling in `Projects.tsx`.
- Preserves existing alternating order index toggling (`isEven ? md:order-1 : md:order-2`) in `ZigZagProjectCard.tsx` and image `onError` preview fallback handling in both files.
