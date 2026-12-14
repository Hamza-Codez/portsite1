# Architecture Specification — Phase 010: Scene I Hero Planar Split & Z-Axis Stroke Occlusion

**Document ID**: `DOABLES/010/ARCHITECTURE.md`  
**Phase**: 010  
**Reference PRD**: [DOABLES/010/PRD.md](file:///e:/Projects/portsite1/DOABLES/010/PRD.md)  

---

## 1. Z-Axis Stacking & Plane Composition Diagram

```mermaid
flowchart TB
    Section["<section id='home'> overflow-x-clip bg-[#0A0A0B]"] --> Upper["Upper Plane: bg-[#E63216] (Vermilion ~62% viewport height)"]
    Section --> Lower["Lower Plane: bg-[#0A0A0B] (Obsidian, 1px top & column dividers)"]
    subgraph ZStack["Pixel-Registered Z-Axis Chamber"]
        Z10["z-10: Solid #F4F3EF 'HAMZA AHMAD' (.display Space Grotesk)"]
        Z20["z-20: /assets/Hero/portrait.webp Cutout Straddling 0px Seam"]
        Z30["z-30: Wireframe 'HAMZA AHMAD' (.text-stroke-mask pointer-events-none)"]
    end
    Upper --> ZStack
    Lower --> Strip["3-Column 1px Hairline Strip (01/CLOUD · 02/AI · 03/WEB)"]
```

---

## 2. Structural Desktop Blueprint (Reference 1 Geometry)

```
+=================================================================================+  top datum nav (56px)
|  (pt-20 sm:pt-24 lg:pt-28 clearance inside #E63216 Vermilion upper plane)        |
|  01 / SYSTEMS ARCHITECT                                    FAISALABAD · UTC+5   |  11px Geist Mono
|                                                                                 |
|                      +-----------------------------+                            |
|   H  A  M  Z  A      |                             |       A  H  M  A  D        |  z-10 solid #F4F3EF
|   ===================|=== PORTRAIT CUTOUT (z-20) ==|===================         |  z-30 stroke outline
|                      |                             |                            |
|  34ch concise thesis |                             |  [VIEW WORK ↗] [CONTACT →] |  0px sharp actions
+----------------------|                             |----------------------------+  0px Horizontal Seam
|                      +-----------------------------+                            |  bg-[#0A0A0B]
| 01 / CLOUD                   | 02 / AGENTIC AI            | 03 / WEB SYSTEMS    |  1px border-t &
| Distributed Cloud Systems    | Deterministic AI Agents    | High-Craft Web Apps |  divide-x rules
| Resilient APIs and fault-    | Bounded multi-agent tool   | Next.js 16 & React  |  14px Geist Sans
| tolerant event queues.       | schemas and evals.         | 19 streaming UI.    |
| Go · K8s · Redis · SQL       | Python · OpenAI · MCP · Zod| TS · Next · Tailw.  |
+=================================================================================+
```

---

## 3. Exact Registration Rules for Z-Axis Stroke Occlusion

To ensure the wireframe outlines (`z-30`) match the solid background lettering (`z-10`) to the exact subpixel:
1. Both elements wrap inside one `relative w-full` flex container spanning the exact same width and left/right padding (`px-4 sm:px-6 lg:px-8`).
2. Both text layers carry **identical typography utilities**:
   `font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.88] text-[clamp(3.25rem,11vw,9.75rem)] text-center select-none whitespace-nowrap`
3. Background layer (`z-10`) applies `text-[#F4F3EF]`.
4. Portrait wrapper anchors at `z-20 relative mx-auto` centered across the lower edge of the wordmark and bottom seam of the Vermilion plane (`-mb-12 sm:-mb-16 lg:-mb-20` on the portrait frame so the torso visually bridges `#E63216` into `#0A0A0B`).
5. Foreground stroke layer (`z-30`, `aria-hidden="true"`) uses `position: absolute; inset: 0;` aligned identically over the `z-10` container with `.text-stroke-mask pointer-events-none`.

---

## 4. Accessibility & Semantic Ordering

- Single semantic `<h1>` on Layer 1 (`z-10`); foreground duplicate (`z-30`) carries `aria-hidden="true"`.
- Zero sub-`11px` font utilities anywhere in component.
