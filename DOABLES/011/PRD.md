# Product Requirements Document (PRD) — Phase 011: Scene II Stepped Manifesto & Scene IV `01–04` Hairline Accordion

**Document ID**: `DOABLES/011/PRD.md`  
**Phase**: 011 (Single-Phase Scope Only)  
**Target Sections**: `/` — Scene II ([Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx)) & Scene IV ([Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx))  
**Visual Reference Blueprints**: Reference 2 (Stepped `text-indent` + Hanging Column) & Reference 1 (`01–04` Baseline-Clipped Accordion)  
**Canonical Visual Blueprint**: [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md)  
**Enforced Guardrails**: [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md)  
**Status**: SPECIFICATION READY FOR IMPLEMENTATION REVIEW  

---

## 1. Executive Summary & Single-Phase Scope

Phase 011 replaces the two boxed bento sections on `/` — **Scene II (`Manifesto.tsx`)** and **Scene IV (`Capabilities.tsx`)** — with open Swiss Architectural layouts governed strictly by [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md). No other routes or sections are modified in this phase.

---

## 2. Line-by-Line Forensic Audit

### 2.1 `components/sections/Manifesto.tsx` (230 Lines Audited)

| Lines | Current Defect Found | Violated Guardrail | Phase 011 Fix |
| :--- | :--- | :--- | :--- |
| **L4, L9–32, L209–211** | Dynamically imports 3 heavy WebGL `<Canvas>` scenes (`ThoughtSchema3D`, `StructureTopology3D`, `ExecutionTelemetry3D`) inside `rounded-xl` pulse skeletons. | Guardrails 2 & 3 (Zero card bloat, avoid heavy decorative 3D frames) | Remove all dynamic WebGL artifact imports and skeletons cleanly. |
| **L7, L114, L194** | Imports `Brain`, `Layers`, `Cpu`, `Sparkles`, `CheckCircle2`, `ArrowRight` from `lucide-react` and renders decorative `<Sparkles>` + icon chips. | Guardrail 5 (Total ban on decorative Lucide icons) | Remove all Lucide imports completely. |
| **L88–98** | Renders 3 radial ambient light blobs (`radial-gradient(...)`). | Guardrail 3 (No gradient soup) | Render flat Stark Alabaster plane (`bg-[#F4F3EF]`). |
| **L112–116** | `rounded-full` badge with `<Sparkles>` and `text-[10px]` text. | Guardrails 1, 2, 5 (Sub-11px & pill badge ban) | Plain `11px` uppercase `Geist Mono` coordinate `02 / PRINCIPLES`. |
| **L148–226** | 3 `rounded-2xl` 5-stop metallic white-grey gradient cards (`#FFFFFF -> #A1A1AA`) with 6-layer `inset` bevels, `rounded-lg` icon boxes, `text-[9px]` labels, and `rounded-full` `text-[10px]` focus tags. | Guardrails 1, 2, 3, 4 | Replace with open 3-column `1px`-divided horizontal ledger (`#0A0A0B` ink on `#F4F3EF` paper) + inline dot-separated technical keywords. |

### 2.2 `components/sections/Capabilities.tsx` (929 Lines Audited)

| Lines | Current Defect Found | Violated Guardrail | Phase 011 Fix |
| :--- | :--- | :--- | :--- |
| **L1–609** | Four oversized inline decorative gizmo panels (`FrontendTopology3D`, `BackendDataSystems3D`, `IntelligentSystems3D`, `ProductCraft3D`) stuffed with glowing neons and sub-9px labels. | Guardrails 1, 2, 3, 6 | Purge all 4 fake HUD gizmo components completely. |
| **L629–685** | Assigns multi-hue Tailwind neons (`#34d399` emerald, `#38bdf8` sky, `#c084fc` purple, `#fbbf24` amber) per discipline card. | Guardrail 3 (Strict 3-token palette; zero multi-hue neon scatter) | Unify under `--void` (`#0A0A0B`), `--paper` (`#F4F3EF`), `--muted` (`#8A8A8E`), and `--signal` (`#E63216`). |
| **L706–719, L919–926** | Top and bottom dark fuming gradient seams (`linear-gradient`) + `blur-[90px]` glow blob. | Guardrail 3 | Use razor-sharp `0px` plane boundary (`border-t` / `border-b`). |
| **L732–741** | White beveled `rounded-full` pill (`text-[9px]`) with `<Sparkles>`. | Guardrails 1, 2, 5 | Plain `11px` uppercase `Geist Mono` coordinate `04 / CAPABILITIES`. |
| **L773–913** | `2x2` `rounded-2xl` 5-stop metallic cards containing dot matrices, `rounded-full` `text-[8.5px]` badges, `rounded-lg` icon chips, `rounded-full` `text-[10px]` tool pills + `+N` counters, `"SYSTEM PROVEN"` (`text-[8px]`) green ping dots, and `rounded-md` beveled buttons. | Guardrails 1, 2, 3, 4, 5 | Render Reference 1 full-width `01–04` architectural accordion rows separated by `1px` rules, baseline-clipped monumental indices, inline dot-separated stacks (`max 4`), and clean `0px` proof links. |

