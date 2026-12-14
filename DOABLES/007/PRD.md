# Product Requirements Document (PRD) — Phase 007: Dead Archetype Purge & Final Production Build Verification

**Document ID**: `DOABLES/007/PRD.md`  
**Phase**: 007 (Audit 002 — Phase 4)  
**Source Audit**: [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md)  
**Status**: APPROVED FOR IMPLEMENTATION  
**Target Milestone**: Zero Orphaned Legacy Files & Verified 23-Route Production Build  

---

## 1. Problem Statement & Background

As identified in [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md §5](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md#5-deep-dive-finding-4-remaining-orphaned-files--primitive-adoption), 8 additional legacy files remain in the repository with **0 imports**:

1. `components/projects/archetypes/MonumentCard.tsx`
2. `components/projects/archetypes/EditorialSplitCard.tsx`
3. `components/projects/archetypes/FullBleedCard.tsx`
4. `components/projects/archetypes/TechnicalExhibitCard.tsx`
5. `components/projects/archetypes/CompactArchiveCard.tsx`
6. `lib/transitions.ts`
7. `lib/tokens/unimode.ts`
8. `components/Section.tsx`

The 5 files in `components/projects/archetypes/` contain the old brutalist `rounded-md` + `shadow-[5px_5px_0px_#18181b]` markup that was superseded by `ZigZagProjectCard.tsx`, while `lib/transitions.ts` references deprecated wave transitions prohibited by Rule 5 in `AGENTS.md`.

---

## 2. Goals & Success Criteria

### Quantitative Metrics
- **Orphaned Files Removed**: All **8** unused files and their empty parent directories (`components/projects/archetypes/`, `lib/tokens/`) permanently deleted.
- **Static Route Compilation**: All **23/23** static routes build with **0 TypeScript errors** and **0 Turbopack warnings** via `npm run build`.
- **Audit Invariant Verification**: Automated scan confirms 0 brutalist offset shadows (`shadow-[*px_*px_0px_*]`), 0 raw `//` UI dividers, and 0 synthetic latency metrics across the entire repository.

---

## 3. Scope of Work

### In-Scope
1. Verify zero inbound references across `app/`, `components/`, and `lib/` for all 8 target files.
2. Delete the 8 files and prune empty directories (`components/projects/archetypes`, `lib/tokens`).
3. Run `npx tsc --noEmit` and `npm run build` to verify full production readiness.
4. Generate `DOABLES/007/ACCOMPLISHMENT_REPORT.md`.
