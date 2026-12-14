# Product Requirements Document (PRD) — Phase 010: Scene I Hero Planar Split & Z-Axis Stroke Occlusion

**Document ID**: `DOABLES/010/PRD.md`  
**Phase**: 010 (Single-Phase Scope Only)  
**Target Section**: Homepage `/` — Scene I ([components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx))  
**Visual Reference Blueprint**: Reference 1 ("ARDIAN" Editorial System)  
**Canonical Visual Blueprint**: [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md)  
**Enforced Guardrails**: [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md)  
**Status**: SPECIFICATION READY FOR IMPLEMENTATION REVIEW  

---

## 1. Executive Summary & Single-Phase Scope

Phase 010 replaces the current 5-card metallic gradient Hero bento layout (`components/sections/Hero.tsx`) with an authoritative Swiss Editorial planar split directly modeled on Reference 1 ("ARDIAN"). This phase touches **exclusively `components/sections/Hero.tsx`** so the homepage above-the-fold first impression enforces every rule in [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md).

---

## 2. Line-by-Line Forensic Audit of `components/sections/Hero.tsx` (332 Lines Audited)

| Lines | Current Defect Found | Violated Guardrail | Phase 010 Fix |
| :--- | :--- | :--- | :--- |
| **L6–7, L19** | Imports `CheckCircle2`, `Cloud`, `Layers`, `Terminal` from `lucide-react` and mounts `<StudioWallPattern id="heroStudioWall" theme="zinc" />` over `#E4E4E7`. | Guardrails 3, 5, 6 (Decorative icon wall & Lucide icons banned) | Remove all Lucide imports and `<StudioWallPattern>` completely. |
| **L31–45, L123–137, L188–320** | Renders **5 separate `rounded-2xl` bento boxes** with `backdrop-blur-md`, 5-stop metallic linear gradients (`#000000 -> #4a4a55`), and 6-layer `inset` bevel box-shadows. | Guardrails 2 & 3 (Zero bubbly cards, zero gradient soup, no nested boxes) | Eliminate all 5 enclosing cards; lay content directly onto open contrasting matte planes. |
| **L48–50, L157–180** | Uses `rounded-full` eyebrow badge (`text-[11px]`) and a floating `rounded-full` emerald ping dot capsule (`AVAILABLE FOR ROLES`, `text-[9.5px]`) over the portrait. | Guardrails 1, 2, 3, 4 (No pill clouds, no green neon ping, no `<11px` micro-text) | Use clean borderless `11px` `Geist Mono` perimeter coordinates on the plane corners. |
| **L64–89** | `2x2` checklist grid with `<CheckCircle2>` icons and banned copy (`"Production-Tested Delivery"`). | Guardrails 4 & 5 (No decorative checkmarks, no filler badges) | Remove checklist; let the 3-column lower architectural hairline strip carry the disciplines cleanly. |
| **L94–116** | Two `rounded-xl` 3D beveled CTA buttons with inset metallic shadows. | Guardrails 2 & 3 | Replace with crisp `0px` (`rounded-none`) flat matte rectangular triggers (`View Work ↗` and `Contact →`). |
| **L139–154** | Encapsulates portrait inside a `rounded-xl` gradient box (`from-zinc-200 via-zinc-300 to-zinc-400`) inside a dark card. | Guardrails 2, 6, 7 | Place `/assets/Hero/portrait.webp` inside an unobstructed `4:5` cutout container straddling the `0px` seam and intersecting monumental Z-axis typography. |
| **L205–320** | Bottom 3 expertise cards wrap `<Cloud>`, `<Terminal>`, `<Layers>` inside `rounded-lg` mini-boxes with `text-[9.5px]` labels (`01 / CLOUD INFRASTRUCTURE`, etc.). | Guardrails 1, 2, 5 | Render as an open 3-column `1px`-divided strip inside the lower `#0A0A0B` plane (`>= 11px` `Geist Mono` indices + `Space Grotesk` H3 + `34ch` prose + dot-separated inline stack). |
| **L326–329** | Bottom multi-stop transition haze scrim (`from-transparent via-black/25 to-[#000000]`). | Guardrail 3 | Eliminate blurred gradient fades; use razor-sharp `0px` plane edge. |

