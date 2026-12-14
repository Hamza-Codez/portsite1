# Architecture Specification — Phase 023: Single-Viewport Architectural Project Gallery Wall

**Document ID**: `DOABLES/023/ARCHITECTURE.md`  
**Phase**: 023  
**Reference PRD**: [DOABLES/023/PRD.md](file:///e:/Projects/portsite1/DOABLES/023/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Section["section#projects (lg:h-[100dvh] bg-[#0A0A0B] flex flex-col justify-between)"] --> Header["Compact Top Datum Header (~56px): 03 / SELECTED WORKS · Category Filters · Full Archive →"]
    Section --> Wall["Gallery Wall Stage (flex-1 min-h-0 · lg:grid-cols-5 lg:grid-rows-2 gap-3)"]
    Wall --> Tile["Project Frame Tile 01–10 (relative h-full border rounded-none · GSAP Elevation Target)"]
    Tile --> TopSeam["Layer 1: 1px Vermilion Top Scan-Rule (GSAP scaleX: 0 -> 1)"]
    Tile --> Aperture["Layer 2: Flex-1 Unobstructed Image Aperture (GSAP Image scale: 1.08, y: -4px)"]
    Tile --> Footer["Layer 3: Spec Footer (relative bg-[#0A0A0B] overflow-hidden)"]
    Footer --> Fume["Layer 4: Grounded Bottom-Right Vermilion Fume (at 100% 100% · opacity 0 -> 1)"]
    Footer --> Meta["Inner Shiftings: Index (x:+5px) · Title (y:-3px) · Action Strip (y:10->0, opacity 0->1)"]
    Section --> Ticker["Bottom Live Inspection Datum Bar (~36px): Active Project Tagline · Inline Stack · Year"]
```

---

## 2. Exact `100dvh` Desktop Vertical Budget (`~900px` Viewport)

```
+======================================================================================+ 0px (Fixed Nav 56px)
|  [pt-20: 80px nav clearance]                                                         |
|  03 / SELECTED WORKS · SELECTED SYSTEMS.      ALL (10)  AI (2)  FS (3)  FE (4)  AC(1)| ~52px Header Datum
| ------------------------------------------------------------------------------------ |
| +--------------+ +--------------+ +--------------+ +--------------+ +--------------+ |
| | [  APERTURE ]| | [ STOCKEASE ]| | [ CLIMATE   ]| | [ JAPAN DIR ]| | [ FLAVOURZ  ]| | Row 1 (~340px)
| |              | |   ▲ ELEVATED | |              | |              | |              | | (flex-1 image +
| | 01 / AI      | | 02 / FS      | | 03 / AI      | | 04 / FS      | | 05 / FE      | |  compact footer)
| | Aperture     | | StockEase  ↗ | | Climate Trk  | | Japan Dir    | | Flavourz     | |
| +--------------+ +--------------+ +--------------+ +--------------+ +--------------+ | gap-3 (12px)
| +--------------+ +--------------+ +--------------+ +--------------+ +--------------+ |
| | [  JOYCART  ]| | [ GLOBALMRT ]| | [ FRENZYFLX ]| | [ FARM UAF  ]| | [ ESSENTIFY ]| | Row 2 (~340px)
| |              | |              | |              | |              | |              | |
| | 06 / FE      | | 07 / FS      | | 08 / FE      | | 09 / ACAD    | | 10 / FE      | |
| | JoyCart      | | Global Mart  | | FrenzyFlix   | | Farm UAF     | | Essentify+   | |
| +--------------+ +--------------+ +--------------+ +--------------+ +--------------+ |
| ------------------------------------------------------------------------------------ |
|  02 / STOCKEASE — Real-time inventory management...  Next.js · Firebase · Tailwind   | ~36px Live Ticker
+======================================================================================+ 100dvh (Zero Scroll!)
```

---

## 3. Adaptive Grid Matrix (Category Filtering)

| Filtered Count (`totalProjects`) | Desktop Grid Classes (`lg:`) | Visual Behavior |
| :--- | :--- | :--- |
| `9–10` (`All`) | `lg:grid-cols-5 lg:grid-rows-2` | Full 10-project 5×2 exhibition wall |
| `5–8` | `lg:grid-cols-4 lg:grid-rows-2` | Balanced 2-row architectural wall |
| `4` (`Frontend`) | `lg:grid-cols-4 lg:grid-rows-1` | 4 tall museum-poster vertical frames |
| `3` (`Full-Stack`) | `lg:grid-cols-3 lg:grid-rows-1` | 3 monumental panoramic frames |
| `2` (`AI & Agents`) | `lg:grid-cols-2 lg:grid-rows-1` | 2 flagship diptych frames |
| `1` (`Academic`) | `lg:grid-cols-1 lg:grid-rows-1 max-w-3xl mx-auto` | Centered solo specimen frame |

---

## 4. GSAP Hover Elevation & Inner Shiftings Specification (Tailwind v4 Safe)

Zero Tailwind `scale-*` or conflicting `opacity-*` classes on GSAP-owned elements. All transforms are managed exclusively via `gsap.to(..., { overwrite: "auto" })` inside a `gsap.context(...)`:

| Element | Resting State | Hovered Frame State | Non-Hovered Sibling State |
| :--- | :--- | :--- | :--- |
| **Tile Container (`cardRef`)** | `y: 0`, `scale: 1`, `opacity: 1`, `zIndex: 1` | `y: -8`, `scale: 1.035`, `opacity: 1`, `zIndex: 30` (`0.48s`, `power3.out`) | `y: 0`, `scale: 0.985`, `opacity: 0.42`, `zIndex: 1` (`0.45s`, `power2.out`) |
| **Cover Image (`imgRef`)** | `scale: 1`, `y: 0` | `scale: 1.08`, `y: -4` (`0.65s`, `power3.out`) | `scale: 1`, `y: 0` (`0.5s`, `power2.out`) |
| **Top Vermilion Seam (`seamRef`)** | `scaleX: 0`, `origin: left` | `scaleX: 1` (`0.42s`, `power2.inOut`) | `scaleX: 0` (`0.35s`, `power2.inOut`) |
| **Index Coordinate (`idxRef`)** | `x: 0` | `x: 5` (`0.38s`, `power3.out`) | `x: 0` (`0.35s`, `power2.out`) |
| **Project Title (`titleRef`)** | `y: 0` | `y: -3` (`0.38s`, `power3.out`) | `y: 0` (`0.35s`, `power2.out`) |
| **Action Arrow (`actionRef`)** | `x: -6`, `opacity: 0` | `x: 0`, `opacity: 1` (`0.42s`, `power3.out`) | `x: -6`, `opacity: 0` (`0.3s`, `power2.in`) |
| **Bottom-Right Fume (`fumeRef`)** | `opacity: 0`, `scale: 0.92`, `origin: bottom right` | `opacity: 1`, `scale: 1` (`0.52s`, `sine.out`) | `opacity: 0`, `scale: 0.92` (`0.4s`, `sine.inOut`) |

---

## 5. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx) | **MODIFY** | Replace `300vh` horizontal Framer Motion scroll rail with the `100dvh` 5×2 Architectural Gallery Wall, GSAP hover elevations, 4-layer inner shiftings, adaptive category grid, and live bottom inspection datum bar. |
