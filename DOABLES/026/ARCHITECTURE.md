# Architecture Specification — Phase 026: Contact Transmission Console Polish

**Document ID**: `DOABLES/026/ARCHITECTURE.md`  
**Phase**: 026  
**Reference PRD**: [DOABLES/026/PRD.md](file:///e:/Projects/portsite1/DOABLES/026/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Shell["div.relative (bg-[#0A0A0B] border-[#E63216] overflow-hidden rounded-none)"] --> Fume["Grounded Bottom-Right Red Corner Fume (absolute inset-0 z-0 · at 100% 100%)"]
    Shell --> Crosshair["Top-Right 1px Registration Crosshair (z-10 opacity-35)"]
    Shell --> Content["Elevated Console Content (relative z-10)"]
    Content --> Header["Header: 1px Drafting Reticle + DIRECT INQUIRY · 24H WINDOW"]
    Content --> StateSwitch{"status === 'success'"}
    StateSwitch -->|"idle / transmitting / error"| Form["Scope Radio Matrix · Name/Email Inputs · Brief Textarea · 1px Datum Rule · Submit CTA"]
    StateSwitch -->|"success"| Confirm["GSAP-Staggered Confirmation Panel (y: 10->0, opacity: 0->1) + RESET CONSOLE →"]
```

---

## 2. Layering & Styling Tokens

| Layer | Implementation |
| :--- | :--- |
| **Outer Plane** | `relative w-full bg-[#0A0A0B] border border-[#E63216] p-6 sm:p-8 lg:p-10 text-[#FFFFFF] rounded-none overflow-hidden` |
| **Grounded Fume** | `pointer-events-none absolute inset-0 select-none z-0` + `radial-gradient(ellipse 340px 140px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)` |
| **Inputs** | `bg-[#121316] border border-[rgba(244,243,239,0.16)] border-l-2 border-l-transparent focus:border-[#E63216] focus:border-l-[#E63216] text-[#FFFFFF] placeholder:text-[#FFFFFF]/45 rounded-none` |
| **GSAP Success Entrance** | `gsap.fromTo(els, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: "power3.out" })` inside `gsap.context` when `status === "success"`. |

---

## 3. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/sections/TransmissionConsole.tsx](file:///e:/Projects/portsite1/components/sections/TransmissionConsole.tsx) | **MODIFY** | Upgrade console plate to Carbon Obsidian with grounded red corner fume, pure-CSS drafting marks, crisp input placeholders/focus bars, and GSAP confirmation entrance. |
