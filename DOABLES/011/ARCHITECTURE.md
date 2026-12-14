# Architecture Specification — Phase 011: Scene II Manifesto & Scene IV `01–04` Capabilities Accordion

**Document ID**: `DOABLES/011/ARCHITECTURE.md`  
**Phase**: 011  
**Reference PRD**: [DOABLES/011/PRD.md](file:///e:/Projects/portsite1/DOABLES/011/PRD.md)  

---

## 1. Component Transformation Flow

```mermaid
flowchart LR
    subgraph SceneII["Manifesto.tsx (#F4F3EF Flat Plane)"]
        S2Header["02 / PRINCIPLES + .stepped-title Display H2"] --> S2Prose["col-start-7 col-span-5 (38ch Hanging Prose)"]
        S2Prose --> S2Ledger["3-Column 1px Divided Ledger (01/02/03 + Dot Stacks)"]
        S2Ledger --> S2Anchors["Perimeter Anchors (SPECIFICATION ... EXECUTION)"]
    end

    subgraph SceneIV["Capabilities.tsx (#F4F3EF Flat Plane)"]
        S4Header["04 / CAPABILITIES + Headline"] --> S4Rows["4 Full-Width 1px Hairline Rows (01 to 04)"]
        S4Rows --> RowIndex[".monumental-index-wrap > .monumental-index (Sheared Bottom)"]
        S4Rows --> RowSpec["Space Grotesk Title + Inline Stack (<=4) + (+ / −) + Proof Link ->"]
    end
```

---

## 2. Structural Grid & Baseline-Clipping Blueprints

### 2.1 Scene II — Stepped Manifesto (`Manifesto.tsx`)
```
+=================================================================================+ bg-[#F4F3EF]
| 02 / PRINCIPLES                                            SYSTEMS PHILOSOPHY   | 11px Geist Mono
|                                                                                 |
|                 ENGINEERING BUILT TO SURVIVE YEAR TWO WITHOUT                   | .stepped-title
|  ARCHITECTURAL DEBT OR SILENT STATE FAILURES.                                   | (#E63216 focal span)
|                                                                                 |
|                                         Good software isn't the code shipped    | col-start-7 38ch
|                                         on day one. It is the boundaries and... | Geist Sans 15px
+-------------------------+-------------------------+-----------------------------+ border-y 1px
| 01 / SPECIFICATION      | 02 / DETERMINISM        | 03 / EXECUTION              | divide-x 1px
| Domain Models First     | Bounded State Machines  | Production Soundness        |
| Formal data invariants..| Probabilistic outputs...| Sub-second streaming UIs... |
| Zod · OpenAPI · TS · SQL| State · Idemp · MCP · Ev| Next 16 · React 19 · FastAPI| 11px Geist Mono
+-------------------------+-------------------------+-----------------------------+
| SPECIFICATION              DETERMINISM             ARCHITECTURE       EXECUTION | Perimeter Ticks
+=================================================================================+
```

### 2.2 Scene IV — `01–04` Capabilities Accordion (`Capabilities.tsx`)
```
+=================================================================================+ bg-[#F4F3EF]
| 04 / CAPABILITIES                                                               | 11px Geist Mono
| Core Systems & Stack.                       38ch concise summary line.          | Space Grotesk H2
+---------------------------------------------------------------------------------+ border-t 1px
| [01]  Application Engineering               React 19 · Next.js 16 · TS · TW     | .monumental-index
|       Server-first web interfaces...        [EXPAND +]       JOYCART ->         | sheared at rule
+---------------------------------------------------------------------------------+ border-t 1px
| [02]  Backend & Data Systems                Python · FastAPI · PG · Redis       | .monumental-index
|       Fault-tolerant APIs & data...         [EXPAND +]       STOCKEASE ->       | sheared at rule
+---------------------------------------------------------------------------------+ border-t 1px
| [03]  Intelligent Systems & AI              OpenAI · Claude · Chroma · MCP      | .monumental-index
|       Bounded agent workflows & evals...    [EXPAND +]       APERTURE ->        | sheared at rule
+---------------------------------------------------------------------------------+ border-t 1px
| [04]  Product Craft & Architecture          Design Systems · Git · Docker · CI  | .monumental-index
|       Deterministic tokens & CI audits...   [EXPAND +]       SERVICES ->        | sheared at rule
+=================================================================================+ border-b 1px
```

---

## 3. Code Reduction & Performance Notes

- Removing 3 dynamic WebGL `<Canvas>` imports from `Manifesto.tsx` and 4 animated 3D gizmos (~600 lines) from `Capabilities.tsx` substantially reduces homepage JavaScript execution, hydration overhead, and React reconciliation cost while enforcing clean static architectural legibility.
- Interactive row expansion uses lightweight CSS/React state (`activeId`) with crisp `+` / `−` text indicators and zero Lucide imports.