---

## 3. Functional & Design Requirements (`REQ-011-01` – `REQ-011-06`)

1. **REQ-011-01 (`Manifesto.tsx`) — Flat Matte `#F4F3EF` Stepped Editorial Spread**:
   - Canvas: `bg-[#F4F3EF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-14`.
   - Perimeter Header Row: `02 / PRINCIPLES` (left) and `SYSTEMS PHILOSOPHY` (right) in `11px` uppercase `Geist Mono` (`text-[#8A8A8E]`).
   - Stepped Display Headline (`Space Grotesk`, `clamp(2.25rem, 5vw, 4.25rem)`, weight `800`, `-0.035em` tracking, `leading-[1.0]`, `.stepped-title`): `"Engineering built to survive year two without architectural debt or silent state failures."` with `"year two"` highlighted in `#E63216`.
   - Offset Hanging Copy (`lg:col-start-7 lg:col-span-5 max-w-[38ch] font-sans text-[15px] leading-[1.55]`): `"Good software isn't the code shipped on day one. It is the boundaries and schemas you can rely on long after launch."`
2. **REQ-011-02 (`Manifesto.tsx`) — 3-Column `1px` Hairline Ledger & Perimeter Anchors**:
   - Open `grid-cols-1 md:grid-cols-3 border-t border-b border-[rgba(10,10,11,0.14)] divide-y md:divide-y-0 md:divide-x divide-[rgba(10,10,11,0.14)]`:
     - `01 / SPECIFICATION` — **Domain Models First** — Formal data invariants and edge failure paths mapped prior to framework selection (`Zod · OpenAPI · TypeScript · SQL`).
     - `02 / DETERMINISM` — **Bounded State Machines** — Probabilistic LLM outputs and async queues gated by strict validation schemas (`State Graphs · Idempotency · MCP · Evals`).
     - `03 / EXECUTION` — **Production Soundness** — Sub-second streaming UIs paired with type-safe, zero-leak server topologies (`Next.js 16 · React 19 · FastAPI · Docker`).
   - Bottom baseline row (`flex items-center justify-between pt-5`): plain `11px` uppercase `Geist Mono` anchors `SPECIFICATION`, `DETERMINISM`, `ARCHITECTURE`, `EXECUTION`.
3. **REQ-011-03 (`Capabilities.tsx`) — Full-Width `01–04` Baseline-Clipped Accordion**:
   - Canvas: `bg-[#F4F3EF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-16`.
   - Header Row: Coordinate `04 / CAPABILITIES`, Section H2 `Core Systems & Stack.`, concise `38ch` subtitle `"Deterministic engineering across user interfaces, distributed APIs, agentic workflows, and design tokens."`
   - 4 horizontal rows separated by `border-t border-[rgba(10,10,11,0.14)]` (with final `border-b`):
     - `01`: **Application Engineering** (`React 19 · Next.js 16 · TypeScript · Tailwind`) -> `/projects/joycart`
     - `02`: **Backend & Data Systems** (`Python · FastAPI · PostgreSQL · Redis`) -> `/projects/stockease`
     - `03`: **Intelligent Systems & AI** (`OpenAI SDK · Claude · ChromaDB · MCP`) -> `/projects/aperture`
     - `04`: **Product Craft & Architecture** (`Design Systems · Git · Docker · CI/CD`) -> `/services`
   - Each row embeds `.monumental-index-wrap > .monumental-index` bottom-sheared cleanly against the row rule (`transition-colors`, turning `#E63216` on hover/expand) + subtle expandable specification detail toggled cleanly via `+` / `−` without boxy borders.
4. **REQ-011-04 — Strict Font, Icon & Radius Lock**:
   - Zero Lucide icons, zero `rounded-*` classes (except `rounded-none`), zero sub-`11px` text, zero `font-serif`, zero gradient backgrounds, zero drop shadows.

---

## 4. Acceptance & Verification Gate

- Files Modified: **Only `components/sections/Manifesto.tsx` and `components/sections/Capabilities.tsx`**.
- Guardrail scan across both files returns **0** matches for `rounded-(sm|md|lg|xl|2xl|3xl|full)`, `lucide-react`, `linear-gradient`, `radial-gradient`, `backdrop-blur`, `blur-`, `font-serif`, or `< 11px` micro-text.
- `npx tsc --noEmit` exits `0`.
- Live dev server HTTP checks on `/` confirm HTTP `200`.
