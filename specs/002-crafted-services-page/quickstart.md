# Quickstart & Verification Guide

**Feature**: Crafted Services & Solutions Pavilion  
**Branch**: `002-crafted-services-page`  
**Spec Reference**: `specs/002-crafted-services-page/spec.md`  
**Status**: Ready for Verification  

---

## 1. Prerequisites
- Node.js 20+
- npm 10+
- Workspace: `f:\project\portsite1`

---

## 2. Interactive Verification Scenarios

### Scenario 1: Validate Dedicated `/services` Architectural Exhibition
1. Run `npm run dev` and navigate to [http://localhost:3000/services](http://localhost:3000/services).
2. Confirm the page displays the full-width architectural exhibition rather than a duplicate of the small homepage card component.
3. Scroll through all 4 Domain Pavilions:
   - **01: AI Systems & Agentic Engineering** (`#ai-systems`) — Check the Typed State Machine schematic, sprint timeline, deliverable list, and Aperture proof link.
   - **02: Scalable Full-Stack Architecture** (`#full-stack`) — Check the Sub-100ms API pipeline schematic, sprint timeline, and live project references.
   - **03: High-Craft UI/UX & Motion Systems** (`#ui-ux`) — Check the mathematical token rhythm schematic, micro-interaction benchmarks, and Essentify+/Flavourz proofs.
   - **04: Technical Strategy & Code Audits** (`#consulting`) — Check the flamegraph and audit funnel schematic and turnaround guarantees.

### Scenario 2: Validate Interactive Scope & Timeline Estimator
1. Scroll down to the Scope & Timeline Estimator section (`#estimator`).
2. Select a domain (e.g., "AI Systems & Agents").
3. Select an engagement tier (e.g., "Sprint MVP" vs. "Production Platform").
4. Toggle technical add-ons (e.g., "MCP Server Integration" or "Automated CI/CD").
5. Verify:
   - The estimated duration and sprint count updates immediately (<16ms).
   - The deliverables checklist updates dynamically.
   - Clicking "Inquire with this Scope" opens email/WhatsApp pre-filled with the exact configured scope manifest.

### Scenario 3: Validate Homepage Section Preservation
1. Navigate to the homepage [http://localhost:3000/](http://localhost:3000/).
2. Scroll to the Capabilities & Services section (`#services`).
3. Verify that the original interactive 4-tab bento switcher remains completely intact and functions exactly as before.

### Scenario 4: Validate Production Build
Execute the production compiler:
```bash
npm run build
```
Verify:
- 0 TypeScript errors.
- `/services` compiles as a static route (`○ (Static)`).
- All 13+ static/SSG pages prerender cleanly.

