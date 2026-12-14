# Architecture Specification — Phase 034: Services Pavilions Deliverable Ledger

**Document ID**: `DOABLES/034/ARCHITECTURE.md`  
**Phase**: 034  
**Reference PRD**: [DOABLES/034/PRD.md](file:///e:/Projects/portsite1/DOABLES/034/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Shared Component Architecture

```mermaid
flowchart TD
    AI["AISystemsPavilion.tsx (surface='elevated')"] --> Ledger["DeliverableLedger.tsx (GSAP ScrollTrigger + 4-Layer Hover Spotlight)"]
    FS["FullStackPavilion.tsx (surface='obsidian')"] --> Ledger
    UI["UIUXCraftPavilion.tsx (surface='elevated')"] --> Ledger
    CA["CodeAuditPavilion.tsx (surface='obsidian')"] --> Ledger
```

---

## 2. Per-Stage GSAP Spec (Tailwind v4-Safe)

| Layer | Idle (`gsap.set`) | Active Hover | Sibling Hover | Duration / Ease |
| :--- | :--- | :--- | :--- | :--- |
| **Left Datum Bar (`barRef`)** | `scaleY: 0`, origin `top center` | `scaleY: 1` | `scaleY: 0` | `0.38s` / `power2.inOut` |
| **Grounded Fume (`fumeRef`)** | `opacity: 0.45, scale: 0.94`, origin `bottom right` | `opacity: 1, scale: 1.03` | `opacity: 0.24, scale: 0.92` | `0.45s` / `sine.out` |
| **Crosshair (`crosshairRef`)** | `opacity: 0.3, rotation: 0` | `opacity: 0.9, rotation: 90` | `opacity: 0.18, rotation: 0` | `0.42s` / `power3.out` |
| **Stage Content (`contentRef`)** | `x: 0, opacity: 1` | `x: 4, opacity: 1` | `x: 0, opacity: 0.72` | `0.34s` / `power3.out` |

---

## 3. Verification Plan

1. `npx tsc --noEmit` — zero TypeScript errors across all 5 files.
2. Manual check on `http://localhost:3000/services`: scroll through all 4 pavilions (`AI Systems`, `Full-Stack`, `UI/UX Craft`, `Code Audit`) and verify staggered stage entrances and hover spotlight across both dark and light sections.
