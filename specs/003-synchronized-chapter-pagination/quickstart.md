# Verification & Quickstart Guide: Synchronized Living Chapter Pagination

**Feature**: `003-synchronized-chapter-pagination`  
**Date**: 2026-11-13  
**Status**: Ready for Implementation

---

## 1. Overview & Verification Strategy

In strict adherence to **Constitution Principle 10.2 & 10.3 (Lean Verification Over Testing Ceremonies)**, this feature avoids artificial mock test suites or automated unit test runners. Verification is achieved empirically through:
1. **TypeScript & Static Build Compilation**: Zero compilation or type errors via `npm run build`.
2. **Direct Browser Validation**: Hands-on inspection of the Living Chapter Rail across desktop and mobile viewports.
3. **Anchor & Hash Fidelity**: Direct validation of URL deep linking and smooth scrolling.

---

## 2. Prerequisites & Setup

```bash
# Verify environment and dependencies
node -v
npm -v

# Run local development server
npm run dev
```

Target Local URL: `http://localhost:3000`

---

## 3. Empirical Verification Scenarios

### Scenario A — Desktop Vertical Chapter Rail (Viewport ≥ 1024px)
1. Open `http://localhost:3000` in desktop browser (width $\ge 1024\text{px}$).
2. **Verify Initial Position**:
   - Fixed vertical chapter rail appears on the right edge.
   - `01 — The Entrance` is active with illuminated marker and bold styling.
3. **Verify Scroll Synchronization**:
   - Scroll down slowly through `#services`, `#projects`, `#process`, `#tech-stack`, `#contact`.
   - The active pip transitions deterministically from `01` down to `06` without flickering or double-triggering.
4. **Verify Interactive Chapter Jump**:
   - Click `03 — The Works` or `06 — The Transmission`.
   - The viewport smoothly scrolls to that section anchor.
   - The active indicator immediately locks onto the selected chapter.
   - The URL in the address bar updates to `/#projects` or `/#contact`.
5. **Verify Hover Tooltips**:
   - Hover over inactive chapter pips.
   - Monospace Roman numeral and descriptive subtitle reveal cleanly with high contrast (> 7:1 ratio).

---

### Scenario B — Mobile Compact Chapter Tracker & Drawer (Viewport < 768px)
1. In DevTools, toggle device mode to mobile (e.g. iPhone 14, 390×844px).
2. **Verify Desktop Rail Hidden**:
   - The right vertical rail is completely hidden.
3. **Verify Compact Dock Pill**:
   - A sleek floating status pill appears docked at the bottom center: `01 / 06 — The Entrance`.
4. **Verify Dynamic Mobile Update**:
   - Scroll down to the Projects section.
   - Status pill updates smoothly to `03 / 06 — The Works`.
5. **Verify Expandable Jump Drawer**:
   - Tap the status pill.
   - A clean bottom drawer opens displaying all 6 chapters with generous touch targets ($\ge 48\text{px}$).
   - Tap `06 — The Transmission`.
   - Drawer closes and viewport scrolls to `#contact`.

---

### Scenario C — Deep Linking & Reduced Motion
1. Enter `http://localhost:3000/#projects` directly in a new browser tab.
   - Page loads and immediately settles on `#projects`.
   - Chapter `03` is highlighted as the active chapter.
2. In browser / OS settings, enable `prefers-reduced-motion: reduce`.
   - Click any chapter on the rail.
   - Page jumps immediately to the anchor with zero animated motion.

---

## 4. Production Build Gate

```bash
# Must compile 100% cleanly with zero TypeScript errors or Turbopack warnings
npm run build
```

Expected Output:
```text
✓ Compiled successfully
✓ Generating static pages (13/13)
```

