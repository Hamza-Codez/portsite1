# Architecture Specification — Phase 033: Education & Credentials GSAP Choreography

**Document ID**: `DOABLES/033/ARCHITECTURE.md`  
**Phase**: 033  
**Reference PRD**: [DOABLES/033/PRD.md](file:///e:/Projects/portsite1/DOABLES/033/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Component Motion Architecture

```mermaid
flowchart TD
    Edu["Education.tsx"] --> Matrix["3x3 Coursework Grid (ScrollTrigger Stagger 0.045s + Hover 2px Scan-Rule, Fume Bloom, Inner Lift -2px)"]
    Edu --> Chrono["2017-2026 Chronology Rows (ScrollTrigger Stagger 0.09s + Hover Left 2px Vermilion Bar)"]
    Cred["Credentials.tsx"] --> Ledger["11-Row Ledger (Hover/Click -> activeIdx)"]
    Ledger --> Plate["Sticky Carbon Obsidian Plate (No transform on sticky wrapper)"]
    Plate --> Swap["Inner [data-cred-swap] Stagger (0.32s) + Top Scan-Rule Sweep + Fume Pulse + Crosshair 90deg"]
```

---

## 2. GSAP Timing & Safety Specification (Tailwind v4 Safe)

| Component | Target | Motion | Duration / Ease |
| :--- | :--- | :--- | :--- |
| **Education** | Coursework Plates (`9`) | `ScrollTrigger` stagger `y: 16 → 0, opacity: 0.001 → 1` | `0.5s`, `stagger: 0.045` / `power3.out` |
| **Education** | Coursework Hover | `seamRef scaleX: 0 → 1`, `fumeRef opacity: 0.42 → 1`, `innerRef y: 0 → -2` | `0.36s–0.42s` / `power2.inOut` & `sine.out` |
| **Education** | Chronology Rows | `ScrollTrigger` stagger `y: 18 → 0`; Hover left bar `scaleY: 0 → 1` | `0.55s` / `0.35s` |
| **Credentials** | Specimen Switch (`activeIdx`) | `[data-cred-swap]` `y: 8 → 0, opacity: 0 → 1`, top seam `scaleX: 0 → 1`, crosshair `+=90deg`, fume pulse | `0.32s–0.42s` / `power3.out` |

---

## 3. Verification Plan

1. `npx tsc --noEmit` — zero TypeScript errors.
2. Manual visual check on `http://localhost:3000/about`:
   - Scroll into `#education` and verify the 9 coursework plates and chronology rows stagger cleanly.
   - Hover coursework plates and chronology rows to confirm scan-rules, grounded fume bloom, and left Vermilion datum bar.
   - Hover/click across the 11 credentials in `#credentials` and confirm crisp specimen cross-reveal, top scan-rule sweep, crosshair pulse, and intact sticky positioning.
