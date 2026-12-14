# Quickstart Validation Guide: Project Case Study Exhibition Hub

**Feature**: `006-project-case-studies`  
**Date**: 2026-11-13  
**Status**: Active  
**Governance**: Constitution v1.1.0 Article X (Lean Verification Over Testing Ceremonies)

---

## 1. Static Compilation & Static Generation Verification

Execute Next.js static build to ensure all static pages and dynamic routes (`/projects/[slug]`) compile cleanly via `generateStaticParams`:

```powershell
npm run build
```

**Expected Outcome**:
- `✓ Compiled successfully`
- Type checking passes with 0 TypeScript errors.
- Dynamic project routes statically pre-rendered:
  - `● /projects/[slug]`
    - `/projects/aperture`
    - `/projects/stockease`
    - `/projects/climate-tracker`
    - `/projects/japan-business-directory`
    - `/projects/flavourz`
    - `/projects/joycart`
    - `/projects/global-mart`
    - `/projects/frenzyflix`
    - `/projects/farm-uaf`
    - `/projects/essentify`
- Route summary shows all project routes with `● (SSG)` or `○ (Static)`.

---

## 2. Empirical Browser Viewport Walkthrough

Start the local development server:

```powershell
npm run dev
```

Open `http://localhost:3000` in Google Chrome or edge browser.

### Verification Flow 1: Case Study Route Traversal (`/projects/aperture`)
1. Navigate directly to `http://localhost:3000/projects/aperture`.
2. **Exhibit Header**: Verify the monumental project title, role, timeframe, tech stack tags, and demonstrable metrics.
3. **01 The Brief & 02 The Objective**: Verify clear problem statement and quantified goals.
4. **03 The Architecture**: Verify the interactive system architecture diagram detailing subsystem boundaries and data flow.
5. **04 The Craft & 05 The Challenge**: Verify technical implementation notes and trade-off resolutions.
6. **06 The Result & 07 The Evidence**: Verify demonstrable outcomes, verified GitHub source button, and live preview.
7. **Adjacent Project Rail**: Click the "Next Project" button at the bottom and confirm instantaneous navigation to the next case study.

### Verification Flow 2: 404 Graceful Error Handling
1. Navigate to `http://localhost:3000/projects/non-existent-project`.
2. Verify that an architecturally styled 404 page renders with a clear message and a button returning to `/projects`.

### Verification Flow 3: Work Gallery Archetype Diversity (`/projects`)
1. Navigate to `http://localhost:3000/projects`.
2. Inspect the gallery layout:
   - Flagship projects render in **Monument** presentation.
   - Deep systems render in **Editorial Split** and **Technical Exhibit** presentations.
   - Foundational/academic builds render in **Compact Archive** presentation.
3. Test category filters (`All`, `Full-Stack`, `Frontend`, `Academic`, `AI & Agents`): Confirm instant filtering without layout flickering.

### Verification Flow 4: Responsive & Contrast Audit
- Test mobile viewport (375px width): Confirm system architecture diagrams and tables stack comfortably without horizontal overflow.
- Toggle between light and dark modes: Confirm all text elements maintain $\ge 4.5:1$ contrast against the natural mineral stone surfaces.

