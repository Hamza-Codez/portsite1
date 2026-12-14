# Architecture Specification — Phase 016: Crafted Engineering Services Matrix (`/services`)

**Document ID**: `DOABLES/016/ARCHITECTURE.md`  
**Phase**: 016  
**Reference PRD**: [DOABLES/016/PRD.md](file:///e:/Projects/portsite1/DOABLES/016/PRD.md)  
**Status**: DRAFT (Awaiting User Review & Approval)  

---

## 1. Structural Component Architecture

```mermaid
flowchart TD
    Page["app/services/page.tsx (bg-[#0A0A0B] pt-20..28)"]

    Header["PavilionHeader.tsx<br/>Dossier Overview · 45ch Thesis · 6-Item Hairline Datum Anchor Bar"]
    
    subgraph Domains["Alternating Matte Domain Pavilions"]
        AI["AISystemsPavilion.tsx<br/>Domain 01: #0A0A0B · Deterministic Agentic Pipeline Stepper · Sprint Ledger"]
        FS["FullStackPavilion.tsx<br/>Domain 02: #121316 · Scalable Platform Architecture · Sprint Ledger"]
        UI["UIUXCraftPavilion.tsx<br/>Domain 03: #0A0A0B · Design System & Motion Specification · Sprint Ledger"]
        Audit["CodeAuditPavilion.tsx<br/>Domain 04: #121316 · Code Audit & Systems Modernization · Sprint Ledger"]
    end

    Estimator["ScopeEstimator.tsx<br/>0px #121316 Plate · 1px #E63216 Border · Tier Selection · Real-time Scope Ledger"]
    Standards["EngagementStandards.tsx<br/>#F4F3EF Paper Plane · 4-Column 1px Institutional Hygiene Ledger"]
    FAQ["ClientFAQAccordion.tsx<br/>#0A0A0B Plane · Category Filters · 1px Hairline Rows · + / − Toggles"]

    Page --> Header
    Page --> Domains
    Domains --> AI
    Domains --> FS
    Domains --> UI
    Domains --> Audit
    Page --> Estimator
    Page --> Standards
    Page --> FAQ
```

---

## 2. Desktop Blueprint (`/services`)

```
+=================================================================================+ bg-[#0A0A0B]
|  06 / SERVICES                                      SOLUTIONS MATRIX // 2026    | pt-20 sm:pt-24
| ------------------------------------------------------------------------------- | border-b 1px
|  ARCHITECTURAL ENGINEERING SERVICES                                             | Space Grotesk
|  Production-grade AI agentic workflows, scalable full-stack web platforms,      | 45ch Geist Sans
|  design systems, and rigorous code audits.                                      |
| ------------------------------------------------------------------------------- | border-b 1px
|  [01 AI SYSTEMS]  [02 FULL-STACK]  [03 UI/UX]  [04 AUDIT]  [ESTIMATOR]  [FAQ]   | 11px Mono Nav
+=================================================================================+
|                                                                                 |
|  DOMAIN 01 // AI SYSTEMS & AGENTIC ENGINEERING                     bg-[#0A0A0B] |
|  +---------------------------------------------------------------------------+  |
|  | THESIS & PHILOSOPHY                      INTERACTIVE PIPELINE SCHEMATIC   |  |
|  | Problem Statement (38ch)                 [01 Ingestion] [02 Reason]       |  |
|  | Architectural Solution (38ch)            [03 Gate] [04 Execution]         |  |
|  |                                          [05 Continuous Eval]             |  |
|  | ------------------------------------------------------------------------- |  |
|  | SPRINT DELIVERY:  [WEEK 1] Context       [WEEK 2] State Machine           |  | 3-Col 1px
|  |                   [WEEKS 3-4] Eval       PROOF: APERTURE ↗                |  | Ledger
|  +---------------------------------------------------------------------------+  |
|                                                                                 |
|  DOMAIN 02 // SCALABLE FULL-STACK WEB ARCHITECTURE                 bg-[#121316] |
|  [ Identical high-craft structure on Matte Slate with Event-Driven Pipeline ]  |
|                                                                                 |
|  INTERACTIVE SCOPE & TIMELINE ESTIMATOR                            bg-[#121316] |
|  +---------------------------------------------------------------------------+  | border-[#E63216]
|  | SELECT TIER: [SPRINT / MVP]  [PRODUCTION PLATFORM]  [ENTERPRISE AUDIT]    |  | 0px buttons
|  | ADD-ONS:     [ ] Auth & RBAC   [ ] Multi-model Router   [ ] Evals Suite   |  | 0px toggles
|  | ------------------------------------------------------------------------- |  |
|  | ESTIMATED WINDOW: 2–4 WEEKS           [TRANSMIT INQUIRY TO CONSOLE →]     |  | bg-[#E63216]
|  +---------------------------------------------------------------------------+  |
|                                                                                 |
|  INSTITUTIONAL HYGIENE & ENGAGEMENT STANDARDS                      bg-[#F4F3EF] |
|  +---------------------------------------------------------------------------+  | 1px hairline
|  | 01 / IP OWNERSHIP       | 02 / DETERMINISTIC SLA | 03 / HYGIENE           |  |
|  | 100% Client Ownership   | Sub-24h response       | Zero-leak telemetry    |  |
|  +---------------------------------------------------------------------------+  |
|                                                                                 |
|  CLIENT CONSULTATION FAQ                                           bg-[#0A0A0B] |
|  +---------------------------------------------------------------------------+  |
|  | 01  How are sprints structured and billed?                             [+] |  | 1px hairline
|  | 02  What is the technical handover artifact package?                    [+] |  | rows with
|  | 03  Do you offer post-launch maintenance SLAs?                          [+] |  | + / − toggles
|  +---------------------------------------------------------------------------+  |
+=================================================================================+
```

---

## 3. Component Refactoring Specifications

### A. `PavilionHeader.tsx`
- Remove `<StudioWallPattern>`, 12 `lucide-react` imports (`Bot`, `Server`, `Sparkles`, `Compass`, `Calculator`, `ShieldCheck`, `HelpCircle`, `Activity`, `Zap`, `Play`, `Cpu`, `Database`).
- Standardize on flat `#0A0A0B` with `Space Grotesk` title, concise thesis prose, and 6-button horizontal anchor bar with sharp `0px` buttons.

### B. `AISystemsPavilion.tsx`, `FullStackPavilion.tsx`, `UIUXCraftPavilion.tsx`, `CodeAuditPavilion.tsx`
- Remove pseudo-4D metal consoles ("machined titanium chassis", "physical corner screws", "traveling photon streams", "CRT scans").
- Build a unified, high-craft domain presentation:
  - Header: Domain Number (`01–04`) in monumental Geist Mono, Title in `Space Grotesk`, Tagline in Geist Sans.
  - 2-Column Core:
    - Left: Problem Statement vs Architectural Solution (`38ch` measure, `15px` Geist Sans).
    - Right: 5-Node Interactive Schematic Stepper rendered with clean `0px` `#0A0A0B` cards and hairline rules.
  - Sprint Delivery Plan: 3-column `1px`-divided ledger (`Week 1`, `Week 2`, `Weeks 3–4`).
  - Handover Artifacts & Proof of Work: 1-column hairline list and clean link cards with directional arrows (`↗`).

### C. `ScopeEstimator.tsx`
- Remove `Calculator`, `Sparkles`, `Clock`, `Layers`, `Mail`, `ArrowUpRight`, `Plus`, `Check`, `ShieldCheck`, `Terminal` from `lucide-react`.
- Style container as sharp `0px` `#121316` plate with `border border-[#E63216]`.
- Tier selector: 3-column grid of `0px` buttons (`bg-[#0A0A0B]` vs `bg-[#E63216]`).
- Add-ons: sharp `0px` selection toggles.
- Real-time output: Scope summary in `Space Grotesk` + `Geist Mono` and sharp `0px` CTA button linking directly to `/#contact`.

### D. `EngagementStandards.tsx`
- Remove `FileCheck2`, `Clock`, `ShieldCheck`, `Zap`, `CheckCircle2` and boxed shadow cards.
- Render on flat `#F4F3EF` paper plane with a 4-column `1px`-divided protocol ledger (`01 / IP OWNERSHIP`, `02 / DETERMINISTIC SLA`, `03 / HYGIENE`, `04 / PRICING TRANSPARENCY`).

### E. `ClientFAQAccordion.tsx`
- Remove `ChevronDown`, `HelpCircle`, `ArrowUpRight`, and rounded gradient card styling.
- Render on `#0A0A0B` with 5 category filter buttons (`ALL`, `ENGAGEMENT & SPRINTS`, `TECHNICAL STACK`, `BILLING & IP`, `POST-LAUNCH`), hairline accordion rows (`border-b border-[rgba(244,243,239,0.14)]`), and clean `+` / `−` toggles.
