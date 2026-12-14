# Product Requirements Document (PRD) — Phase 009: Global CSS Matte Tokens, 3-Role Typography & `0px` Top Datum Navigation

**Document ID**: `DOABLES/009/PRD.md`  
**Phase**: 009 (Single-Phase Scope Only)  
**Target Scope**: Global Styling Shell (`app/globals.css`), Fixed Header (`components/Navigation.tsx`), Sub-Page Colophon (`components/Footer.tsx`)  
**Canonical Visual Blueprint**: [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md)  
**Enforced Guardrails**: [AGENTS.md](file:///e:/Projects/portsite1/AGENTS.md)  
**Status**: SPECIFICATION READY FOR IMPLEMENTATION REVIEW  

---

## 1. Executive Summary & Single-Phase Mandate

Phase 009 establishes the immutable **design system floor** for the entire application without touching scene body layouts yet. Every subsequent page and section depends on replacing legacy frosted-glass CSS variables, floating pill navigation, blue neon dots, and inconsistent typographic classes with strict Swiss Editorial architecture tokens and a `0px` top datum bar.

---

## 2. Line-by-Line Forensic Audit of Phase 009 Files

### 2.1 `app/globals.css` (336 lines audited)
1. **Conflicting Multi-Theme Token Bloat (L9–123)**:
   - Currently mixes legacy `"Unimode Architectural Daylight"`, `"Atelier Chromatic Scale"` (`--atelier-gold`, `--atelier-aegean`, `--atelier-terracotta`), and `--glow: #3b82f6` blue neon definitions alongside Tailwind `@theme inline` tokens.
   - Zero Class-A matte tokens (`--void`, `--slate`, `--paper`, `--signal`, `--hairline-dark`, `--hairline-light`) exist.
2. **Prohibited Frosted Glass & Blur Aurora Rules (L143–161, L319–328)**:
   - `.glass` and `.glass-nav` apply `backdrop-filter: blur(16px..20px)` and multi-layer box-shadows (violates Guardrail 3).
   - `.aurora` defines radial background color-mix blur blobs (`filter: blur(20px)`).
3. **Bubbly Focus Rings & Rounded Scrollbar (L204–227)**:
   - Scrollbar thumb uses `border-radius: 4px`.
   - `:focus-visible` uses a `#38bdf8` sky-blue box-shadow ring with `border-radius: 4px` instead of a sharp `0px` `#E63216` Vermilion outline.
4. **Non-Compliant Editorial Type Classes (L232–259)**:
   - `.display` and `.headline` specify `font-weight: 560` instead of Guardrail 1 weights `700–800`.
   - `.eyebrow` sets `font-size: 0.72rem` (`11.52px`) with `letter-spacing: 0.28em` instead of `11px–12px`, `weight: 500`, `tracking-[0.08em]`.
   - Lacks CSS layout utilities required for Phases 010–016: `.stepped-title`, `.monumental-index-wrap`, `.monumental-index`, `.text-stroke-mask`, `.vertical-axis-label`.

### 2.2 `components/Navigation.tsx` (200 lines audited)
1. **Floating Bubbly Capsule Header (L78–82)**:
   - Uses `fixed top-6` centering a `rounded-full` container with `backdrop-blur-md bg-zinc-900/80 border border-zinc-800 shadow-sm`.
2. **Decorative Glowing Blue Dot (L107–109, L164–166)**:
   - Renders `<span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.9)]" />` next to `Home` on both desktop and mobile menus (violates Guardrails 3 & 5).
3. **Rounded Button, Badges & Sub-11px Micro-Text (L86, L102, L119, L129, L149, L159, L174, L183)**:
   - `Contact →` link uses `rounded-full` (`L119`).
   - Brand logo and desktop links use `rounded-sm` (`L86`, `L102`); mobile menu button uses `rounded-md` (`L129`).
   - Mobile drawer renders at `top-20 left-4 right-4` inside a floating `rounded-2xl backdrop-blur-xl shadow-2xl` card (`L149`), with `rounded-lg` (`L159`) and `rounded` (`L183`) buttons.
   - `"Jump to Scene"` mobile label uses `text-[9px]` (`L174`), violating Guardrail 1 (strict `>= 11px` floor).

### 2.3 `components/Footer.tsx` (22 lines audited)
1. **Generic Zinc Styling & Missing Coordinates (L13–21)**:
   - Uses `bg-zinc-950 border-t border-zinc-800` and generic copy `"Designed & Built with precision."` without matte `#0A0A0B` / `#F4F3EF` palette tokens, hairline rule, `11px` `Geist Mono` coordinates, or primary engineering links (`GitHub ↗`, `LinkedIn ↗`, `Email ↗`).

---

## 3. Functional & Aesthetic Requirements

| Requirement ID | File | Exact Specification | Guardrail Compliance |
| :--- | :--- | :--- | :--- |
| **REQ-009-01** | `app/globals.css` | Define `--void: #0A0A0B`, `--slate: #121316`, `--paper: #F4F3EF`, `--muted: #8A8A8E`, `--signal: #E63216`, `--hairline-dark: rgba(244,243,239,0.14)`, `--hairline-light: rgba(10,10,11,0.14)` cleanly; alias legacy vars (`--background`, `--foreground`, `--border`, `--surface`, `--bg-0`, `--bg-1`, `--ink`, `--line`) to Void/Paper so un-migrated pages remain functional. | Guardrail 3 (3-Token Matte Palette) |
| **REQ-009-02** | `app/globals.css` | Purge `.glass`, `.glass-nav`, `.aurora`, `--atelier-*`, `--unimode-*`, and `--glow`. Convert scrollbar thumb to `0px` and `:focus-visible` to `outline: 2px solid var(--signal); outline-offset: 2px; border-radius: 0px;` | Guardrails 2 & 3 |
| **REQ-009-03** | `app/globals.css` | Standardize `.display`, `.headline` (`weight: 700–800`, `-0.035em` tracking), `.eyebrow` (`11px`, `weight: 500`, `tracking-[0.08em]`), `.mono`, plus `.stepped-title`, `.monumental-index-wrap`, `.monumental-index`, `.text-stroke-mask`, `.vertical-axis-label`. | Guardrails 1 & 7 |
| **REQ-009-04** | `Navigation.tsx` | Convert floating pill to fixed full-width top datum bar: `fixed top-0 inset-x-0 h-14 bg-[#0A0A0B] border-b border-[rgba(244,243,239,0.14)] rounded-none`. Links in `Geist Mono` `11px` uppercase `tracking-[0.08em]`. Active route indicated by `border-b-2 border-[#E63216]`. Remove blue glowing dot completely. | Guardrails 1, 2, 3, 4, 5 |
| **REQ-009-05** | `Navigation.tsx` | Render right-edge CTA as a flush sharp rectangular block: `bg-[#E63216] text-[#F4F3EF] px-5 h-full flex items-center rounded-none font-mono text-[11px] uppercase tracking-[0.08em]`. Label: `Contact →`. | Guardrails 1, 2, 3, 4 |
| **REQ-009-06** | `Navigation.tsx` | Mobile menu trigger uses minimal toggle glyph (`≡` / `×` or clean `Menu` / `X`); mobile drawer spans edge-to-edge directly beneath bar (`top-14 inset-x-0 rounded-none bg-[#0A0A0B] border-b border-[rgba(244,243,239,0.14)]`), all text `>= 11px`, zero `rounded-*`. | Guardrails 1, 2, 5 |
| **REQ-009-07** | `Footer.tsx` | Render non-home subpage footer as flat `bg-[#0A0A0B] border-t border-[rgba(244,243,239,0.14)] py-8` grid with `Geist Mono` `11px` uppercase identity coordinate (`MUHAMMAD HAMZA AHMAD / 2026`) and primary links (`GitHub ↗`, `LinkedIn ↗`, `Email ↗`) using `lib/profile.ts`. Preserve `if (pathname === "/") return null`. | Guardrails 1, 3, 4, 5 |

---

## 4. Acceptance & Verification Criteria

1. `npx tsc --noEmit` exits cleanly (`0` TypeScript errors).
2. `npm run build` succeeds across all routes with zero warnings introduced.
3. Grep scan of `app/globals.css`, `components/Navigation.tsx`, and `components/Footer.tsx` returns **0** matches for:
   - `rounded-(sm|md|lg|xl|2xl|3xl|full)`
   - `backdrop-blur`, `blur-`, `bg-blue-500`, `--atelier-`, `--unimode-`, `.aurora`, `.glass`
   - `font-serif`, `text-\[[0-9](\.[0-9]+)?px\]` (`< 11px`), or `text-\[10` (`10px`).
4. Visual inspection at `http://localhost:3000` (desktop & mobile) confirms crisp `56px` fixed datum bar with clean nav clearance above Hero and sub-pages.

