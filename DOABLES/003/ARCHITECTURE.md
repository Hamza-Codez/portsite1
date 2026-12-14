# Technical Architecture Document — Phase 003: Codebase Decontamination & Morphic Primitives

**Document ID**: `ARCH-PHASE-003`  
**Target Milestone**: Phase 003  
**Status**: APPROVED & IN-PROGRESS  
**Author**: Antigravity Architecture Core  

---

## 1. System Inventory & Removal Matrix

The following 20 files have been verified via AST dependency graphing to possess zero active callers in the production application:

```
components/
├── navigation/
│   ├── ChapterRail.tsx           [ORPHANED - Violates Rule 5]
│   ├── MobileChapterDock.tsx     [ORPHANED]
│   └── ChapterObserver.tsx       [ORPHANED]
├── transitions/
│   ├── AmbientBasin.tsx          [ORPHANED]
│   └── ArchitecturalDivider.tsx  [ORPHANED - Violates Rule 5]
├── SectionDivider.tsx            [ORPHANED - Violates Rule 5]
├── BubbleCard.tsx                [ORPHANED]
├── Weave.tsx                     [ORPHANED]
├── editorial.tsx                 [ORPHANED]
├── ui/
│   ├── CulturalGeometryCanvas.tsx [ORPHANED]
│   ├── PrismaticRefraction.tsx    [ORPHANED]
│   ├── QuantumWaveBG.tsx          [ORPHANED]
│   └── WelcomeDesk.tsx            [ORPHANED]
├── projects/
│   └── ProjectExhibitCard.tsx    [ORPHANED]
├── services/
│   └── DomainPavilionCard.tsx    [ORPHANED]
└── sections/
    ├── Process.tsx               [ORPHANED - Legacy section]
    ├── Services.tsx              [ORPHANED - Replaced by /app/services]
    ├── Skills.tsx                [ORPHANED - Legacy section]
    └── TechStack.tsx             [ORPHANED - Legacy section]
lib/
└── services.ts                   [ORPHANED - Superseded by lib/services-pavilion.ts]
```

### Safety Protocol
Before deleting any file:
1. Verify that no file in `app/`, `components/`, or `lib/` contains an `import` referencing the target.
2. Delete files safely from disk.
3. Clean up empty parent directories where applicable (e.g., `components/navigation` if no files remain).

---

## 2. Morphic Primitives Architecture

### 2.1 Unified `ChassisCard` (`components/Card.tsx`)
The portfolio uses tactile hardware chassis featuring:
- **Surface Variant**:
  - `"obsidian"`: Dark monolithic slab (`#0c0c0e`), 1px white border (`0.08` opacity), ambient inner highlight.
  - `"zinc"`: Industrial metallic dark zinc (`#18181b`), subtle gradient.
  - `"metallic"`: High-specular brushed metallic finish with border sheen.
  - `"glass"`: Semi-transparent backdrop blur (`backdrop-blur-md`).
- **Mechanical Accents**:
  - `withScrews`: Optional 4 corner hex-screw or cross-screw rivets.
  - `elevation`: Organic diffused shadow (`0 10px 24px -4px rgba(0, 0, 0, 0.22)` per Rule 2).
- **Sub-components**: `CardHeader`, `CardContent`, `CardFooter`.

```typescript
export interface ChassisCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "obsidian" | "zinc" | "metallic" | "glass";
  withScrews?: boolean;
  interactive?: boolean;
}
```

### 2.2 Unified `TactileButton` (`components/Button.tsx`)
The portfolio uses tactile mechanical keycaps:
- **Variants**:
  - `"keycap"`: Tactile mechanical keycap with beveled borders and simulated physical press depression.
  - `"primary"`: High-contrast white/obsidian action button.
  - `"outline"`: Industrial wireframe button with subtle glow on hover.
  - `"ghost"`: Minimalist unobtrusive action trigger.
- **Micro-haptics**:
  - `motion.button` with `whileTap={{ scale: 0.98 }}` and `whileHover={{ y: -1 }}`.
  - Optional `ledPip`: Status indicator pip (`"emerald"` | `"cyan"` | `"amber"` | `"none"`).

---

## 3. WebGL Context Safeguard Verification

All 5 dynamic specimens in `Journey.tsx` (`EuclideanCoordinate3D`, `EmpiricalHelix3D`, `SiliconComputeDie3D`, `DistributedMeshGlobe3D`, `AgenticHyperCore3D`) and 3 specimens in `Manifesto.tsx` (`ThoughtSchema3D`, `StructureTopology3D`, `ExecutionTelemetry3D`) are wrapped with:
- `next/dynamic` with `ssr: false` and dedicated chamber skeleton loaders.
- `useInView` with `margin: "100px"` or `"150px"`.
- `frameloop={isInView ? "always" : "demand"}` to prevent continuous rendering while off-screen.
- High-performance context flags (`gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}`).

---

## 4. Execution Sequence
1. Safely remove the 20 dead/orphaned files.
2. Re-architect `components/Card.tsx`.
3. Re-architect `components/Button.tsx`.
4. Run full `npm run build` verification.
5. Generate `DOABLES/003/ACCOMPLISHMENT_REPORT.md`.
