# Product Requirements Document (PRD) — Phase 014: Scene VII Overlapping Contact Planes & Direct Dispatch

**Document ID**: `DOABLES/014/PRD.md`  
**Phase**: 014 (Single-Phase Scope Only)  
**Target Scope**: Homepage `/#contact` — Scene VII ([Connect.tsx](file:///e:/Projects/portsite1/components/sections/Connect.tsx) & [TransmissionConsole.tsx](file:///e:/Projects/portsite1/components/sections/TransmissionConsole.tsx))  
**Visual Reference Blueprint**: Reference 2 (Asymmetric Non-Blur Overlapping Red & Black Planes)  
**Canonical Visual Blueprint**: [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md)  
**Enforced Guardrails**: [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md)  
**Status**: SPECIFICATION READY FOR IMPLEMENTATION REVIEW  

---

## 1. Executive Summary & Single-Phase Scope

Phase 014 transforms Scene VII (`/#contact`) — [Connect.tsx](file:///e:/Projects/portsite1/components/sections/Connect.tsx) and [TransmissionConsole.tsx](file:///e:/Projects/portsite1/components/sections/TransmissionConsole.tsx) — from synthetic hardware gimmicks (gold NFC chip, spinning green radar cone, pulsing emerald badges, `blur-[140px]` haze, and `rounded-3xl` 5-stop metallic cards) into Reference 2's flat non-blur planar overlap: a solid Vermilion (`#E63216`) direct-contact plane physically intersected by a `1px`-bordered Matte Slate (`#121316`) inquiry console.

---

## 2. Line-by-Line Forensic Audit of Target Files

### 2.1 `components/sections/Connect.tsx` (467 Lines Audited)
- **L6–22**: Imports 15 decorative Lucide icons (`Mail`, `MapPin`, `Sparkles`, `CheckCircle2`, `Copy`, `Check`, `ArrowUpRight`, `Send`, `ExternalLink`, `ShieldCheck`, `Globe2`, `Clock`, `Terminal`, `Activity`, `Cpu`) (Guardrail 5).
- **L25, L156**: Imports and renders `<StudioWallPattern id="connectStudioWall" theme="zinc" />` (Guardrail 6).
- **L36–69**: `SmartChipEmblem` renders a fake gold `#d4af37` metallic chip with a traveling white laser dot (`rounded-md`, `rounded-full`) (Guardrails 2, 3, 6).
- **L76–97**: `MiniRadarBeacon` renders an emerald spinning `conic-gradient` radar (`rounded-full`, `bg-emerald-950/30`) (Guardrails 2, 3, 6).
- **L105–130**: `MiniSignalEqualizer` renders 7 animated sky/emerald gradient equalizer bars (Guardrails 2, 3, 6).
- **L159–162**: Massive `blur-[140px]` sky/emerald radial glow orb behind the card (Guardrail 3).
- **L174–185**: `rounded-full` `text-[9px]` `<Sparkles>` header pill with emerald `2026` highlight (Guardrails 1, 2, 5).
- **L215–438**: `rounded-3xl` 5-stop metallic business card (`#09090c -> #1e1e28 -> #0c0c10`) featuring stippled dots, `rounded-full` `text-[8.5px]` emerald status pill, `text-[9px]` metadata, `rounded-xl` email/WhatsApp keycaps (`text-[9px]`/`text-[10.5px]`), `rounded-lg` social icon buttons, and `rounded-full` `text-[9.5px]` focus tags (Guardrails 1, 2, 3, 4).
- **L456**: Bottom footer bar uses `text-[8.5px]` micro-text and a pulsing emerald dot (Guardrails 1, 3).

### 2.2 `components/sections/TransmissionConsole.tsx`
- **Decorative Icon Imports**: Imports `Send`, `CheckCircle2`, `Loader2`, `Sparkles`, `AlertCircle`, `RefreshCw` from `lucide-react` (Guardrail 5).
- **Container & Chrome**: Uses a `rounded-2xl sm:rounded-3xl` 5-stop metallic gradient enclosure with 4-layer `inset` bevels, a pulsing emerald status dot, and glowing `rounded-full` pills (`"Priority Channel"`, `"SLA: Response within 24h"` — banned by Guardrails 1, 2, 3, 4).
- **Interactive Controls**: Scope selector uses `rounded-full` glowing emerald chips; form inputs, error alert box, and submit/reset buttons use `rounded-xl` geometry and focus rings in emerald-400 (Guardrails 2, 3).
- **Filler Copy**: Uses verbose status copy (`"End-to-end encrypted dispatch to primary engineer terminal."`) instead of plain, to-the-point microcopy (Guardrail 4).

---

## 3. Deterministic Requirements (`REQ-014-01` – `REQ-014-05`)

1. **REQ-014-01 — Purge Synthetic Hardware Toys & Decorative Icons**:
   - Delete `SmartChipEmblem`, `MiniRadarBeacon`, `MiniSignalEqualizer`, `<StudioWallPattern>`, `blur-[140px]` glow, and all `lucide-react` / `SocialIcons` decorative keycap wrappers.
2. **REQ-014-02 — Reference 2 Non-Blur Planar Overlap (`Connect.tsx`)**:
   - Outer section: Flat Carbon Obsidian (`bg-[#0A0A0B] text-[#F4F3EF] pt-20 sm:pt-24 lg:pt-28 pb-10 min-h-[100dvh] flex flex-col justify-between rounded-none`).
   - 12-column overlapping grid (`grid grid-cols-1 lg:grid-cols-12 items-start relative`):
     - **Left / Back Coordinate Plane (`lg:col-start-1 lg:col-end-7 bg-[#E63216] text-[#F4F3EF] p-8 sm:p-10 lg:p-12 lg:pb-20 z-10 rounded-none`)**:
       - Top coordinate `07 / CONTACT` (`11px` uppercase `Geist Mono` `text-[#0A0A0B] font-bold`).
       - `Space Grotesk` H2 (`clamp(2.25rem, 4.5vw, 3.75rem)`, weight `800`, `-0.035em` tracking, `leading-[0.95]`): `Initiate a Build or Audit.`
       - Concise 2-sentence engineering inquiry note (`max-w-[36ch]`, `15px` `Geist Sans`).
       - 4-Row `1px`-Divided Coordinate Table (`border-t border-[rgba(244,243,239,0.22)]`):
         1. `EMAIL`: `{profile.email}` + `0px` `COPY` / `COPIED` button (`11px` uppercase `Geist Mono`).
         2. `WHATSAPP`: `{profile.phone} ↗` link.
         3. `LOCATION`: `{profile.location} · UTC+5`.
         4. `PROFILES`: Plain primary social links from `lib/profile.ts` (`GitHub ↗`, `LinkedIn ↗`).
     - **Right / Front Overlapping Plane (`TransmissionConsole.tsx` mounted in `lg:col-start-6 lg:col-end-13 lg:mt-16 z-20`)**:
       - Sharp `0px` matte slate container (`bg-[#121316] text-[#F4F3EF] border border-[#E63216] p-7 sm:p-9 rounded-none`), overlapping Column 6 horizontally and stepped vertically downward without drop-shadow blur.
3. **REQ-014-03 — Sharp `0px` Direct Dispatch Console (`TransmissionConsole.tsx`)**:
   - Top bar (`border-b border-[rgba(244,243,239,0.14)] pb-3 mb-6 flex items-center justify-between`): `DIRECT INQUIRY` (`11px` `Geist Mono` `text-[#E63216]`) | `RESPONSE · 24H` (`11px` `Geist Mono` `text-[#8A8A8E]`).
   - 4-Cell `1px`-bordered Scope Selector (`AI SYSTEMS`, `FULL-STACK`, `UI SYSTEMS`, `SYSTEMS AUDIT` inside `grid grid-cols-2 border-t border-l border-[rgba(244,243,239,0.14)]`), active cell styled `bg-[#E63216] text-[#F4F3EF]`, inactive `bg-[#0A0A0B] text-[#8A8A8E] hover:text-[#F4F3EF]`.
   - Crisp `0px` form controls (`Name`, `Email`, `Brief`) using `bg-[#0A0A0B] border border-[rgba(244,243,239,0.14)] focus:border-[#E63216] focus:outline-none px-3.5 py-2.5 font-mono text-xs text-[#F4F3EF] rounded-none`.
   - Crisp error state (`border border-[#E63216] bg-[#0A0A0B] text-[#E63216] p-3 font-mono text-xs`) and confirmed dispatch panel (`INQUIRY PREPARED — ZERO LOSS MAILTO TRIGGERED` + plain `NEW MESSAGE` button).
   - Preserves existing form validation logic and background `mailto:` dispatch trigger verbatim.
4. **REQ-014-04 — Closing Homepage Colophon Bar (`Connect.tsx`)**:
   - Bottom `1px` top-bordered bar (`pt-6 mt-12 border-t border-[rgba(244,243,239,0.14)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8E]`) displaying `{profile.fullName} / 2026` and `SYSTEMS ARCHITECT · FULL-STACK ENGINEER` (`>= 11px`, zero pulsing emerald dots).

---

## 4. Acceptance & Verification Gate

- Target Files Modified: `components/sections/Connect.tsx`, `components/sections/TransmissionConsole.tsx`.
- Compliance scan across both files returns **0** matches for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `StudioWallPattern`, `lucide-react`, `linear-gradient`, `conic-gradient`, `backdrop-blur`, `blur-`, `font-serif`, or `< 11px` micro-text (`text-\[[0-9]` / `text-\[10`).
- `npx tsc --noEmit` exits `0`.
- Live dev server check on `http://localhost:3000/` returns HTTP `200`.
