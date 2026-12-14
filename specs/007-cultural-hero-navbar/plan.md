# Implementation Plan: Apple Park & Cultural Synthesis Hero and Navbar

**Branch**: `007-cultural-hero-navbar` | **Date**: 2026-11-15 | **Spec**: [spec.md](file:///f:/project/portsite1/specs/007-cultural-hero-navbar/spec.md)

**Input**: Feature specification from `specs/007-cultural-hero-navbar/spec.md`

---

## Summary

Reimagine the atelier's primary entrance and navigation into an uncompromising single-mode (unimode) architectural experience. The visual system fuses Apple Park's monolithic Cupertino minimalism (floating pill capsules, frosted quartz optics, precision hairline borders, generous spatial hierarchy) with the sacred geometry of Kashmiri craft (Chinar / jali curves) and Sindhi heritage (Ajrak / Kashikari tile math), grounded in natural science principles (Fibonacci growth, daylight dispersion). Dark mode is completely omitted in favor of a curated luminous daylight palette (Alabaster, Frosted Quartz, with subtle Sindhi Indigo and Kashmiri Terracotta micro-pigments).

---

## Technical Context

**Language/Version**: TypeScript 5.x (Strict Mode), Node.js LTS  
**Primary Dependencies**: Next.js 16.2.10 (App Router), React 19.2.4, Tailwind CSS v4, Framer Motion 12.42.2, Lenis, Lucide React  
**Storage**: N/A (Client presentation layer with static typed content)  
**Testing & Verification**: Direct browser inspection & Next.js production build (`npm run build`) in accordance with Constitution Articles X & XIII (no unit test ceremonies)  
**Target Platform**: Modern desktop, tablet, and mobile web browsers (Safari, Chrome, Firefox, Edge, iOS Safari, Android Chrome)  
**Project Type**: Full-stack Next.js Web Application / Architectural Portfolio Atelier  
**Performance Goals**: 60 fps smooth interaction, LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms, Lighthouse 90+  
**Constraints**: Strictly unimode (daylight only; dark mode toggles removed and system dark mode overridden via forced light theme); zero external bulky 3D assets; lightweight pure SVG geometry (<10KB)  
**Scale/Scope**: Scope bounded strictly to floating `Navigation.tsx`, `Hero.tsx`, cultural SVG components, and unimode layout tokens  

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / Article | Requirement | Status | Evidence / Architectural Plan |
|:---|:---|:---:|:---|
| **Principle 1.1** | Narrative-Driven Experience | **PASS** | Hero acts as the foundational exhibition prologue establishing the owner's architectural philosophy. |
| **Principle 1.2** | Architectural Visual Language | **PASS** | Combines Cupertino monolithic minimalism with Kashmiri & Sindhi sacred geometry. |
| **Principle 1.4** | No Generic Portfolio Patterns | **PASS** | Avoids generic SaaS templates; custom frosted quartz capsule navbar and laser-fine mathematical SVG backdrop. |
| **Principle 2.1** | Synchronized Navigation | **PASS** | Navigation capsule maintains synchronized active routes and chapter links. |
| **Principle 6.1** | Lightweight by Design | **PASS** | Lightweight SVG vectors and CSS backdrop-filters instead of heavy WebGL/Three.js bundles. |
| **Principle 7.1 & 7.2** | Responsiveness & WCAG AA Accessibility | **PASS** | Mobile-first capsule pill drawer; all text tokens satisfy WCAG AA 4.5:1 contrast against Alabaster. |
| **Principle 8.4** | Reduced Motion Governance | **PASS** | Reduced-motion hook bypasses springs and parallax; static layout renders instantaneously. |
| **Principle 9.8** | Strict Single-Feature Sequential Progression | **PASS** | Strictly focused on Hero section & Navbar; downstream chapters remain intact for future milestones. |
| **Principle 10.2 & 10.3** | Lean Verification Over Testing Ceremonies | **PASS** | Zero unit test files or test runner rituals; verified via TypeScript compiler, `npm run build`, and browser viewports. |

**Gate Result**: **PASSED** (Zero constitutional violations).

---

## Project Structure

### Documentation (this feature)

```text
specs/007-cultural-hero-navbar/
├── spec.md              # Feature specification with completed clarifications
├── plan.md              # This implementation plan
├── research.md          # Architecture decisions & cultural synthesis research
├── data-model.md        # Entities, state machine, and unimode design tokens
├── quickstart.md        # Verification guide and test scenarios
├── contracts/
│   └── ui-contracts.md  # Component interface contracts (Navigation, Hero, Geometry)
├── checklists/
│   └── requirements.md  # Specification quality checklist
└── tasks.md             # Implementation tasks (/speckit-tasks command output)
```

### Source Code (repository root)

```text
app/
├── globals.css                       # Unimode daylight CSS variables & tokens
├── layout.tsx                        # Layout wrapper with forced light theme
├── providers.tsx                     # Theme provider locked to light mode
└── page.tsx                          # Atelier home landing page

components/
├── Navigation.tsx                    # Apple Park floating monolithic capsule navbar
├── sections/
│   └── Hero.tsx                      # Luminous architectural hero section
└── ui/
    ├── CulturalGeometryCanvas.tsx    # Kashmiri & Sindhi mathematical SVG canvas
    └── PrismaticRefraction.tsx       # Subtle daylight optical gradient element
```

**Structure Decision**: Clean component-level isolation within `components/Navigation.tsx` and `components/sections/Hero.tsx`, backed by shared lightweight vector primitives in `components/ui/`.

---

## Complexity Tracking

> **No violations recorded**. Design conforms strictly to all constitutional articles.
