# Architecture Specification — Phase 021: Choreographed GSAP Accordion Showcase Protocol

**Document ID**: `DOABLES/021/ARCHITECTURE.md`  
**Phase**: 021  
**Reference PRD**: [DOABLES/021/PRD.md](file:///e:/Projects/portsite1/DOABLES/021/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Multi-Layer Kinetic Architecture

```mermaid
flowchart TD
    Container["Accordion Ledger (onMouseLeave -> closeActive)"] --> Row["Row 01–04 (Persistent DOM · Spotlight Opacity Layer)"]
    Row --> LeftBar["Layer 1: 2px Vermilion Left Datum Bar (scaleY: 0 -> 1)"]
    Row --> Header["Layer 2: Row Header (01–04 Numeral x:+6px · Title · Stack · SPEC +/-)"]
    Row --> Panel["Layer 3: GSAP Height Curtain (height: 0 -> auto · overflow-hidden)"]
    Panel --> TopSeam["Layer 4: 1px Vermilion Top Scan-Rule (scaleX: 0 -> 1)"]
    Panel --> Fume["Layer 5: Grounded Bottom-Right Fume (opacity 0->1 · scale 0.94->1 · at 100% 100%)"]
    Panel --> Cols["Layer 6: 3-Column Spec Grid (Staggered y:14->0 · opacity:0->1)"]
```

---

## 2. 4-Act GSAP Timeline Choreography (`0.00s → 0.85s`)

```
Time (s)  0.00    0.10    0.20    0.30    0.40    0.50    0.60    0.70    0.80    0.85
          |-------|-------|-------|-------|-------|-------|-------|-------|-------|
Act I     [=== Left 2px Datum Bar (scaleY 0→1) ===]
          [=== Numeral Shift (x: +6px, #E63216) ==]
          [========= Sibling Dim (opacity 0.52) =========]

Act II        [========== Top 1px Vermilion Seam (scaleX 0→1) ==========]
              [================== Carbon Curtain (height 0→auto, power3.inOut) ==================]

Act III                       [======= Col 01 (y:14→0) =======]
                                     [======= Col 02 (y:14→0) =======]
                                            [======= Col 03 (y:14→0) =======]

Act IV                                [=============== Bottom-Right Fume Bloom (0→1) ===============]
```

On exit or row switch: `tl.timeScale(1.15).reverse()` plays Acts IV → III → II → I smoothly in reverse!

---

## 3. State Machine & Zero-Thrash Hover Protocol

```mermaid
stateDiagram-v2
    [*] --> Idle: All rows opacity 1, all timelines at progress(0)
    Idle --> IntentWait: onMouseEnter(row i) [80ms timer]
    IntentWait --> Idle: onMouseLeave before 80ms
    IntentWait --> ActiveRow: 80ms elapsed -> tl[i].timeScale(1).play()
    ActiveRow --> Switching: onMouseEnter(row j) [80ms timer]
    Switching --> ActiveRow: tl[i].timeScale(1.15).reverse() + tl[j].timeScale(1).play()
    ActiveRow --> CloseGrace: onMouseLeave(container) [120ms timer]
    CloseGrace --> ActiveRow: Re-enter before 120ms (cancel close)
    CloseGrace --> Idle: 120ms elapsed -> tl[i].timeScale(1.15).reverse()
```

### Why Persistent GSAP Timelines Eliminate Jitter
1. **No DOM Unmount**: Each row's Carbon Obsidian panel stays mounted in the DOM at `height: 0` when closed, so GSAP measures exact natural pixel height (`height: "auto"`) with zero React remount flicker.
2. **Mid-Flight Reversal**: If the pointer leaves at `progress = 0.4`, `tl.reverse()` glides smoothly back from `0.4 → 0.0` instead of jumping to `1.0` first.
3. **Spotlight Isolation**: Inactive rows animate via `gsap.to(rowEl, { opacity: 0.52, duration: 0.45, ease: "power2.out", overwrite: "auto" })`, restoring to `1` on idle.
4. **Memory Hygiene**: All GSAP tweens and timelines are registered inside `gsap.context(() => { ... }, containerRef)` and reverted cleanly on unmount (`ctx.revert()`).
5. **Reduced Motion**: Checks `window.matchMedia("(prefers-reduced-motion: reduce)")` — when true, calls `tl.progress(1)` / `tl.progress(0)` instantaneously.

---

## 4. Ref Registry Architecture (`Capabilities.tsx`)

Each row (`01–04`) registers lightweight DOM refs into typed maps:
- `rowRefs.current[idx]` — Outer row container (for spotlight opacity)
- `leftBarRefs.current[idx]` — `2px` Vermilion left datum bar (`scaleY`)
- `indexRefs.current[idx]` — Monumental `01–04` numeral (`x: +6`)
- `panelRefs.current[idx]` — Collapsible curtain wrapper (`height: 0 → "auto"`)
- `seamRefs.current[idx]` — `1px` Vermilion top scan-rule (`scaleX`)
- `fumeRefs.current[idx]` — Bottom-right grounded corner fume (`opacity`, `scale`)
- `colRefs.current[idx]` — Array of the 3 inner spec columns (`y`, `opacity`, `stagger: 0.09`)
- `timelinesRef.current[idx]` — Persistent paused `gsap.core.Timeline`

---

## 5. File Change Matrix

| File | Action | Scope |
| :--- | :--- | :--- |
| [package.json](file:///e:/Projects/portsite1/package.json) | **MODIFY** | Install `gsap` dependency (`npm install gsap`). |
| [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx) | **MODIFY** | Replace Framer Motion accordion with the dedicated GSAP 4-Act Choreographed Accordion Showcase and persistent timeline state machine. |
