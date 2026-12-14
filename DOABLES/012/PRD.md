# Product Requirements Document (PRD) — Phase 012: Scene III Selected Works & `/projects` Archive

**Document ID**: `DOABLES/012/PRD.md`  
**Phase**: 012 (Single-Phase Scope Only)  
**Target Scope**: Homepage Scene III ([Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx)) & `/projects` Destination Archive ([ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx), [ZigZagProjectCard.tsx](file:///e:/Projects/portsite1/components/projects/ZigZagProjectCard.tsx), [CuratedProjectGallery.tsx](file:///e:/Projects/portsite1/components/projects/CuratedProjectGallery.tsx))  
**Canonical Visual Blueprint**: [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md)  
**Enforced Guardrails**: [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md)  
**Status**: SPECIFICATION READY FOR IMPLEMENTATION REVIEW  

---

## 1. Executive Summary & Single-Phase Scope

Phase 012 strips every fake browser window, frosted blur strip, metallic gradient bevel card, glowing status badge, and floating cover-art sticker across both Scene III (`/#projects`) and the `/projects` gallery page, replacing them with unobstructed `0px` (`rounded-none`) `16:10` cover plates, flat Carbon Obsidian / Slate planes, inline dot-separated tech stacks, and hairline structural dividers.

---

## 2. Line-by-Line Forensic Audit of Target Files

### 2.1 `components/sections/Projects.tsx` (592 Lines Audited)
- **L8–10, L131, L136**: Imports `ArrowUpRight`, `ChevronLeft`, `ChevronRight`, `Sparkles`, `ExternalLink` from `lucide-react`, mounts `<StudioWallPattern id="projectsStudioWall" theme="zinc" />` over `bg-[#E4E4E7]`, and adds a top black-to-transparent blur/gradient seam (Guardrails 3, 5, 6).
- **L150–232**: Frosted `rounded-2xl backdrop-blur-[6px]` header box wrapping a `rounded-full` `<Sparkles>` badge (`text-[9px]`) and `rounded-lg` 3D beveled filter buttons with glowing `#34d399` emerald count chips (`text-[8px]`) (Guardrails 1, 2, 3, 5).
- **L237–279**: `rounded-full` `PROJECT [ 01 / 10 ]` emerald capsule (`text-[10px]`) and `rounded-lg` beveled arrow buttons (Guardrails 1, 2, 3).
- **L315–352**: Footer containing `text-[9px]` micro-text and a `rounded-full` beveled scrub progress capsule (Guardrails 1, 2).
- **L381–590**: `ProjectCard` uses a `rounded-2xl` 5-stop metallic gradient (`#050507 -> #3a3a44`), 6-layer `inset` bevels, stippled dot grid overlay, `text-[8.5px]` header, `rounded-full` `text-[7.5px]` `"LIVE"` / `"VERIFIED"` pulsing green dot pills, `rounded-xl` recessed media shell with diagonal glare gradient (`linear-gradient(135deg, rgba(255,255,255,0.18)...)`) and floating `rounded-full` `text-[9.5px]` `year • role` badge over cover art, 3 `rounded-full` `text-[9.5px]` stack pills + `+N` badge, `text-[8px]` pulsing dot footer, and `rounded-xl` / `rounded-md` beveled action links (Guardrails 1, 2, 3, 4, 6).

### 2.2 `components/projects/ProjectGalleryHeader.tsx` (111 Lines Audited)
- **L5, L97**: Imports decorative icons `Sparkles`, `Terminal`, `Filter` (Guardrail 5).
- **L24–25**: Renders two large `blur-3xl` glow orbs (Guardrail 3).
- **L31–40**: `rounded-full` gradient badge (`text-[10px]`) with pulsing green emerald dot (`10 Verified Systems`) (Guardrails 1, 2, 3).
- **L43**: Applies `font-serif` (banned — no serif loaded in `layout.tsx`, Guardrail 1).
- **L66–91**: `rounded-lg` gradient beveled filter buttons with `text-[9px]`/`text-[9.5px]` count badges (Guardrails 1, 2, 3).

### 2.3 `components/projects/ZigZagProjectCard.tsx` (263 Lines Audited)
- **L7**: Imports decorative Lucide icons `ArrowUpRight`, `ExternalLink`, `Terminal`, `CheckCircle2` (Guardrail 5).
- **L28–43**: `rounded-2xl` gradient card enclosure with two `blur-3xl` corner glow orbs (Guardrails 2, 3).
- **L55–93**: `rounded-xl` fake monitor shell containing fake macOS 3-dot window studs (`3 rounded-full bg-zinc-700`), fake `<Terminal>` URL bar (`text-[9.5px]`), and pulsing green `PROD` dot (`text-[9px]`) (Guardrails 1, 2, 5, 6).
- **L108–118**: Bottom gradient overlay and two floating `rounded-md` `text-[9px]` tech badges covering image art (Guardrails 1, 2, 6).
- **L135–148**: `rounded-full` `text-[10px]` project index and category pills with `text-[10.5px]` header metadata (Guardrails 1, 2, 4).
- **L175–191**: Nested `rounded-lg` metric boxes (`shadow-inner`) with `text-[8.5px]`–`text-[9.5px]` micro-text (Guardrails 1, 2).
- **L200–256**: `rounded` `text-[10px]` tech chips + `+N` counter and `rounded-xl` gradient buttons (Guardrails 1, 2, 3).

### 2.4 `components/projects/CuratedProjectGallery.tsx` (112 Lines Audited)
- **L36–72**: Alternates harsh white/dark full-page blocks connected by `bg-gradient-to-b` and `bg-gradient-to-t` fade seams (Guardrail 3).
- **L80, L87**: `rounded-2xl` empty state box and `rounded-lg` reset button (Guardrail 2).

---

## 3. Deterministic Requirements (`REQ-012-01` – `REQ-012-05`)

1. **REQ-012-01 — Clean Unobstructed `16:10` (`0px`) Project Cover Plates**:
   - Eliminate all fake macOS 3-dot headers, fake URL bars, diagonal glare overlays, floating image pills, and `blur-3xl` orbs across `Projects.tsx` and `ZigZagProjectCard.tsx`.
   - Every cover renders cleanly inside `relative aspect-[16/10] w-full rounded-none border border-[rgba(244,243,239,0.14)] overflow-hidden bg-[#121316]` preserving existing disk-verified paths and `PREVIEW_FALLBACKS`.
2. **REQ-012-02 — Scene III Horizontal Studio Rail (`components/sections/Projects.tsx`)**:
   - Preserve the spring-damped horizontal scroll choreography (`useScroll` + `useSpring` + `useTransform` + mobile horizontal track) and top/bottom `pt-20 sm:pt-24 lg:pt-28` nav clearance.
   - Convert backdrop from `<StudioWallPattern>` / `#E4E4E7` to solid matte Carbon Obsidian (`bg-[#0A0A0B] text-[#F4F3EF] border-b border-[rgba(244,243,239,0.14)]`).
   - Top bar (`border-b border-[rgba(244,243,239,0.14)] pb-4`): left `03 / SELECTED WORKS` (`11px` uppercase `Geist Mono` `text-[#E63216]`) + `Space Grotesk` H2 `Selected Systems.`; right inline filter buttons (`ALL`, `AI & AGENTS`, `FULL-STACK`, `FRONTEND`, `ACADEMIC`) in `11px` uppercase `Geist Mono` (active item highlighted with `#E63216` text and `border-b-2 border-[#E63216]`), tabular counter (`01 / 10`), and sharp `0px` `1px`-bordered `←` / `→` step buttons.
   - Each `ProjectCard` (`w-[84vw] sm:w-[360px] lg:w-[390px] rounded-none border border-[rgba(244,243,239,0.14)] bg-[#121316]`): unobstructed `16:10` cover on top, `11px` coordinate (`01 / {project.category} / {project.year}`), `Space Grotesk` H3 title (`text-lg sm:text-xl`), `14px` `Geist Sans` 2-line tagline (`max-w-[36ch] line-clamp-2`), inline dot-separated stack (`project.techStack.slice(0, 4).join(" · ")`, `11px` `Geist Mono` `text-[#8A8A8E]`), and `1px`-top-divided action bar (`Case Study →`, optional `Live ↗`, optional `Source ↗`).
   - Bottom progress bar: full-width `2px` sharp horizontal track (`bg-[rgba(244,243,239,0.14)]`) driven by `scaleX: smoothProgress` in solid `#E63216` Vermilion + `All Archive (10) →` link to `/projects`.
3. **REQ-012-03 — `/projects` Gallery Header (`ProjectGalleryHeader.tsx`)**:
   - Matte Carbon Obsidian (`bg-[#0A0A0B] text-[#F4F3EF] pt-24 sm:pt-28 lg:pt-32 pb-10 border-b border-[rgba(244,243,239,0.14)]`).
   - Replace `font-serif` with `Space Grotesk` H1 (`clamp(2.5rem, 6vw, 5.25rem)`, weight `800`, `-0.035em` tracking): `Selected Works.`
   - Crisp `1px`-bordered `0px` filter bar (`11px` uppercase `Geist Mono`, active in solid `#E63216` `#F4F3EF`) + right coordinate `SHOWING {filteredCount} / {CASE_STUDIES.length}`.
4. **REQ-012-04 — `/projects` Alternating Exhibition Ledger (`ZigZagProjectCard.tsx` & `CuratedProjectGallery.tsx`)**:
   - Remove alternating white fade seams in `CuratedProjectGallery.tsx`; unify onto matte Carbon Obsidian (`bg-[#0A0A0B]`) divided strictly by crisp `1px solid rgba(244,243,239,0.14)` horizontal rules between spreads.
   - Each `ZigZagProjectCard` uses an unboxed 12-column spread (`grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start`):
     - `md:col-span-7`: Direct `<Link>` to `/projects/${study.slug}` wrapping the clean `16:10` `0px` cover plate.
     - `md:col-span-5`: Coordinate line (`{exhibitNumber} / {study.category} / {study.year}` in `11px` `Geist Mono`), `Space Grotesk` H2 title (`text-2xl sm:text-3xl`), `Geist Sans` concise summary (`max-w-[42ch]`), clean `1px`-divided 2-column verified metrics row (`>= 11px` labels), plain inline dot-separated stack (`study.techStack.slice(0, 4).join(" · ")`), and sharp `0px` action row (`Case Study →`, optional `Live ↗`, optional `GitHub ↗`).
5. **REQ-012-05 — Strict Icon & Font Compliance**:
   - Zero `lucide-react` imports, zero `GithubIcon` inside `ZigZagProjectCard` / `Projects` (use crisp plain text `Source ↗` / `GitHub ↗`), zero `font-serif`, zero `< 11px` fonts, zero `rounded-*` classes (except `rounded-none`).

---

## 4. Acceptance & Verification Gate

- Target Files Modified: `components/sections/Projects.tsx`, `components/projects/ProjectGalleryHeader.tsx`, `components/projects/ZigZagProjectCard.tsx`, `components/projects/CuratedProjectGallery.tsx`.
- Compliance scan across all 4 files returns **0** matches for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `StudioWallPattern`, `lucide-react`, `linear-gradient`, `backdrop-blur`, `blur-`, `font-serif`, or `< 11px` text (`text-\[[0-9](\.[0-9]+)?px\]` / `text-\[10`).
- `npx tsc --noEmit` exits `0`.
- Live dev server HTTP checks on `/` and `/projects` return HTTP `200`.
