# Architecture Specification — Phase 015: Case Study Deep Dives (`/projects/[slug]`)

**Document ID**: `DOABLES/015/ARCHITECTURE.md`  
**Phase**: 015  
**Reference PRD**: [DOABLES/015/PRD.md](file:///e:/Projects/portsite1/DOABLES/015/PRD.md)  
**Status**: DRAFT (Awaiting User Review & Approval)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Page["app/projects/[slug]/page.tsx (bg-[#0A0A0B] pt-20..28)"]
    
    Header["CaseStudyHeader.tsx<br/>Back link (←) · Category & Year coordinates · Monumental H1 · 4-item Metadata Ledger"]
    Stage["CaseStudyArchitectureStage.tsx<br/>0px #121316 Plate · 1px Hairline · 3D Topology Canvas · 11px Mono Controls"]
    Sections["CaseStudySection.tsx (01–07)<br/>0px #121316 Plates · 1px Hairlines · Space Grotesk Headings · 58ch Prose"]
    Diag["ArchitectureDiagram.tsx<br/>1px Grid of Subsystem Modules · 0px Plates · Hairline Rules"]
    Evidence["Section 07 (Evidence)<br/>16:10 Unobstructed Plate · Plain Links (GitHub ↗ / Deployment ↗)"]
    Rail["AdjacentProjectRail.tsx<br/>2-Column 0px #121316 Traversal Cards · Hairline Borders · ← Prev / Next →"]
    
    Page --> Header
    Page --> Stage
    Page --> Sections
    Sections -.-> Diag
    Sections -.-> Evidence
    Page --> Rail
```

---

## 2. Desktop Layout Blueprint (`/projects/[slug]`)

```
+=================================================================================+ bg-[#0A0A0B]
|  ← ARCHIVE // PROJECTS                                        EXHIBIT // 2026   | pt-20 sm:pt-24
| ------------------------------------------------------------------------------- | border-b 1px
|  CATEGORY: FULL-STACK · YEAR: 2025 · ARCHETYPE: MONUMENT                        | 11px Mono
|                                                                                 |
|  APERTURE DATABASE                                                              | Space Grotesk
|  High-throughput vector indexing engine with deterministic crash safety.        | 45ch Geist Sans
| ------------------------------------------------------------------------------- | border-b 1px
|  ROLE: Principal Architect · STACK: Rust · PostgreSQL · TypeScript · Docker     | 11px Mono Ledger
+=================================================================================+
|                                                                                 |
|  +---------------------------------------------------------------------------+  |
|  | 3D TOPOLOGY WORKBENCH                                   [LIVE]  [RESET]   |  | CaseStudy-
|  | ------------------------------------------------------------------------- |  | ArchitectureStage
|  |                                                                           |  | 0px #121316
|  |                     [ Three.js Interactive Topology ]                     |  | 1px Hairline
|  |                                                                           |  |
|  +---------------------------------------------------------------------------+  |
|                                                                                 |
|  +---------------------------------------------------------------------------+  |
|  | 01 / THE BRIEF                                         PROBLEM & CONTEXT  |  | CaseStudySection
|  | ------------------------------------------------------------------------- |  | 0px #121316
|  | Modern vector engines sacrifice durability for raw ingestion throughput... |  | max-w-[58ch]
|  | - Detail bullet with square hairline bullet point                          |  |
|  +---------------------------------------------------------------------------+  |
|                                                                                 |
|  +---------------------------------------------------------------------------+  |
|  | 03 / THE ARCHITECTURE                                 SYSTEM TOPOLOGY     |  |
|  | ------------------------------------------------------------------------- |  |
|  | [ MOD_01: Ingestion ]  [ MOD_02: WAL Engine ]  [ MOD_03: Query Graph ]    |  | ArchitectureDiagram
|  +---------------------------------------------------------------------------+  |
|                                                                                 |
|  +---------------------------------------------------------------------------+  |
|  | 07 / THE EVIDENCE                                 DEPLOYMENT & SOURCE     |  |
|  | ------------------------------------------------------------------------- |  |
|  | [ 16:10 Unobstructed Plate with 1px Hairline Border ]                     |  |
|  | [ LAUNCH DEPLOYMENT ↗ ]          [ INSPECT SOURCE GITHUB ↗ ]              |  | 0px CTA buttons
|  +---------------------------------------------------------------------------+  |
|                                                                                 |
|  +-----------------------------------+   +-----------------------------------+  | AdjacentProjectRail
|  | ← PREVIOUS PROJECT                |   | NEXT PROJECT                    → |  | 0px #121316
|  | Aperture · 2025                   |   | StockEase · 2025                  |  | 1px Hairlines
|  +-----------------------------------+   +-----------------------------------+  |
+=================================================================================+
```

---

## 3. Component Refactoring Specifications

### A. `components/projects/CaseStudyHeader.tsx`
- Replace `ArrowLeft`, `ArrowUpRight`, `ExternalLink`, `Calendar`, `User`, `Clock` with plain text / directional arrows (`←`, `↗`).
- Remove `rounded-full` category badge and emerald dot; render as plain `11px` Geist Mono coordinates.
- Title: `Space Grotesk` font, `text-[clamp(2.5rem,6vw,4.5rem)]`, weight `800`, tracking `-0.035em`, leading `0.95`.
- Metadata ledger: 4-item horizontal hairline bar showing `ROLE`, `TIMELINE`, `ARCHETYPE`, and plain dot-separated `TECH STACK`.

### B. `components/projects/CaseStudySection.tsx`
- Container: `rounded-none`, `border border-[rgba(244,243,239,0.14)]`, `bg-[#121316]`, zero box-shadow.
- Header bar: `border-b border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] px-6 py-4 flex items-center justify-between`.
- Index: `font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216]`.
- Title: `font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold uppercase tracking-[-0.035em] text-[#F4F3EF]`.
- Subtitle: `font-mono text-[11px] uppercase tracking-[0.08em] text-[#8A8A8E]`.
- Summary callout: flat border-l-2 `border-[#E63216]` on `#0A0A0B`, `rounded-none`.

### C. `components/projects/ArchitectureDiagram.tsx`
- Remove `Workflow`, `Layers`, `Cpu`, `ArrowRight` Lucide icons and sky-blue glowing borders.
- Subsystem modules: `0px` `#0A0A0B` cards with `1px solid rgba(244,243,239,0.14)` border, `hover:border-[#E63216]`.
- Module header: `MOD_01` in `font-mono text-[11px] text-[#E63216]`.

### D. `components/projects/3d-stages/CaseStudyArchitectureStage.tsx`
- Remove `boxShadow`, `radial-gradient` vignette, `backdrop-blur-md`, `rounded-2xl`, and all Lucide icons (`Boxes`, `Activity`, `RotateCcw`, `Sparkles`, `Layers`, `MousePointerClick`, `CheckCircle2`, `Info`).
- Container: `rounded-none`, `border border-[rgba(244,243,239,0.14)]`, `bg-[#121316]`.
- Controls: sharp `0px` buttons (`bg-[#0A0A0B] border border-[rgba(244,243,239,0.14)] hover:border-[#E63216]`) with `11px` Geist Mono labels (`SIMULATION // LIVE`, `RESET CAMERA`).

### E. `app/projects/[slug]/page.tsx`
- Replace Lucide icons (`CheckCircle2`, `ExternalLink`, `AlertCircle`) with clean square markers (`■`) or simple dash bullets (`-`) in `11px` Geist Mono.
- Replace `rounded-full` tech stack tags in Section 04 (The Craft) with inline dot-separated monospace text string.
- In Section 05 (The Challenge), replace `rounded-xl` amber/sky alert boxes with flat `0px` `#0A0A0B` planes bordered by `1px solid rgba(244,243,239,0.14)`.
- In Section 07 (The Evidence), render preview image as `16:10` with `rounded-none`, `1px` border, zero shadows, and CTA buttons as sharp `0px` elements (`bg-[#E63216]` / `bg-[#121316]`).

### F. `components/projects/AdjacentProjectRail.tsx`
- Replace `rounded-2xl`, drop shadows, and Lucide icons (`ArrowLeft`, `ArrowRight`) with flat `0px` `#121316` traversal plates with `1px` hairlines and Unicode markers (`← PREVIOUS PROJECT`, `NEXT PROJECT →`).

### G. `app/projects/[slug]/not-found.tsx`
- Replace `Compass` icon, `rounded-full` badge, `rounded-xl` CTA button, and `emerald-400` with flat `#0A0A0B` plate, `404 // NOT FOUND` coordinate, `Space Grotesk` heading, and `0px` `#E63216` CTA link (`RETURN TO ARCHIVE →`).