---

## 3. Functional & Design Requirements (`REQ-010-01` – `REQ-010-06`)

1. **REQ-010-01 — Flat Matte Planar Split**:
   - Upper plane (`~62%` height on desktop): flat matte International Vermilion (`bg-[#E63216]`) with stark Alabaster (`text-[#F4F3EF]`) ink.
   - Lower plane (`~38%` height on desktop): flat matte Carbon Obsidian (`bg-[#0A0A0B]`) with Alabaster (`text-[#F4F3EF]`) ink and `1px solid rgba(244,243,239,0.14)` column rules.
   - Razor-sharp `0px` horizontal intersection seam (`border-t border-[rgba(244,243,239,0.18)]`).
2. **REQ-010-02 — 3-Layer Z-Axis Typographic Stroke Occlusion**:
   - **Layer 1 (`z-10`)**: Monumental display wordmark `HAMZA AHMAD` using `.display` (`Space Grotesk`, weight `800`, `-0.035em` tracking, `text-[clamp(3.25rem,11vw,9.75rem)]`, `leading-[0.88]`, `text-[#F4F3EF]`).
   - **Layer 2 (`z-20`)**: Disk-verified cutout portrait `/assets/Hero/portrait.webp` (`object-contain object-bottom`) overlapping the center of the wordmark and straddling cleanly across the horizontal Vermilion/Obsidian seam.
   - **Layer 3 (`z-30`)**: Exact pixel-registered duplicate wordmark layered above the portrait using `.text-stroke-mask` (`color: transparent; -webkit-text-stroke: 1.5px rgba(244,243,239,0.78); pointer-events: none; aria-hidden="true"`).
3. **REQ-010-03 — Perimeter Coordinates & Editorial Copy**:
   - Top corners inside upper plane (`>= 11px` `Geist Mono`, `tracking-[0.08em] uppercase`): left `01 / SYSTEMS ARCHITECT`, right `FAISALABAD · UTC+5`.
   - Editorial thesis (`Geist Sans`, `15px–16px`, `leading-[1.55]`, `max-w-[36ch]`): concise 2-sentence engineering summary without buzzword filler.
   - CTA triggers (`rounded-none`, `11px` uppercase `Geist Mono`): `View Work ↗` (`bg-[#0A0A0B] text-[#F4F3EF]`) and `Contact →` (`border border-[#F4F3EF] text-[#F4F3EF]`).
4. **REQ-010-04 — Lower `1px` Divided Discipline Columns**:
   - 3 equal horizontal columns on `#0A0A0B` (`01 / CLOUD`, `02 / AGENTIC AI`, `03 / WEB SYSTEMS`) separated by `1px solid rgba(244,243,239,0.14)` top and column rules (`md:grid-cols-3 md:divide-x divide-[rgba(244,243,239,0.14)]`).
   - Each column renders strictly text: `11px` `Geist Mono` coordinate, `Space Grotesk` H3 (`text-lg sm:text-xl font-bold`), `1` crisp sentence (`max-w-[34ch]`, `14px`), and `11px` inline dot-separated stack (`max 4` items, `text-[#8A8A8E]`).
5. **REQ-010-05 — Nav Clearance & Responsive Overflow Lock**:
   - Top padding `pt-20 sm:pt-24 lg:pt-28` below the `h-14` (`56px`) fixed top datum bar; `overflow-x-clip` so monumental `10rem` text never introduces horizontal scrollbars on mobile.

---

## 4. Acceptance & Verification Gate

- Target File Modified: **Only `components/sections/Hero.tsx`**.
- Verified `/assets/Hero/portrait.webp` (`166,768` bytes) confirmed present on disk.
- Static scan on `components/sections/Hero.tsx` confirms **0 matches** for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `StudioWallPattern`, `lucide-react`, `linear-gradient`, `backdrop-blur`, `font-serif`, emojis, or `< 11px` text (`text-\[[0-9]` / `text-\[10`).
- `npx tsc --noEmit` exits `0`.
