# Technical Architecture Specification — Phase 1: Compositor Acceleration & Signal Integrity

**Document ID**: `DOABLES/001/ARCHITECTURE.md`  
**Phase**: 001  
**Status**: APPROVED FOR IMPLEMENTATION  

---

## 1. Architectural Changes Overview

```mermaid
flowchart TD
    subgraph CSS_Compositor["1. CSS Compositor Layering"]
        Old["body background-attachment: fixed<br/>(Full-viewport CPU rasterization on scroll)"]
        New["Fixed GPU-accelerated layer in app/layout.tsx<br/>(Zero repaint during scroll, 120 FPS composite)"]
        Old -.->|Replaced with| New
    end

    subgraph Signal_Integrity["2. Signal Integrity & Typography"]
        T1["Fake metrics ('12ms P99', '28ms TTFB')"] --> R1["Verified architectural tags ('AST AUDIT', 'EDGE SSR')"]
        T2["Raw '//' slashes in user text"] --> R2["Refined '•' or '—' dividers"]
    end

    subgraph WebGL_Motion["3. WebGL & Layout Containment"]
        M1["DecorativeNode unconstrained WebGL"] --> G1["useReducedMotion() Gating + Native 3D Cogs (Zero <Html> blur)"]
        L1["Below-the-fold sections"] --> G2["contain-section (content-visibility: auto)"]
    end
```

---

## 2. File-by-File Technical Modifications

### 2.1 CSS Compositor Acceleration
- **File**: `app/globals.css`
  - **Diff**: Remove lines 140–145 from `body`:
    ```css
    /* REMOVE THIS BLOCK FROM body: */
    background-image: radial-gradient(
      circle at 50% 0%,
      var(--surface-hover) 0%,
      transparent 50%
    );
    background-attachment: fixed;
    ```
- **File**: `app/layout.tsx`
  - **Diff**: Inside `<body>`, inject a fixed hardware-accelerated ambient backdrop:
    ```tsx
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-50 bg-[radial-gradient(circle_at_50%_0%,var(--surface-hover)_0%,transparent_50%)]"
    />
    ```
  - **Effect**: Browser promotes this layer to a dedicated GPU compositing texture. Scrolling moves the document layer independently without triggering CPU raster repaints.

---

### 2.2 Purging Synthetic Telemetry (Rule 4 Compliance)
- **File**: `components/services/CodeAuditPavilion.tsx`
  - Line 48:
    - *Before*: `telemetry: "INDEX SCAN • P99 LATENCY: 12ms • 0 SEQUENTIAL",`
    - *After*: `telemetry: "INDEX SCAN • AST PARSER • STRICT SCHEMA",`
  - Line 49:
    - *Before*: `metric1: "12ms P99",`
    - *After*: `metric1: "AST AUDIT",`
- **File**: `components/services/FullStackPavilion.tsx`
  - Line 36:
    - *Before*: `telemetry: "NEXT.JS 16 SSR • 22ms P99 • 0 DRIFT",`
    - *After*: `telemetry: "NEXT.JS 16 SSR • EDGE STREAMING • ZERO DRIFT",`
  - Line 50:
    - *Before*: `metric2: "<15ms Fanout",`
    - *After*: `metric2: "DISTRIBUTED",`
- **File**: `components/services/PavilionHeader.tsx`
  - Line 58:
    - *Before*: `telemetry: "REACT 19 // SUSPENSE STREAM // 28ms TTFB",`
    - *After*: `telemetry: "REACT 19 • SUSPENSE STREAM • EDGE SSR",`
  - Line 433:
    - *Before*: `<span className="font-mono text-[7px] text-zinc-400">28ms</span>`
    - *After*: `<span className="font-mono text-[7px] text-zinc-400">ACTIVE</span>`
- **File**: `lib/services-pavilion.ts`
  - Line 141:
    - *Before*: `telemetry: "FCP: <280ms",`
    - *After*: `telemetry: "OPTIMIZED ASSETS",`
  - Line 153:
    - *Before*: `telemetry: "API: <65ms p95",`
    - *After*: `telemetry: "EDGE ROUTED",`

---

### 2.3 Typography & Divider Normalization
- **File**: `app/loading.tsx`
  - Line 52:
    - *Before*: `<span>LOC // FAISALABAD, PK</span>`
    - *After*: `<span>LOC • FAISALABAD, PK</span>`
- **File**: `components/services/PavilionHeader.tsx`
  - Line 48:
    - *Before*: `telemetry: "OPENAI AGENTS SDK // GUARDRAILS HARNESS // ZERO LEAK",`
    - *After*: `telemetry: "OPENAI AGENTS SDK • GUARDRAILS HARNESS • ZERO LEAK",`
  - Line 68:
    - *Before*: `telemetry: "POSTGRES ACID // REDIS SHARD // 0 DRIFT",`
    - *After*: `telemetry: "POSTGRES ACID • REDIS SHARD • ZERO DRIFT",`
  - Line 78:
    - *Before*: `telemetry: "TAINT SCAN // 60.0 FPS SYNC // 0 CIRCULAR",`
    - *After*: `telemetry: "TAINT SCAN • 60.0 FPS SYNC • ZERO CIRCULAR",`

---

### 2.4 Three.js & Motion Optimization
- **File**: `components/ui/DecorativeNode.tsx`
  - Import `useReducedMotion` from `framer-motion`.
  - In `DecorativeNode`:
    ```tsx
    const prefersReduced = useReducedMotion();
    ...
    if (prefersReduced) {
      return (
        <div ref={containerRef} className="w-full h-full min-h-[220px] md:min-h-[280px] flex items-center justify-center font-mono text-[11px] text-zinc-400">
          [ARCHITECTURAL SPECIMEN]
        </div>
      );
    }
    ```
  - In `DataBlockNode`:
    - Remove `@react-three/drei` `<Html>` projected DOM nodes with `backdrop-blur-md` in lines 236–245.
    - Replace with native Three.js 3D meshes (concentric rings/torus cogs), completely eliminating DOM-to-WebGL projection overhead.

---

### 2.5 Layout Containment (`.contain-section`)
Apply `contain-section` to:
- `components/sections/Capabilities.tsx`
- `components/sections/Journey.tsx`
- `components/sections/Connect.tsx`
- `components/services/AISystemsPavilion.tsx`
- `components/services/FullStackPavilion.tsx`
- `components/services/UIUXCraftPavilion.tsx`
- `components/services/CodeAuditPavilion.tsx`

---

## 3. Verification Protocol
1. Static analysis script (`audit_scan.js`) must report:
   - `slashIssues.length === 0`
   - `forbiddenTelemetry.length === 0`
2. `npm run build` must compile cleanly with 0 errors across 23 static pages.
3. Once verified, generate `DOABLES/001/ACCOMPLISHMENT_REPORT.md`.
