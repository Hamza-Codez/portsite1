# Product Requirements Document (PRD) — Phase 013: Scene V Timeline, Scene VI Credentials & `/about`

**Document ID**: `DOABLES/013/PRD.md`  
**Phase**: 013 (Single-Phase Scope Only)  
**Target Scope**: Homepage Scene V ([Journey.tsx](file:///e:/Projects/portsite1/components/sections/Journey.tsx)), Scene VI ([Credentials.tsx](file:///e:/Projects/portsite1/components/sections/Credentials.tsx)), and `/about` Route ([app/about/page.tsx](file:///e:/Projects/portsite1/app/about/page.tsx), [About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx), [Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx))  
**Visual Reference Blueprint**: Reference 3 ("LOGAN MCMAHON" Architectural Spread — `-90deg` Vertical Labels & Tabular Chronology)  
**Canonical Visual Blueprint**: [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md)  
**Enforced Guardrails**: [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md)  
**Status**: SPECIFICATION READY FOR IMPLEMENTATION REVIEW  

---

## 1. Executive Summary & Single-Phase Scope

Phase 013 unifies Scene V (`/#journey`), Scene VI (`/#credentials`), and the `/about` dossier route under deterministic Swiss Editorial architecture: `-90deg` rotated vertical-axis titles paired with clean `1px`-divided chronology rows, an interactive 11-row tabular credential ledger with a sharp `0px` specimen plate, and a serif-free, orb-free `/about` dossier. No other routes or sections are edited in this phase.

---

## 2. Line-by-Line Forensic Audit of Target Files

### 2.1 `components/sections/Journey.tsx` (333 Lines Audited)
- **L7–24**: Imports 17 decorative Lucide icons (`GraduationCap`, `Microscope`, `Code2`, `Cpu`, `Sparkles`, `Milestone`, `MapPin`, `Calendar`, etc.) (Guardrail 5).
- **L28–61, L79–85, L298–300**: Dynamically imports 5 heavy WebGL 3D canvases (`EuclideanCoordinate3D`, `EmpiricalHelix3D`, `SiliconComputeDie3D`, `DistributedMeshGlobe3D`, `AgenticHyperCore3D`) inside `rounded-xl` pulse skeletons.
- **L71–77, L184–191**: Defines 5 multi-hue neon palettes (`#38bdf8`, `#34d399`, `#a78bfa`, `#f59e0b`, `#10b981`) and renders a glowing `rounded-full` rainbow vertical bar (Guardrail 3).
- **L99–125**: Top gradient seam, dot-matrix grid overlay, and 3 radial blur blobs (Guardrail 3).
- **L140–149, L209–324**: `rounded-full` `<Sparkles>` header pill (`text-[9px]`), `rounded-xl` glowing node icon boxes, `rounded-2xl` 5-stop metallic cards, `rounded-full` `text-[9.5px]`/`text-[10px]` period/yard pills, and pulsing `"VERIFIED RECORD"` (`text-[9.5px]`) footers (Guardrails 1, 2, 3, 4, 5).

### 2.2 `components/sections/Credentials.tsx` (420 Lines Audited)
- **L8–17**: Imports decorative icons `Award`, `CheckCircle2`, `Calendar`, `Building2`, `Sparkles`, `ShieldCheck`, `ChevronRight`, `ExternalLink` (Guardrail 5).
- **L21–52**: Defines 5 multi-hue `ISSUER_COLORS` (`#0284c7`, `#2563eb`, `#059669`, `#7c3aed`, `#d97706`) (Guardrail 3).
- **L77–90, L410–417**: Top and bottom fuming gradient overlays + `blur-[90px]` glow blob (Guardrail 3).
- **L102–113**: White beveled `rounded-full` badge with `<Award>` and `text-[9px]` text (`11 ACCREDITATIONS`) (Guardrails 1, 2, 5).
- **L140–252**: `rounded-3xl` 5-stop metallic box hosting a `blur-3xl` colored neon orb (`L157`), `<ShieldCheck>` header (`text-[9px]`), 11 `rounded-xl` multi-colored tiles (`text-[7px]` index, `text-[8.5px]` issuer), and `"AUTHENTICATED RECORD"` (`text-[8px]`) (Guardrails 1, 2, 3, 4).
- **L260–403**: `rounded-2xl` spotlight card featuring `rounded-full` `text-[8.5px]` issuer pill, `text-[8px]` `"VERIFIED"`/`"CREDENTIAL"` tags, `rounded-xl` radial-glow badge container, `rounded-full` `text-[9.5px]` skill chips, `"100% AUDITABLE"` (`text-[8.5px]`), and `rounded-full` `text-[9.5px]` issuer chips (Guardrails 1, 2, 3, 4).

### 2.3 `app/about/page.tsx` (153 Lines Audited)
- **L7**: Imports `ArrowUpRight`, `Compass`, `ShieldCheck` (Guardrail 5).
- **L29–30, L106**: Three `blur-3xl` glow orbs (Guardrail 3).
- **L36–45, L110–119**: `rounded-full` `text-[10px]` gradient pills with pulsing green dots and `<ShieldCheck>` (Guardrails 1, 2, 3, 4, 5).
- **L47**: Uses banned `font-serif` on `<h1>` (`"Craft, code, and conviction."`) (Guardrail 1).
- **L59–74, L131–147**: `rounded-lg` jump pills (`text-[10.5px]`) and `rounded-lg` gradient CTA buttons (Guardrails 1, 2, 3).

### 2.4 `components/sections/About.tsx` (167 Lines Audited)
- **L5**: Imports `Layers`, `Sparkles`, `Code2`, `ShieldAlert` (Guardrail 5).
- **L46–47, L110–111**: `blur-3xl` and `blur-2xl` glow orbs (Guardrail 3).
- **L57–66**: Emerald-dot `rounded-full` pill (`text-[10px]`) (Guardrails 1, 2, 3).
- **L98–161**: 3 `rounded-2xl` gradient cards containing `rounded-full` `text-[9.5px]` `PILLAR 01` pills, `rounded-xl` icon boxes, and `rounded-full` `text-[10px]` token chips (Guardrails 1, 2, 3, 5).

### 2.5 `components/sections/Education.tsx` (340 Lines Audited)
- **L9–10**: Imports `DecorativeNode` (3D WebGL nodes) and `GraduationCap`, `Compass`, `CheckCircle2` (Guardrail 5).
- **L22–60**: `MilestoneCard` uses `rounded-2xl` gradient box, corner `blur-3xl` glows, and `rounded-full` `text-[10px]` pills (Guardrails 1, 2, 3).
- **L110–223**: `rounded-md` `text-[10px]` header badge, two `rounded-2xl` dark gradient boxes (`text-[10px]` labels), `rounded-md` CGPA badge, and 9 `rounded-lg` coursework tiles with `<CheckCircle2>` (Guardrails 1, 2, 3, 5).
- **L238–330**: `rounded-md` `text-[10px]` badge, glowing spine line (`shadow-[0_0_12px_rgba(255,255,255,0.8)]`), `rounded-full` `text-[10px]` spine nodes, and 5 `<DecorativeNode>` 3D scenes (Guardrails 1, 2, 3, 5).

---

## 3. Deterministic Requirements (`REQ-013-01` – `REQ-013-04`)

1. **REQ-013-01 — Scene V Reference 3 Vertical-Axis Chronology (`Journey.tsx`)**:
   - Canvas: Flat Matte Slate (`bg-[#121316] text-[#F4F3EF] border-b border-[rgba(244,243,239,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 rounded-none`).
   - Asymmetric 12-column grid (`grid-cols-1 lg:grid-cols-12 gap-8`):
     - `lg:col-span-2`: Top coordinate `05 / TRAJECTORY` (`11px` uppercase `Geist Mono` `text-[#E63216]`) paired with desktop `.vertical-axis-label` (`CHRONOLOGY · 2017—2026` in `12px` uppercase `Geist Mono` `text-[#8A8A8E]`).
     - `lg:col-span-10`: Section H2 `Evolution & Foundations.` (`Space Grotesk`, `clamp(2.25rem, 5vw, 4.5rem)`) + `max-w-[40ch]` concise subtitle, followed by a 5-row `border-t border-[rgba(244,243,239,0.14)]` chronological table rendering `Period` (`11px` `Geist Mono` `#E63216`), `Milestone Title` (`Space Grotesk` `1.25rem–1.5rem`), `Place` (`11px` `Geist Mono` `text-[#8A8A8E]`), and `Description` (`14px–15px` `Geist Sans`, `max-w-[42ch]`).
2. **REQ-013-02 — Scene VI Tabular Credential Ledger & Sticky `0px` Specimen Plate (`Credentials.tsx`)**:
   - Canvas: Flat Stark Alabaster (`bg-[#F4F3EF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 rounded-none`).
   - Header: Coordinate `06 / CREDENTIALS` (`11px` `Geist Mono` `#E63216`), H2 `Credentials.`, and crisp `max-w-[38ch]` summary.
   - 12-column interactive split:
     - `lg:col-span-7`: 11-row hairline list (`border-t border-[rgba(10,10,11,0.14)]`); clicking or hovering selects `activeIdx`. Active row switches cleanly to `bg-[#0A0A0B] text-[#F4F3EF]` with `#E63216` numeral; inactive rows show `#0A0A0B` text with clean `hover:bg-[#EAE9E4]`. Zero multi-colored tiles, zero `< 11px` micro-text.
     - `lg:col-span-5 lg:sticky lg:top-20`: Clean `0px` matte Carbon Obsidian specimen plate (`bg-[#0A0A0B] text-[#F4F3EF] p-6 sm:p-8 border border-[#0A0A0B] rounded-none`) showing credential index `01–11`, issuer & date (`11px` `Geist Mono`), clean unblurred `activeCred.badge` image (`object-contain`), `Space Grotesk` H3 title, concise description (`max-w-[38ch]`), and plain dot-separated skills (`activeCred.skills`).
   - Bottom issuer string: Plain inline `Geist Mono` `11px` coordinate `{issuers.join(" · ")}`.
3. **REQ-013-03 — `/about` Architectural Dossier (`app/about/page.tsx`, `About.tsx`, `Education.tsx`)**:
   - `app/about/page.tsx`: Flat `#0A0A0B` dossier header (`pt-24 sm:pt-28 lg:pt-32 pb-12 border-b border-[rgba(244,243,239,0.14)]`), removing `font-serif`, `blur-3xl` orbs, pulsing pills, and `rounded-lg` buttons. Renders `Space Grotesk` H1 (`Architecture & Foundations.`), crisp `0px` jump bar (`Philosophy ↓`, `Education ↓`, `Credentials ↓`), `<About />`, `<Education />`, `<Credentials />`, and flat `#0A0A0B` inquiry bar (`Initiate Contact →` `#E63216` button + `Archive →`).
   - `About.tsx`: Flat `#F4F3EF` 3-column `1px`-divided Triad ledger (`01 / ARCHITECTURE`, `02 / AI-NATIVE`, `03 / CRAFTSMANSHIP`) with dot-separated inline tokens (`p.tokens.join(" · ")`). Zero Lucide icons, zero gradients, zero blur orbs.
   - `Education.tsx`: Remove `DecorativeNode` and all Lucide icons; Section A on `#0A0A0B` renders a clean 12-col degree + `3x3` `1px`-bordered coursework grid (`B.S. Computer Science` + 9 coursework cells with zero check icons or boxes); Section B renders a compact `1px`-divided chronological ledger (`2017–2026`) on `#121316` without glowing conduits or 3D widgets.

---

## 4. Acceptance & Verification Gate

- Target Files Modified: `components/sections/Journey.tsx`, `components/sections/Credentials.tsx`, `components/sections/About.tsx`, `components/sections/Education.tsx`, `app/about/page.tsx`.
- Compliance scan across all 5 files returns **0** matches for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `DecorativeNode`, `lucide-react`, `linear-gradient`, `radial-gradient`, `backdrop-blur`, `blur-`, `font-serif`, or `< 11px` micro-text (`text-\[[0-9]` / `text-\[10`).
- `npx tsc --noEmit` exits `0`.
- Live dev server HTTP checks on `/` and `/about` return HTTP `200`.
