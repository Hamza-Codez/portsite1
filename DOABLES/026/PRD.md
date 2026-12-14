# Product Requirements Document (PRD) — Phase 026: Contact Transmission Console Polish (`TransmissionConsole.tsx`)

**Document ID**: `DOABLES/026/PRD.md`  
**Phase**: 026  
**Target Milestone**: Homepage Scene VII (`TransmissionConsole.tsx`) Carbon Obsidian Grounded Fume, Drafting Artifacts, Focus Hairlines & GSAP Dispatch Feedback  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 29, 2026  

---

## 1. Executive Summary

Phase 026 completes the final untouched card on the Homepage — **Scene VII: Transmission Console** ([components/sections/TransmissionConsole.tsx](file:///e:/Projects/portsite1/components/sections/TransmissionConsole.tsx)) overlapping the Vermilion direct-channels plane in `Connect.tsx`. It upgrades the inquiry form shell to Carbon Obsidian (`#0A0A0B`) with a grounded bottom-right Vermilion corner fume, restrained pure-CSS Swiss drafting marks, legible input placeholders (`#FFFFFF/45` vs `#FFFFFF` typed input), crisp Vermilion focus hairlines, and a smooth GSAP transition into the dispatch confirmation state.

---

## 2. Problem Statement & User Value

1. **Final Untouched Card on Homepage**: Every other major card across Homepage Scenes II–VI now features Carbon Obsidian `#0A0A0B` plates with grounded bottom-right Vermilion corner fumes and precision hairlines. `TransmissionConsole.tsx` still sits on a flat `#121316` box.
2. **Placeholder Ambiguity**: `placeholder:text-[#FFFFFF]` makes empty inputs look pre-filled. Softening placeholders to `placeholder:text-[#FFFFFF]/45` while keeping all labels, coordinates, and typed values pure `#FFFFFF` dramatically improves form usability.

---

## 3. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Carbon Obsidian Shell & Grounded Bottom-Right Fume** | Upgrade the console container to `relative bg-[#0A0A0B] border border-[#E63216] overflow-hidden rounded-none` with a Full-Bleed Inset bottom-right Vermilion corner fume (`ellipse 340px 140px at 100% 100%`) flush to the bottom border. |
| **FR-02** | **Restrained Pure-CSS Swiss Drafting Marks** | Add a `1px` Swiss drafting circle reticle with Vermilion datum dot beside `DIRECT INQUIRY`, a subtle top-right `1px` registration crosshair, and a `1px` 3-segment architectural datum rule above the submit row. Zero decorative Lucide icons. |
| **FR-03** | **Crisp Input Legibility & Focus Hairlines** | Keep labels and typed text pure `#FFFFFF`, set input placeholders to `placeholder:text-[#FFFFFF]/45`, and highlight focused inputs with a `border-[#E63216]` + `border-l-2 border-l-[#E63216]` active datum bar. |
| **FR-04** | **GSAP Confirmation State Reveal** | When `status === "success"`, smoothly animate the confirmation heading, summary, and reset row into place via GSAP (`y: 10 → 0`, `opacity: 0 → 1`, `stagger: 0.08`, `power3.out`). |

---

## 4. In-Scope & Out-of-Scope

### In-Scope
- [components/sections/TransmissionConsole.tsx](file:///e:/Projects/portsite1/components/sections/TransmissionConsole.tsx) — Visual elevation, grounded bottom-right corner fume, pure-CSS drafting marks, input placeholder/focus polish, and GSAP confirmation entrance.

### Out-of-Scope
- Changing mailto dispatch behavior, validation rules, or `Connect.tsx` left panel.

---

## 5. Verification Criteria

1. **TypeScript Compilation**: `npx tsc --noEmit` exits with code `0`.
2. **Visual & Interaction Check**: Verify `#contact` on `http://localhost:3000/#contact` — grounded bottom-right fume flush to border, distinct placeholder vs typed text, clean focus borders, and smooth GSAP success state reveal.
