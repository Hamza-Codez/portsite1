# Architecture Specification — Phase 022: About Page 01 / Architecture Principles Carbon Plates & GSAP Spotlight

**Document ID**: `DOABLES/022/ARCHITECTURE.md`  
**Phase**: 022  
**Reference PRD**: [DOABLES/022/PRD.md](file:///e:/Projects/portsite1/DOABLES/022/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Section["section#about (bg-[#F4F3EF] text-[#0A0A0B])"] --> Header["Header: 01 / ARCHITECTURE PRINCIPLES · Space Grotesk H2 · 38ch Thesis"]
    Section --> Grid["3-Col Carbon Obsidian Plate (bg-[#0A0A0B] · onMouseLeave -> reset)"]
    Grid --> Card["article 01–03 (relative p-6 sm:p-8 overflow-hidden · GSAP spotlight target)"]
    Card --> TopSeam["GSAP 1px Vermilion Top Scan-Rule (scaleX: 0 -> 1, GSAP-owned)"]
    Card --> Fume["Grounded Bottom-Right Red Fume (absolute inset-0 · opacity 0.55 -> 1)"]
    Card --> Content["Elevated Content (relative z-10 flex-col justify-between)"]
    Content --> Coord["1px Drafting Reticle + Coordinate (01 / ARCHITECTURE)"]
    Content --> Copy["Space Grotesk H3 + 36ch Geist Sans Description"]
    Content --> Footer["1px 3-Segment Datum Rule + Inline Geist Mono Tokens"]
```

---

## 2. Desktop Visual Blueprint (`/about#about`)

```
+=================================================================================+ bg-[#F4F3EF]
|  01 / ARCHITECTURE PRINCIPLES                                                   |
|  ENGINEERING FOR THE LONG TERM.              A disciplined, empirical approach  |
|                                              to software systems where...       |
| +-------------------------+-------------------------+-------------------------+ |
| |=========================|                         |                         | | ← 1px Vermilion
| | [◎] 01 / ARCHITECTURE   | [◎] 02 / AI-NATIVE      | [◎] 03 / CRAFTSMANSHIP  | |   top seam (active)
| | Design for year two,    | Models are primary      | Surprise is a defect.   | | bg-[#0A0A0B]
| | not the demo.           | actors.                 | Predictability wins     | | text-[#F4F3EF]
| | The goal is never code  | LLMs belong inside      | over clever...          | |
| | that merely runs once...| explicit state...       |                         | |
| |                         |                         |                         | |
| | ─── ── ──────────────── | ─── ── ──────────────── | ─── ── ──────────────── | | 1px datum rule
| | Maintainable · Scalable | Retrieve · Reason · Eval| Strict Types · Zero-Leak| |
| |              ░░░░░░░░░░ |              ░░░░░░     |              ░░░░░░     | | ← Bottom-right
| +-------------------------+-------------------------+-------------------------+ |   red fume (100% 100%)
+=================================================================================+
```

---

## 3. GSAP Hover Choreography & Tailwind v4 Safety Protocol

To avoid Tailwind v4's standalone CSS `scale` conflict (learned in Phase 021), **zero Tailwind `scale-*` or `opacity-*` classes** are placed on GSAP-animated elements. All initial transforms and opacities are owned exclusively by `gsap.set(...)` inside `gsap.context(...)`:

| Target | Resting State (`gsap.set`) | Active Hover State | Reverse / Idle |
| :--- | :--- | :--- | :--- |
| **Top `1px` Vermilion Scan-Rule** | `scaleX: 0`, `transformOrigin: "left center"` | `scaleX: 1` (`0.48s`, `power2.inOut`) | `scaleX: 0` (`0.42s`, `power2.inOut`) |
| **Grounded Corner Fume** | `opacity: 0.55`, `scale: 0.94`, `transformOrigin: "bottom right"` | `opacity: 1`, `scale: 1` (`0.55s`, `sine.out`) | `opacity: 0.55`, `scale: 0.94` (`0.48s`, `sine.inOut`) |
| **Principle Card (Active vs. Siblings)** | `opacity: 1` | Active: `opacity: 1`; Siblings: `opacity: 0.58` (`0.42s`, `power2.inOut`) | All: `opacity: 1` (`0.42s`, `power2.inOut`) |

---

## 4. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/sections/About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx) | **MODIFY** | Upgrade 3-column ledger to Carbon Obsidian (`#0A0A0B`) plates with grounded bottom-right Vermilion corner fumes, pure-CSS drafting marks, and GSAP hover spotlight choreography. |
