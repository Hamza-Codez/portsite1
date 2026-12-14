# Product Requirements Document (PRD) — Phase 006: Practical Executive Copy & Mature Pill-Tag Typography

**Document ID**: `DOABLES/006/PRD.md`  
**Phase**: 006 (Audit 002 — Phase 3)  
**Source Audit**: [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md)  
**Status**: APPROVED FOR IMPLEMENTATION  
**Target Milestone**: Executive-Ready Engineering Copy & Legible `10px–11px` `rounded-full` Pill Tags Across All Screens  

---

## 1. Problem Statement & Background

From [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md §4](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md#4-deep-dive-finding-3-practical-display-words-tags--mature-presentation), two presentation habits reduce readability and executive broadcast appeal:

1. **Cryptic Sci-Fi / Faux-Terminal Underscore Jargon & Pretentious Latin Subtitles**:
   - Several headers and badges use underscore-concatenated terminal strings (`SOLUTIONS_MATRIX • SCROLL TO SWITCH [01/04]`, `DISPATCH_DECK`, `OPERATIONAL_STANDARDS • HYGIENE_AND_SLAS`, `VERIFIED_ENGINEERING_RECORD`, `SYSTEM_EXCEPTION_TRAP`, `ERR_COORDINATE_NOT_FOUND`), football/surveyor yardage markers (`00 YD • FOUNDATION`, `25 YD • EMPIRICAL`), theatrical museum labels (`Examine Project Exhibits`, `EXHIBIT [ 01 / 10 ]`, `EPOCH 01`), and 7 Latin case-study subtitles (`Origines & Necessitas`, `Scopus & Finis`, etc.).
   - Senior engineering leaders, CTOs, and product founders scanning the portfolio respond best to clear, confident, practical engineering terminology (`View Selected Work`, `Engineering Services • 01 / 04`, `Project 01 / 10`, `Stage 01 • Foundations`, `Problem & Context`, `System Architecture`).
2. **Illegible Micro-Tags (`6.5px–8.5px`) & Boxy Tag Corners (`rounded` / `rounded-md`)**:
   - Across `Projects.tsx`, `Capabilities.tsx`, `Journey.tsx`, `Credentials.tsx`, and `Connect.tsx`, tech stack chips and metadata tags use tiny `6.5px–8.5px` text inside `rounded` (`4px`) or `rounded-md` (`6px`) rectangles.
   - Below `9.5px–10px`, monospace text becomes difficult to read on standard desktop displays and high-DPI laptops.

---

## 2. Goals & Success Criteria

### Quantitative Metrics
- **Underscore Pseudo-Terminal Labels in UI Headings**: **0** instances of `SOLUTIONS_MATRIX`, `DISPATCH_DECK`, `OPERATIONAL_STANDARDS`, `VERIFIED_ENGINEERING_RECORD`, `SYSTEM_EXCEPTION_TRAP`, `ERR_COORDINATE_NOT_FOUND`, `SYS_PIPELINE`.
- **Latin Subtitles on Case Studies**: **0** Latin subtitles (all 7 replaced with practical English architectural subtitles).
- **Tag Minimum Font Size & Shape**: All tech stack chips and primary metadata badges standardized to `10px–11px` (`text-[10px]` / `text-[11px]`) with `rounded-full` pill curvature and single-row overflow protection (Rule 3 compliance).
- **Build Status**: `npx tsc --noEmit` and `npm run build` succeed with **0 errors**.

### Qualitative Metrics
- Instant 5-second comprehension for recruiters, technical hiring managers, and consulting clients on every section.
- Crisp, scannable pill tags that look intentional and modern without wrapping onto multiple uneven lines.

---

## 3. Scope of Work

### In-Scope
1. **Practical Display Words & Executive Copy Sweep**:
   - `components/sections/Hero.tsx`
   - `components/sections/Manifesto.tsx`
   - `components/sections/Projects.tsx`
   - `components/sections/Capabilities.tsx`
   - `components/sections/Journey.tsx`
   - `components/sections/Credentials.tsx`
   - `components/sections/Connect.tsx`
   - `components/sections/Education.tsx`
   - `components/sections/About.tsx`
   - `components/services/PavilionHeader.tsx`
   - `components/services/EngagementStandards.tsx`
   - `components/projects/ZigZagProjectCard.tsx`
   - `components/projects/ProjectGalleryHeader.tsx`
   - `app/projects/[slug]/page.tsx`
   - `app/about/page.tsx`
2. **Pill-Tag Curvature (`rounded-full`) & Legible Font Sizing (`10px–11px`)**:
   - Upgrade tech stack chips, skill pills, and metadata badges in `Projects.tsx`, `Capabilities.tsx`, `Journey.tsx`, `Credentials.tsx`, `Connect.tsx`, `ZigZagProjectCard.tsx`, and `About.tsx`.
