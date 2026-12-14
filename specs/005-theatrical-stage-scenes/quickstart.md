# Quickstart Validation Guide: Theatrical Stage Scenes

**Feature**: `005-theatrical-stage-scenes`  
**Date**: 2026-11-13  
**Status**: Active  
**Governance**: Constitution v1.1.0 Article X (Lean Verification Over Testing Ceremonies)

---

## 1. Prerequisites

- Node.js 18+ and npm installed.
- Repository root: `f:\project\portsite1`.
- Clean working directory with no untracked syntax errors.

---

## 2. Static Compilation & Type Check

Execute static compilation to verify type soundness, route resolution, and component tree integrity across all 13 canonical routes:

```powershell
npm run build
```

**Expected Outcome**:
- `✓ Compiled successfully`
- Static route generator completes with `13/13` or more routes statically rendered as `○ (Static)`.
- Zero TypeScript errors (`tsc` passes).
- Zero ESLint or Next.js build errors.

---

## 3. Empirical Browser Viewport Inspection

Launch the local development server:

```powershell
npm run dev
```

Navigate to `http://localhost:3000` in Google Chrome or edge browser.

### Verification Flow 1: Top-to-Bottom Theatrical Walkthrough
1. **Scene I (The Prologue)**: Verify monumental arrival typography, Hamza Ahmad's name, engineering discipline tags, and primary "Explore Works" and secondary "Contact" CTAs.
2. **Threshold 1**: Inspect the asymmetric sculptural arc transitioning into warm tones.
3. **Scene II (The Manifesto)**: Verify the classical triptych (Thought, Structure, Execution) rendered as a continuous, unified editorial composition.
4. **Threshold 2**: Inspect the layered architectural plane divider.
5. **Scene III (The Gallery of Works)**: Verify project exhibits render with brief, challenge, tech stack, and verified repository/live links.
6. **Threshold 3**: Inspect the fluid wave contour divider.
7. **Scene IV (The Workshop of Capabilities)**: Verify the 4 capability disciplines (Application Engineering, Backend & Data, Intelligent Systems, Product Craft) with contextual descriptions.
8. **Threshold 4**: Inspect the architectural seam datum divider.
9. **Scene V (The Journey)**: Verify the chronological personal narrative (Pre-med scientific foundation to Computer Science transition).
10. **Threshold 5**: Inspect the layered plane divider.
11. **Scene VI (The Credential Chamber)**: Verify the 11 verified institutional credentials with issuer strip and verification links.
12. **Threshold 6**: Inspect the ambient illumination basin.
13. **Scene VII (The Epilogue)**: Verify the closing statement, contact channels (Email, LinkedIn, GitHub, Resume), and direct consultation dispatch.

### Verification Flow 2: Living Chapter Index Synchronization
- Open devtools in desktop viewport ($\ge 1024$px): Confirm right-hand `ChapterRail` displays numbers `01` through `07` with Roman numerals `I` through `VII` highlighting synchronously as each scene enters the reading zone.
- Switch to mobile viewport (375px width): Confirm bottom `MobileChapterDock` shows `0X / 07` with active title and tap opens the slide-up drawer with all 7 scenes smoothly navigable.

### Verification Flow 3: Reduced Motion
- In Chrome DevTools, open Rendering tab and toggle `Emulate CSS media feature prefers-reduced-motion: reduce`.
- Scroll between scenes: Confirm smooth layout, instant transitions, and complete readability with no jarring motion or clipped text.

