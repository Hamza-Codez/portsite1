# Architecture Specification — Phase 019: Interactive Scope & Timeline Estimator Unification

**Document ID**: `DOABLES/019/ARCHITECTURE.md`  
**Phase**: 019  
**Reference PRD**: [DOABLES/019/PRD.md](file:///e:/Projects/portsite1/DOABLES/019/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Section["section#scope-estimator (bg-[#0A0A0B] text-[#F4F3EF])"] --> Coord["Perimeter Coordinates: 05 / SCOPE CALCULATOR"]
    Section --> Title["Section Heading: Space Grotesk H2 + 45ch Thesis"]
    Section --> Grid["12-Col Workbench (lg:grid-cols-12 gap-8)"]

    Grid --> Left["Left Config Matrix (lg:col-span-8 space-y-8)"]
    Left --> Step1["01 // SELECT CORE ENGAGEMENT TIER (2x2 Grid)"]
    Step1 --> TierBtn["Tier Button (Active: bg-[#0A0A0B] · border-l-2 #E63216 · Bottom-Right Fume · 1px Reticle)"]
    Left --> Step2["02 // ARCHITECTURAL ADD-ONS (2-Col Grid)"]
    Step2 --> AddonBtn["Add-on Button (Selected: bg-[#0A0A0B] · border-l-2 #E63216 · Bottom-Right Fume)"]

    Grid --> Right["Right Sticky Scope Ledger (lg:col-span-4 relative bg-[#0A0A0B] overflow-hidden)"]
    Right --> LedgerFume["Bottom-Right Red Corner Fume (absolute inset-0 z-0 · at 100% 100%)"]
    Right --> Crosshair["Top-Right 1px Architectural Registration Crosshair"]
    Right --> LedgerContent["Elevated Content (relative z-10)"]
    LedgerContent --> Window["Delivery Window + Ideal For Context"]
    LedgerContent --> Deliverables["Included Deliverables + Selected Add-Ons + RESET Trigger"]
    LedgerContent --> DatumRule["1px 3-Segment Architectural Datum Rule + 0px CTA (TRANSMIT INQUIRY →)"]
```

---

## 2. Desktop Visual Blueprint (`/services#scope-estimator`)

```
+=================================================================================+ bg-[#0A0A0B]
|  05 / SCOPE CALCULATOR                  DETERMINISTIC TIMELINE & DELIVERABLES   |
|  INTERACTIVE SCOPE & TIMELINE ESTIMATOR.                                        |
+---------------------------------------------------+-----------------------------+
|  01 // SELECT CORE ENGAGEMENT TIER                | [◎] ESTIMATED SCOPE   [+]   |
|  +-----------------------+----------------------+ |     2 SPRINTS               |
|  |▌ 2 – 3 Weeks       ◎ |  4 – 6 Weeks         | |-----------------------------|
|  |▌ SPRINT MVP BUILD     |  PRODUCTION PLATFORM | | DELIVERY WINDOW             |
|  |▌ Rapid validation...  |  End-to-end scale... | | 2 – 3 WEEKS                 |
|  |▌             ░░░░░░░░ |                      | | Ideal for early-stage...    |
|  +-----------------------+----------------------+ |-----------------------------|
|  |  2 – 4 Weeks          |  1 – 2 Weeks         | | INCLUDED DELIVERABLES (4)   |
|  |  DESIGN SYSTEM        |  ARCHITECTURE AUDIT  | | — Core application...       |
|  |  World-class UI...    |  Targeted audit...   | | — Essential user flows...   |
|  +-----------------------+----------------------+ |-----------------------------|
|                                                   | SELECTED ADD-ONS (1) [RESET]|
|  02 // ARCHITECTURAL ADD-ONS & SUBSYSTEMS         | + AI Agent Integration      |
|  +-----------------------+----------------------+ |-----------------------------|
|  |▌ +1 Week       [ADDED]|  +1 Week         [+] | ─── ── ──────────────────── |
|  |▌ AI AGENT INTEGRATION |  CUSTOM ANALYTICS    | [   TRANSMIT INQUIRY →    ] |
|  |▌             ░░░░░░░░ |                      |                  ░░░░░░░░░░ |
|  +-----------------------+----------------------+ +-----------------------------+
+=================================================================================+
```

---

## 3. Layering & Grounded Fume Specifications

All fume surfaces strictly enforce the **Full-Bleed Inset Grounding Pattern** (`absolute inset-0` + explicit origin `at 100% 100%`) to guarantee zero elevation gap from the bottom border:

| Surface | Dimensions & Gradient | Active Indicator |
| :--- | :--- | :--- |
| **Active Tier Button** | `radial-gradient(ellipse 200px 90px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)` | `border-[#E63216] border-l-2 bg-[#0A0A0B]` + `1px` drafting reticle circle in top-right |
| **Selected Add-On Button** | `radial-gradient(ellipse 180px 80px at 100% 100%, rgba(230, 50, 22, 0.40) 0%, rgba(230, 50, 22, 0.14) 40%, rgba(230, 50, 22, 0.03) 65%, transparent 80%)` | `border-[#E63216] border-l-2 bg-[#0A0A0B]` + solid `#E63216` `ADDED` badge |
| **Sticky Scope Ledger** | `radial-gradient(ellipse 320px 140px at 100% 100%, rgba(230, 50, 22, 0.50) 0%, rgba(230, 50, 22, 0.20) 35%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)` | `border-[#E63216] bg-[#0A0A0B]` + top-right `1px` crosshair + `1px` 3-segment datum rule |

---

## 4. State & Accessibility Contract

- **State**:
  - `selectedTierId: string` (defaults to `scopeTiers[0].id`).
  - `selectedAddonIds: Set<string>` (defaults to empty `Set`; cleared cleanly via `setSelectedAddonIds(new Set())` on `RESET`).
- **ARIA Wiring**:
  - Tier buttons: `aria-pressed={isSelected}`.
  - Add-on buttons: `aria-pressed={isSelected}`.
  - Live summary region: `aria-live="polite"` on the delivery window / selected count readout so screen readers announce updates cleanly.

---

## 5. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/services/ScopeEstimator.tsx](file:///e:/Projects/portsite1/components/services/ScopeEstimator.tsx) | **MODIFY** | Symmetrical 2×2 tier grid, grounded red corner fumes on active tier/add-ons/sticky ledger, pure-CSS Swiss drafting artifacts, `idealFor` readout, and `RESET` add-ons control. |
