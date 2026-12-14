# Technical Architecture Specification — Phase 007: Dead Archetype Purge & Final Production Build Verification

**Document ID**: `DOABLES/007/ARCHITECTURE.md`  
**Phase**: 007 (Audit 002 — Phase 4)  
**Status**: APPROVED FOR IMPLEMENTATION  

---

## 1. Orphaned File Removal Matrix

```mermaid
flowchart TD
    subgraph Dead_Archetypes["1. Superseded Project Archetypes (0 Imports)"]
        A1["components/projects/archetypes/MonumentCard.tsx"]
        A2["components/projects/archetypes/EditorialSplitCard.tsx"]
        A3["components/projects/archetypes/FullBleedCard.tsx"]
        A4["components/projects/archetypes/TechnicalExhibitCard.tsx"]
        A5["components/projects/archetypes/CompactArchiveCard.tsx"]
    end

    subgraph Dead_Libs["2. Superseded Tokens & Transitions (0 Imports)"]
        L1["lib/transitions.ts"]
        L2["lib/tokens/unimode.ts"]
        C1["components/Section.tsx"]
    end

    Dead_Archetypes -->|Purged| Verify["npm run build (23/23 Static Routes Clean)"]
    Dead_Libs -->|Purged| Verify
```

---

## 2. Step-by-Step Execution Directives

### 2.1 Dependency Graph Pre-Check
Run an import scan across `app/`, `components/`, and `lib/` to verify zero inbound imports for:
- `MonumentCard`
- `EditorialSplitCard`
- `FullBleedCard`
- `TechnicalExhibitCard`
- `CompactArchiveCard`
- `lib/transitions`
- `lib/tokens/unimode`
- `components/Section`

### 2.2 File Deletion & Directory Pruning
Delete the 8 files and remove the emptied directories:
- `components/projects/archetypes/`
- `lib/tokens/`

### 2.3 Full Production Build & Invariant Verification
1. Execute `npx tsc --noEmit` (must exit with code `0`).
2. Execute `npm run build` (Next.js 16.2.10 Turbopack must prerender all 23 static routes with `0` errors).
3. Record final telemetry in `DOABLES/007/ACCOMPLISHMENT_REPORT.md`.
