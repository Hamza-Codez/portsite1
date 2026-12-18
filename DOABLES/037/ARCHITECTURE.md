# Architecture Specification — Phase 037: 6-Slot 3D Prism-Flip Exhibition Stage

**Document ID**: `DOABLES/037/ARCHITECTURE.md`  
**Phase**: 037  
**Reference PRD**: [DOABLES/037/PRD.md](file:///e:/Projects/portsite1/DOABLES/037/PRD.md)  
**Status**: COMPLETED  

---

## 1. Desktop `5 × 2` Interlocking Grid Geometry (`lg:`)

```mermaid
flowchart TD
    Grid["lg:grid-cols-5 lg:grid-rows-2 (100dvh Exhibition Stage)"]
    Grid --> LeftL["Left L-Enclave:<br/>Slot 0 (c1,r1) · Slot 1 (c1,r2) · Slot 2 (c2,r2)"]
    Grid --> RightL["Right Inverted-L Enclave:<br/>Slot 3 (c4,r1) · Slot 4 (c5,r1) · Slot 5 (c5,r2)"]
    Grid --> UpperSlogan["Upper Open Slogan Zone:<br/>col-start-2 col-span-2 row-start-1"]
    Grid --> LowerSlogan["Lower Open Slogan Zone:<br/>col-start-3 col-span-2 row-start-2"]
```

---

## 2. Double-Sided 3D Prism Flip State Machine (Zero-Flash Handoff)

```mermaid
sequenceDiagram
    participant Scheduler as Random Stagger Timer (2.4s–3.2s)
    participant State as Slot State (front, back, axis)
    participant GSAP as GSAP 3D Prism Timeline (0.95s)

    Scheduler->>State: Pick eligible slot (not hovered, not lastFlipped) + next standby project
    State->>State: Mount incoming project onto hidden Back Face (rotateY/X 180deg)
    State->>GSAP: Trigger weighted 3D flip timeline
    GSAP->>GSAP: 0.00s–0.16s: Anticipation recess (scale 0.96) + top Vermilion scan-rule pulse
    GSAP->>GSAP: 0.12s–0.88s: Smooth 180deg 3D flip (power3.inOut) + subtle sheen
    GSAP->>GSAP: 0.78s–0.95s: Settle scale -> 1.00
    GSAP->>State: onComplete -> Promote back -> front, return old front to standby queue, reset rotation -> 0
```

---

## 3. Slot Coordinates & Flip Axes

| Slot | Grid Placement (`lg:`) | Preferred 3D Flip Axis |
| :---: | :--- | :--- |
| **0** | `lg:col-start-1 lg:row-start-1` | `rotateY` (Horizontal Prism) |
| **1** | `lg:col-start-1 lg:row-start-2` | `rotateX` (Vertical Split-Flap) |
| **2** | `lg:col-start-2 lg:row-start-2` | `rotateY` (Horizontal Prism) |
| **3** | `lg:col-start-4 lg:row-start-1` | `rotateX` (Vertical Split-Flap) |
| **4** | `lg:col-start-5 lg:row-start-1` | `rotateY` (Horizontal Prism) |
| **5** | `lg:col-start-5 lg:row-start-2` | `rotateX` (Vertical Split-Flap) |

---

## 4. Curated Rotating Editorial Slogans (Stepped Center Stage)

| Pair | Upper Chamber (`col 2–3, row 1`) | Lower Chamber (`col 3–4, row 2`) |
| :---: | :--- | :--- |
| **01** | `BUILT TO OUTLAST` / **`YEAR TWO.`** | `ZERO SILENT FAILURES.` |
| **02** | `SYSTEMS BEFORE` / **`FRAMEWORKS.`** | `DETERMINISTIC BY DESIGN.` |
| **03** | `CRAFTED FOR` / **`PRODUCTION.`** | `ENGINEERED FOR SCALE.` |

---

## 5. Verification Plan

1. `npx tsc --noEmit` — zero TypeScript errors.
2. Desktop (`1440px`) check on `http://localhost:3000/#projects`:
   - Confirm exact 6-slot interlocking L-bracket layout + stepped central slogan chambers.
   - Watch random 3D flips every `2.4–3.2s` — verify smooth `perspective: 1200px` 3D rotation, zero mid-flip flicker, hover pause, and all 10 projects rotating through.
3. Mobile (`360px`) check: confirm slogan centerpiece stacks cleanly above 6 rotating cards with zero horizontal overflow.
