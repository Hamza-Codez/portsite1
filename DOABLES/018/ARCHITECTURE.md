# Architecture Specification — Phase 018: Scene IV Capabilities Accordion Specimen Plates

**Document ID**: `DOABLES/018/ARCHITECTURE.md`  
**Phase**: 018  
**Reference PRD**: [DOABLES/018/PRD.md](file:///e:/Projects/portsite1/DOABLES/018/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Structural Component Hierarchy

```mermaid
flowchart TD
    Section["section#capabilities (bg-[#F4F3EF] text-[#0A0A0B])"] --> Header["Section Header: 04 / CAPABILITIES · Space Grotesk H2 · 38ch Thesis"]
    Section --> Ledger["Accordion Ledger (border-t rgba(10,10,11,0.14))"]
    Ledger --> Row["Discipline Row 01–04 (border-b · border-l-2 active:#E63216)"]
    Row --> HeaderGrid["12-Col Row Header: Monumental Index (2) · Title (4) · Summary+Stack (4) · SPEC+/Link (2)"]
    Row --> Expanded["Conditional Expanded Specimen Plate (relative bg-[#0A0A0B] overflow-hidden)"]
    Expanded --> Fume["Bottom-Right Red Corner Fume (absolute inset-0 z-0 · at 100% 100%)"]
    Expanded --> SpecGrid["3-Col Hairline Grid (relative z-10 · divide-y md:divide-x)"]
    SpecGrid --> Col1["01 // ARCHITECTURE FOCUS"]
    SpecGrid --> Col2["02 // VERIFICATION STANDARD"]
    SpecGrid --> Col3["03 // PRIMARY PROOF SYSTEM + 0px Vermilion CTA"]
```

---

## 2. Desktop Visual Blueprint (`#capabilities`)

```
+=================================================================================+ bg-[#F4F3EF]
|  04 / CAPABILITIES                                                              |
|  CORE SYSTEMS & STACK.                 Four production engineering disciplines... |
+---------------------------------------------------------------------------------+ 1px hairline
|▌ 01   FRONTEND SYSTEMS                 Server-first React 19 and Next.js 16...  | border-l-2 #E63216
|▌      Application Engineering          React 19 · Next.js 16 · TypeScript       | [SPEC −]  JoyCart →
| +-----------------------------------------------------------------------------+ |
| | 01 // ARCHITECTURE FOCUS  | 02 // VERIFICATION STANDARD | 03 // PROOF       | | bg-[#0A0A0B]
| | Server Component          | Zero hydration mismatches,  |                   | | relative
| | boundaries, URL state     | strict TypeScript soundness,| [INSPECT JOYCART↗]| | overflow-hidden
| | retention, focus...       | responsive viewport lock.   |        ░░░░░░░░░░ | | ← Bottom-right
| +-----------------------------------------------------------------------------+ |   red fume (100% 100%)
+---------------------------------------------------------------------------------+ 1px hairline
|  02   DISTRIBUTED BACKENDS             Fault-tolerant relational APIs...        | border-l-2 transparent
|       Backend & Data Systems           Python · FastAPI · PostgreSQL · Redis    | [SPEC +]  StockEase →
+=================================================================================+
```

---

## 3. Layering & CSS Grounding Specification

To prevent the "elevated fume" artifact previously observed on fixed-height fume divs, the expanded specimen plate strictly enforces the **Full-Bleed Inset Grounding Pattern**:

| Layer | Class / Style Specification | Responsibility |
| :--- | :--- | :--- |
| **Plate Shell** | `relative bg-[#0A0A0B] text-[#F4F3EF] border-t border-[rgba(10,10,11,0.14)] overflow-hidden rounded-none` | Clips the radial gradient strictly to `0px` boundaries; zero padding on the shell so `inset-0` spans edge-to-edge. |
| **Fume Layer** | `pointer-events-none absolute inset-0 select-none z-0` + `background: radial-gradient(ellipse 340px 120px at 100% 100%, rgba(230, 50, 22, 0.52) 0%, rgba(230, 50, 22, 0.20) 35%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)` | Anchors the gradient focal origin directly to `100% 100%` (the exact bottom-right corner border), radiating horizontally along the bottom rule (`340px`) while staying grounded vertically (`120px`). |
| **CSS Artifact Layer** | Top-right `1px` corner registration crosshair (`w-3 h-3`, `rgba(244,243,239,0.22)`), inline `1px` drafting circle reticle (`w-4 h-4 rounded-full border border-[rgba(244,243,239,0.22)]` + `2px` `#E63216` center dot), and `1px` 3-segment architectural datum bar in Column 3. | Adds tactile engineering-plate depth using pure CSS hairlines with zero decorative Lucide icons, zero blur, and zero visual clutter. |
| **Content Layer** | `relative z-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(244,243,239,0.14)]` | Elevates all typography and the `0px` CTA cleanly above the fume layer; each column applies internal padding (`p-5 sm:p-6`). |

---

## 4. State & Accessibility Contract

- **State**: `const [expandedIndex, setExpandedIndex] = React.useState<string | null>(null);` (or `"01"` if user prefers row 01 pre-expanded on initial render — flagged for confirmation in the implementation plan).
- **Zero Layout Shift**: Both active and inactive row wrappers share `border-l-2 pl-3 sm:pl-4 transition-colors` so toggling `border-l-[#E63216]` vs `border-l-transparent` never shifts the monumental numerals horizontally.
- **ARIA Wiring**:
  - Toggle button: `aria-expanded={isExpanded}` and `aria-controls={`capability-spec-${item.index}`}`.
  - Expanded plate: `id={`capability-spec-${item.index}`}` and `role="region"` with `aria-label={`${item.title} specification`}`.

---

## 5. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx) | **MODIFY** | Upgrade row active left border, `SPEC −` active styling, and Carbon Black `#0A0A0B` expanded 3-column specimen plate with grounded bottom-right Vermilion corner fume. |
