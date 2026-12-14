# Quickstart & Verification Guide

**Feature**: Portfolio Route Optimization & Precision Design System  
**Spec Reference**: `specs/001-optimize-routes-and-design/spec.md`  
**Status**: Ready for Verification  

---

## 1. Prerequisites
- Node.js 20+
- npm 10+
- Workspace: `f:\project\portsite1`

---

## 2. Development & Interactive Verification

### Step 1: Start the Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

### Step 2: Validate Primary Destination Hubs
Navigate to each primary hub and confirm full layout rendering without thin/empty viewports:

| Route | Validation Steps | Expected Result |
| :--- | :--- | :--- |
| **`/`** | Scroll through the home canvas. | Hero $\rightarrow$ Services $\rightarrow$ Projects $\rightarrow$ Process $\rightarrow$ TechStack $\rightarrow$ Skills $\rightarrow$ Credentials $\rightarrow$ Connect. |
| **`/services`** | Click between the 4 domain tabs (AI Systems, Full-Stack, Frontend, Advisory). | Active package, deliverables, timeline, and metrics update with 0 hydration lag. |
| **`/projects`** | Click category filter pills (`All`, `Full-Stack`, `Frontend`, `Academic`). | Project count badge and cards update immediately; desktop sticky stack and mobile carousel reflect filtered list. |
| **`/about`** | Inspect the consolidated narrative. | Unified biographical flow (The Triad Manifesto, Pre-Med to CS transition, education, coursework, and 11 credentials). |
| **`/writing`** | Filter articles by track (`AI Systems`, `Full-Stack`, `UI/UX Craft`, `Perspectives`). | Matching article cards display read times and summaries. |
| **`/writing/illusion-of-agency`** | Open individual article. | Formatted editorial view with back button, metadata header, prose, and author CTA. |

---

### Step 3: Validate Motion & Accessibility Controls
1. **Reduced Motion Check**:
   - In browser DevTools, open Rendering $\rightarrow$ emulate `prefers-reduced-motion: reduce`.
   - Verify that background SVG waves (`Process`, `Projects`) and marquee loops immediately halt.
2. **Theme Switcher Check**:
   - Click the Sun/Moon toggle in the navigation dock.
   - Verify that all cards, text, borders, and chamfered shapes swap between light (`#F3F4F6`) and dark (`#0B0C0E`) with high contrast and zero hydration flashes.
3. **Smooth Scroll Anchor Check**:
   - Click "Contact" in the navigation bar.
   - On the homepage, Lenis smooth scrolls directly to `#contact` with balanced momentum.
   - On sub-pages, the route changes to `/` and smoothly centers on `#contact`.

---

### Step 4: Validate Production Build
Execute the production compiler to verify 100% static prerendering and zero TypeScript errors:

```bash
npm run build
```

Expected result:
```text
✓ Compiled successfully
✓ TypeScript finished with 0 errors
✓ 18/18 static and SSG pages generated successfully
```

