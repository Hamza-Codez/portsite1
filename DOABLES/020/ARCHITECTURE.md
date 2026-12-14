# Architecture Specification — Phase 020: Scene II Systems Manifesto Carbon Pillar Plates

**Document ID**: `DOABLES/020/ARCHITECTURE.md`  
**Phase**: 020  
**Reference PRD**: [DOABLES/020/PRD.md](file:///e:/Projects/portsite1/DOABLES/020/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Section["section#manifesto (bg-[#F4F3EF] text-[#0A0A0B])"] --> TopCoord["Top Perimeter Coordinates: 02 / PRINCIPLES · SYSTEMS PHILOSOPHY"]
    Section --> SteppedH2["Stepped Display H2: Engineering built to survive year two..."]
    Section --> HangingProse["Offset Hanging Prose (lg:col-start-7 lg:col-span-5 · max-w-[38ch])"]
    Section --> PillarLedger["3-Col Carbon Obsidian Ledger (bg-[#0A0A0B] · divide-y md:divide-x)"]
    PillarLedger --> Pillar["article (relative p-6 sm:p-8 overflow-hidden)"]
    Pillar --> Fume["Grounded Bottom-Right Red Fume (absolute inset-0 z-0 · at 100% 100%)"]
    Pillar --> Crosshair["Top-Right 1px Registration Crosshair (z-10 opacity-35)"]
    Pillar --> Content["Elevated Content (relative z-10 flex-col justify-between)"]
    Content --> CoordReticle["1px Drafting Reticle + Coordinate (01 / SPECIFICATION)"]
    Content --> TitleThesis["Space Grotesk H3 + 34ch Geist Sans Thesis"]
    Content --> Footer["1px 3-Segment Datum Rule + Inline Geist Mono Stack"]
    Section --> BottomAnchors["Bottom Perimeter Anchors (SPECIFICATION · DETERMINISM · ARCHITECTURE · EXECUTION)"]
```

---

## 2. Desktop Visual Blueprint (`#manifesto`)

```
+=================================================================================+ bg-[#F4F3EF]
|  02 / PRINCIPLES                                            SYSTEMS PHILOSOPHY  |
| ------------------------------------------------------------------------------- |
|              ENGINEERING BUILT TO SURVIVE YEAR TWO WITHOUT ARCHITECTURAL DEBT   | stepped-title
|              OR SILENT STATE FAILURES.                                          |
|                                       Good software is not the code shipped on  | cols 7-11
|                                       day one. It is the boundaries, schemas... |
| +-------------------------+-------------------------+-------------------------+ |
| | [◎] 01 / SPEC       [+] | [◎] 02 / DETERMINISM[+] | [◎] 03 / EXECUTION  [+] | | bg-[#0A0A0B]
| | Domain Models First     | Bounded State Machines  | Production Soundness    | | text-[#F4F3EF]
| | Formal data invariants  | Probabilistic model     | Sub-second streaming    | |
| | and edge failure paths  | outputs and async       | interfaces paired with  | |
| | mapped before...        | queues gated by...      | type-safe server...     | |
| |                         |                         |                         | |
| | ─── ── ──────────────── | ─── ── ──────────────── | ─── ── ──────────────── | | 1px datum rule
| | Zod · OpenAPI · TS · SQL| State Graphs · MCP...   | Next.js 16 · React 19...| |
| |              ░░░░░░░░░░ |              ░░░░░░░░░░ |              ░░░░░░░░░░ | | ← Bottom-right
| +-------------------------+-------------------------+-------------------------+ |   red fume (100% 100%)
|  SPECIFICATION               DETERMINISM               ARCHITECTURE    EXECUTION|
+=================================================================================+
```

---

## 3. Layering & Grounded Fume Specification

Each of the 3 pillar `<article>` plates enforces the **Full-Bleed Inset Grounding Pattern** (`absolute inset-0` + explicit origin `at 100% 100%`):

| Layer | Class / Style Specification | Responsibility |
| :--- | :--- | :--- |
| **Ledger Shell** | `grid grid-cols-1 md:grid-cols-3 border border-[rgba(10,10,11,0.2)] bg-[#0A0A0B] text-[#F4F3EF] divide-y md:divide-y-0 md:divide-x divide-[rgba(244,243,239,0.14)] rounded-none` | Unifies the 3 pillars into a single sharp `0px` architectural plate with `1px` internal dividers and zero box-inside-a-box nesting. |
| **Pillar Fume** | `pointer-events-none absolute inset-0 select-none z-0` + `background: radial-gradient(ellipse 240px 110px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)` | Anchors the gradient origin flush to `100% 100%` of each pillar cell so the red fume hugs the bottom border without elevation. |
| **CSS Artifacts** | Top-right `1px` crosshair (`w-3 h-3 opacity-35`), inline `1px` drafting circle reticle (`w-3.5 h-3.5 rounded-full` + `w-1 h-1 bg-[#E63216]`), and `1px` 3-segment datum rule above the stack string. | Provides tactile engineering-blueprint precision via pure CSS hairlines with zero Lucide icons. |
| **Content Layer** | `relative z-10 flex flex-col justify-between gap-6 h-full` | Preserves crisp typographic contrast above the corner fume. |

---

## 4. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx) | **MODIFY** | Convert the 3-column horizontal pillar ledger into Carbon Obsidian (`#0A0A0B`) plates with grounded bottom-right Vermilion corner fumes and pure-CSS Swiss drafting artifacts. |
