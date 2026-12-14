# Phased Architectural Remediation Plan

This actionable blueprint outlines the step-by-step execution path to resolve all bottlenecks identified in [COMPREHENSIVE_SYSTEMS_AUDIT.md](file:///f:/project/portsite1/AUDIT/COMPREHENSIVE_SYSTEMS_AUDIT.md).

---

## Phase 1: Immediate Compositor & Signal Integrity (Zero Risk)

**Objective**: Fix the primary cause of scrolling "drag", eliminate rule-breaking synthetic telemetry, and enforce typography standards across all routes without touching layout geometry.

### 1.1 Remove `background-attachment: fixed` on Body
- **Target File**: `app/globals.css`
- **Issue**: `background-attachment: fixed` causes full-screen CPU re-rasterization on every scroll event in Chromium and Mobile Safari.
- **Action**:
  - In `app/globals.css`, remove lines 140–145 from `body`.
  - In `app/layout.tsx`, insert a fixed, hardware-accelerated ambient backdrop:
    ```tsx
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-50 bg-[radial-gradient(circle_at_50%_0%,var(--surface-hover)_0%,transparent_50%)]"
    />
    ```

### 1.2 Purge Synthetic Telemetry & Enforce Honest Engineering Signals
- **Target Files**:
  - `components/services/CodeAuditPavilion.tsx`:
    - Line 48: Replace `"INDEX SCAN • P99 LATENCY: 12ms • 0 SEQUENTIAL"` with `"INDEX SCAN • AST PARSER • STRICT SCHEMA"`
    - Line 49: Replace `"12ms P99"` with `"AST AUDIT"`
  - `components/services/FullStackPavilion.tsx`:
    - Line 36: Replace `"NEXT.JS 16 SSR • 22ms P99 • 0 DRIFT"` with `"NEXT.JS 16 SSR • EDGE STREAMING • ZERO DRIFT"`
    - Line 50: Replace `"<15ms Fanout"` with `"DISTRIBUTED"`
  - `components/services/PavilionHeader.tsx`:
    - Line 58: Replace `"REACT 19 // SUSPENSE STREAM // 28ms TTFB"` with `"REACT 19 • SUSPENSE STREAM • EDGE SSR"`
    - Line 433: Replace `<span>28ms</span>` with `<span>ACTIVE</span>`
  - `lib/services-pavilion.ts`:
    - Line 141: Replace `"FCP: <280ms"` with `"OPTIMIZED ASSETS"`
    - Line 153: Replace `"API: <65ms p95"` with `"EDGE ROUTED"`
  - `lib/services.ts` (if retained in Phase 1):
    - Line 61: Replace `{ label: "Latency", val: "<100ms API" }` with `{ label: "Throughput", val: "Optimized API" }`

### 1.3 Remove Forbidden Raw `//` Slashes in User-Facing Text
- **Target Files**:
  - `app/loading.tsx`:
    - Line 52: Replace `LOC // FAISALABAD, PK` with `LOC • FAISALABAD, PK`
  - `components/services/PavilionHeader.tsx`:
    - Line 48: Replace `OPENAI AGENTS SDK // GUARDRAILS HARNESS // ZERO LEAK` with `OPENAI AGENTS SDK • GUARDRAILS HARNESS • ZERO LEAK`
    - Line 68: Replace `POSTGRES ACID // REDIS SHARD // 0 DRIFT` with `POSTGRES ACID • REDIS SHARD • ZERO DRIFT`
    - Line 78: Replace `TAINT SCAN // 60.0 FPS SYNC // 0 CIRCULAR` with `TAINT SCAN • 60.0 FPS SYNC • ZERO CIRCULAR`

### 1.4 Optimize `DecorativeNode.tsx` & Respect Reduced Motion
- **Target File**: `components/ui/DecorativeNode.tsx`
- **Actions**:
  - Import `useReducedMotion` from `framer-motion`.
  - Gate Canvas rendering: if `prefersReduced`, render a clean lightweight placeholder or SVG fallback instead of spinning WebGL.
  - Remove `@react-three/drei` `<Html>` projected DOM nodes with `backdrop-blur-md` in lines 236–245; replace with native Three.js geometry rings/mesh gear models.

### 1.5 Apply Layout Containment (`.contain-section`)
- **Target Files**:
  - `components/sections/Capabilities.tsx` (Scene IV)
  - `components/sections/Journey.tsx` (Scene V)
  - `components/sections/Connect.tsx` (Scene VII)
  - `components/services/AISystemsPavilion.tsx`
  - `components/services/FullStackPavilion.tsx`
  - `components/services/UIUXCraftPavilion.tsx`
  - `components/services/CodeAuditPavilion.tsx`
- **Action**: Add `contain-section` class to the outer section container. This tells the browser engine to skip style and layout calculations for off-screen sections until the user scrolls within range.

---

## Phase 2: SVG Deduplication & Main-Thread Relief

**Objective**: Cut `index.html` payload by ~50% (380 KB → ~180 KB), relieving parser block and reducing DOM memory.

### 2.1 Refactor `Hero.tsx` to use `StudioWallPattern`
- **Target File**: `components/sections/Hero.tsx`
- **Issue**: Lines 34–315 contain 281 lines of manual inlined SVG symbol definitions that are already modularized in `components/ui/StudioWallPattern.tsx`.
- **Action**:
  - Import `<StudioWallPattern id="heroWall" theme="zinc" />` from `@/components/ui/StudioWallPattern`.
  - Delete lines 34–315 and replace with `<StudioWallPattern id="heroWall" theme="zinc" />`.

### 2.2 Refactor `Connect.tsx` to use `StudioWallPattern`
- **Target File**: `components/sections/Connect.tsx`
- **Issue**: Lines 41–260 contain 220 lines of duplicate SVG symbol definitions.
- **Action**:
  - Import `<StudioWallPattern id="connectWall" theme="zinc" />`.
  - Replace `HeroMatchedWallPattern` with `<StudioWallPattern id="connectWall" theme="zinc" />`.

### 2.3 Centralize `WhatsappIcon`
- **Target Files**: `components/SocialIcons.tsx`, `components/sections/Connect.tsx`, `components/services/ScopeEstimator.tsx`
- **Action**:
  - Move `WhatsappIcon` SVG into `components/SocialIcons.tsx` alongside `GithubIcon`, `LinkedinIcon`, and `MailIcon`.
  - Import it from `@/components/SocialIcons` in `Connect.tsx` and `ScopeEstimator.tsx`.

---

## 3. Phase 3: Dead Code Decontamination & Unified Primitives

**Objective**: Eliminate 22 unused files, unify the design system primitives, and optimize WebGL context lifecycles.

### 3.1 Safely Remove 22 Dead / Orphaned Files
Verify via TypeScript build and remove:
1. `components/navigation/ChapterRail.tsx`
2. `components/navigation/MobileChapterDock.tsx`
3. `components/navigation/ChapterObserver.tsx`
4. `components/SectionDivider.tsx`
5. `components/transitions/AmbientBasin.tsx`
6. `components/transitions/ArchitecturalDivider.tsx`
7. `components/BubbleCard.tsx`
8. `components/Weave.tsx`
9. `components/ui/CulturalGeometryCanvas.tsx`
10. `components/ui/PrismaticRefraction.tsx`
11. `components/ui/QuantumWaveBG.tsx`
12. `components/ui/WelcomeDesk.tsx`
13. `components/projects/ProjectExhibitCard.tsx`
14. `components/services/DomainPavilionCard.tsx`
15. `components/sections/Process.tsx`
16. `components/sections/Services.tsx`
17. `components/sections/Skills.tsx`
18. `components/sections/TechStack.tsx`
19. `lib/services.ts`
20. `components/editorial.tsx`
21. Any obsolete contracts in `specs/` relating strictly to discarded chapter rails.

### 3.2 Re-architect Unified Design Primitives
1. **Redesign `components/Card.tsx` as `ChassisCard`**:
   - Provide built-in props:
     - `variant`: `"metallic" | "obsidian" | "porcelain"`
     - `screws`: `boolean` (renders 4 corner hex screws automatically)
     - `glow`: optional accent color glow
   - Encapsulate the 20 lines of inline styles so developers never duplicate gradient and shadow strings again.
2. **Redesign `components/Button.tsx` as `TactileButton`**:
   - Provide built-in props:
     - `variant`: `"keycap" | "metallic" | "dispatch" | "ghost"`
     - `pip`: optional animated status pip (e.g., emerald pulse)

### 3.3 Dynamic Context Pooling for 3D Scenes
- **Target File**: `components/sections/Manifesto.tsx`
- **Action**: Dynamic-import the 3 3D manifesto artifacts (`ThoughtSchema3D`, `StructureTopology3D`, `ExecutionTelemetry3D`) with `next/dynamic(..., { ssr: false })` to defer WebGL canvas initialization until Scene II enters viewport range.
- **Unmount Strategy**: For the 5 artifacts in `Journey.tsx`, unmount the canvas when `!isInView` (beyond 300px offscreen) rather than keeping 5 active WebGL contexts allocated in GPU VRAM simultaneously.

---

## 4. Verification Checkpoints

After each phase:
1. **Type & Build Verification**:
   ```powershell
   npm run build
   ```
   Must exit with code 0 across all 23 static routes.
2. **HTML Size Check**:
   Confirm `index.html` drops from 380 KB to < 200 KB.
3. **Compositor Inspection**:
   Profile scroll in Chrome DevTools Performance panel: verify 0 forced reflows and 60/120fps compositor-driven scrolling.
4. **Clean Git Tree**:
   Zero dead files remaining in `components/`.
