# Architecture Specification — Phase 014: Scene VII Overlapping Contact Planes & Direct Dispatch

**Document ID**: `DOABLES/014/ARCHITECTURE.md`  
**Phase**: 014  
**Reference PRD**: [DOABLES/014/PRD.md](file:///e:/Projects/portsite1/DOABLES/014/PRD.md)  

---

## 1. Reference 2 Non-Blur Planar Overlap Diagram

```mermaid
flowchart LR
    Backdrop["#0A0A0B Canvas (Scene VII / #contact)"] --> BackPlane["Back Plane: lg:col-start-1..7 bg-[#E63216] (Direct Coordinates)"]
    Backdrop --> FrontPlane["Front Plane: lg:col-start-6..13 lg:mt-16 bg-[#121316] border-[#E63216] (TransmissionConsole)"]
    BackPlane -.->|1-Column Horizontal Overlap| FrontPlane
```

---

## 2. Structural Desktop Blueprint

```
+=================================================================================+ bg-[#0A0A0B]
|                                                                                 |
|  +-------------------------------------------+                                  | bg-[#E63216]
|  | 07 / CONTACT                              |                                  | Back Plane (z-10)
|  |                                           |                                  | rounded-none (0px)
|  | INITIATE A BUILD OR AUDIT.           +----+--------------------------------+ |
|  | 36ch concise inquiry summary.        | DIRECT INQUIRY           24H WINDOW | | bg-[#121316]
|  |                                      | ----------------------------------- | | Front Plane (z-20)
|  | ------------------------------------ | SCOPE: [AI] [FULL-STACK]            | | 1px #E63216 border
|  | EMAIL     dev.hamzaahmad@gmail.com   |        [UI SYSTEMS] [AUDIT]         | | lg:mt-16 offset
|  |           [COPY]                     |                                     | |
|  | ------------------------------------ | NAME   ____________________________ | | 0px inputs
|  | WHATSAPP  +92 305 877 7185 ↗         | EMAIL  ____________________________ | |
|  | ------------------------------------ | BRIEF  ____________________________ | |
|  | LOCATION  Faisalabad · UTC+5         |                                     | |
|  | ------------------------------------ |                [TRANSMIT INQUIRY →] | | bg-[#E63216] CTA
|  | PROFILES  GITHUB ↗   LINKEDIN ↗      +-------------------------------------+ |
|  +--------------------------------------+                                       |
+---------------------------------------------------------------------------------+ border-t 1px
  MUHAMMAD HAMZA AHMAD / 2026                 SYSTEMS ARCHITECT · FULL-STACK ENG.
+=================================================================================+
```

---

## 3. Functional State Preservation (`TransmissionConsole.tsx`)

- Retains full interactive validation (`name.trim()`, `email.includes("@")`, `message.trim().length >= 8`), simulated dispatch pipeline state (`idle -> transmitting -> success`), and the fallback background `mailto:${profile.email}` link dispatch so zero client messages are lost.
- Replaces all multi-stop gradients, blur shadows, `rounded-3xl`/`rounded-xl`/`rounded-full` geometry, and Lucide spinners/icons with pure Tailwind `0px` matte styling and crisp typographic feedback.
