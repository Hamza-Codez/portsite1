# Quickstart & Verification Guide: Apple Park & Cultural Synthesis Hero and Navbar

**Feature Branch**: `007-cultural-hero-navbar`  
**Date**: 2026-11-15  
**Spec Reference**: `specs/007-cultural-hero-navbar/spec.md`

---

## 1. Overview

This guide provides direct, empirical verification steps for the unimode hero section and Apple Park-inspired capsule navigation bar. In compliance with **Constitution Articles X & XIII**, verification is conducted via clean TypeScript compilation, Next.js production builds, and direct browser viewport inspection (no ritualistic unit test suites).

---

## 2. Prerequisites & Setup

Ensure dependencies are installed and the development server can be launched:

```bash
# 1. Verify Node and package health
node -v
npm -v

# 2. Run local development server
npm run dev
```

Visit the local server at `http://localhost:3000`.

---

## 3. Empirical Verification Scenarios

### Scenario A: Unimode Daylight & Dark Mode Elimination Verification
1. **Action**: Open `http://localhost:3000` in Google Chrome or Safari.
2. **Action**: Inspect the top navigation capsule and the hero viewport.
3. **Verification**:
   - Verify there is **no theme toggle switch** (sun/moon icon) present in the navigation or anywhere in the hero.
   - Verify the page displays in luminous, clean daylight tones: Alabaster base (`#FBFBF9`), frosted glass capsule, Obsidian Ink text.
4. **Action**: Toggle your operating system's system preferences to "Dark Mode".
5. **Verification**:
   - Verify the atelier **does NOT invert or enter dark mode**. The luminous unimode daylight palette remains stable and optically crisp.

### Scenario B: Apple Park Navigation Capsule Geometry & Responsiveness
1. **Action**: View the top navigation bar at desktop viewport (>= 1280px).
2. **Verification**:
   - Capsule floats smoothly with rounded-full pill geometry and frosted glass backdrop blur (`backdrop-blur-2xl`).
   - Active routes and hover states display subtle cultural geometric micro-indicators (Sindhi Kashikari rosette / Kashmiri jali motif).
3. **Action**: Scroll down past 50px.
4. **Verification**:
   - Capsule gently compresses, preserving optical blur and top sheen without layout jitter.
5. **Action**: Resize browser viewport to mobile width (375px–414px).
6. **Verification**:
   - Capsule transforms into a compact mobile pill with brand mark and trigger button.
   - Tapping the trigger opens the frosted modal sheet smoothly without page scroll leaking behind it.

### Scenario C: Cultural Synthesis & Natural Science Geometry in Hero
1. **Action**: Examine the hero canvas background on desktop and high-DPI displays.
2. **Verification**:
   - Laser-fine SVG lineaments representing Fibonacci curves, Kashmiri Chinar contours, and Sindhi geometric tile alignments are visible with delicate, non-intrusive opacity.
   - Zero pixelation or moiré distortion on Retina/High-DPI displays.
   - Headline typography ("I engineer digital experiences" or atelier title) and thesis text remain legible with high WCAG AA contrast against the backdrop.
3. **Action**: Move mouse across the hero area.
4. **Verification**:
   - Subtle daylight refraction follows smoothly with spring physics without frame drops or high CPU load.
5. **Action**: Test with "prefers-reduced-motion: reduce" enabled in browser devtools.
6. **Verification**:
   - Parallax and light-sweep effects are bypassed; static geometric layout renders cleanly and instantaneously.

---

## 4. Compilation & Build Integrity Gate

Execute the canonical production build check:

```bash
# Verify TypeScript soundness and Next.js static generation
npm run build
```

**Pass Condition**: `npm run build` exits with code `0` with zero TypeScript errors and zero bundle warnings.

