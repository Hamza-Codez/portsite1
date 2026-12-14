# Phase 0: Research & Architectural Resolutions

**Feature**: Crafted Services & Solutions Pavilion  
**Branch**: `002-crafted-services-page`  
**Spec Reference**: `specs/002-crafted-services-page/spec.md`  
**Status**: Completed  

---

## 1. Technical Context & Baseline Decisions

### Decision 1: Separation of Concerns (Homepage Overview vs. Dedicated Pavilion)
- **Decision**: Keep the existing `components/sections/Services.tsx` untouched on `app/page.tsx` for fast scanning and master canvas cohesion. Build a dedicated, expansive component suite (`components/services/*`) exclusively for `app/services/page.tsx`.
- **Rationale**: The homepage requires a lean, balanced conversion sequence (Hero $\rightarrow$ Services $\rightarrow$ Projects $\rightarrow$ ...). In contrast, a visitor navigating explicitly to `/services` is seeking deep architectural due-diligence, exhaustive deliverable scopes, proof points, and interactive pricing/estimation.
- **Alternatives Considered**: Expanding the homepage section (rejected: bloats homepage vertical scroll and slows initial canvas comprehension) or replacing both with the same component (rejected: violates explicit user instruction).

### Decision 2: Architectural Pavilion Visual Schematics
- **Decision**: In each of the 4 domain pavilions, render custom SVG/CSS hardware schematics illustrating the engineering workflow:
  1. *AI Systems*: The Typed State Machine & Eval Harness (Context $\rightarrow$ MCP Tool Call $\rightarrow$ Schema Gate $\rightarrow$ Eval Benchmark).
  2. *Full-Stack Architecture*: The Sub-100ms Distributed Pipeline (Edge SSR $\rightarrow$ Server Actions $\rightarrow$ Microservice $\rightarrow$ ACID Relational DB).
  3. *UI/UX Craft*: The Precision Rhythm & Compositing Stack (Tokens $\rightarrow$ 4/8px Scale $\rightarrow$ GPU translateZ $\rightarrow$ WCAG AAA Contrast).
  4. *Technical Strategy*: The Audit & Remediation Funnel (Profile Flamegraph $\rightarrow$ Vulnerability Scan $\rightarrow$ Priority Roadmap).
- **Rationale**: Elite software craft is demonstrated through clear systems thinking and observable architecture, not vague bullet points.
- **Alternatives Considered**: Stock vector illustrations or generic icons (rejected: lacks authentic engineering credibility and contradicts precision editorial theme).

### Decision 3: Interactive Scope & Timeline Estimator Architecture
- **Decision**: Build a client-side stateful configuration engine (`components/services/ScopeEstimator.tsx`) allowing clients to toggle:
  - Primary Domain (AI Systems, Full-Stack, UI/UX, Strategy)
  - Scale Tier (Sprint MVP, Production Platform, Architecture Overhaul, Advisory Retainer)
  - Technical Add-ons (MCP Integration, Relational Schema & Migrations, Motion System, Automated CI/CD)
  - Dynamically outputting: Estimated Sprints/Duration, Handover Artifact Manifest, and a 1-click transmission button pre-formatting email subjects and WhatsApp messages.
- **Rationale**: Founders and product leads want immediate clarity on project feasibility and timelines without having to book an introductory call just to get rough parameters.
- **Alternatives Considered**: Multi-page form with backend database submission (rejected: introduces unnecessary database dependencies; direct mailto/WhatsApp transmission has zero friction and immediate deliverability).

### Decision 4: Anchor-Based Deep-Linking & Accessibility
- **Decision**: Provide clean anchor identifiers (`#ai-systems`, `#full-stack`, `#ui-ux`, `#consulting`, `#estimator`, `#standards`, `#faq`) integrated with Lenis smooth scrolling and `scroll-mt-24` offset headers.
- **Rationale**: Allows direct linking from marketing proposals, LinkedIn discussions, or external inquiries straight to the relevant domain pavilion.
- **Alternatives Considered**: URL query parameters alone (rejected: standard hash anchors provide superior bookmarking and native browser history behavior).

---

## 2. Summary of Resolutions

| Component | Resolution | Validation Gate |
| :--- | :--- | :--- |
| **Homepage `/`** | Unmodified `components/sections/Services.tsx` | Visual regression test confirms identical home canvas |
| **Dedicated `/services`** | New modular pavilion components in `components/services/` | Full viewport audit confirms deep content density |
| **Domain Pavilions** | 4 deep-dive pavilions with philosophy, schematics, deliverables, and proofs | Each pavilion includes >= 3 verified case study links |
| **Estimator Widget** | Reactive client configurator with URL/transmission export | Reactive state updates in < 16ms with 0 layout shift |
| **Standards & FAQ** | Accordion FAQ and engagement hygiene matrix | Accessible keyboard navigation and WCAG AAA contrast |

