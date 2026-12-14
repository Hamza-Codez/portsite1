# Technical Architecture Specification — Phase 2: Payload Shrinkage & SVG Deduplication

**Document ID**: `DOABLES/002/ARCHITECTURE.md`  
**Phase**: 002  
**Status**: APPROVED FOR IMPLEMENTATION  

---

## 1. Architectural Changes Overview

```mermaid
flowchart TD
    subgraph Wall_Pattern["1. StudioWallPattern Consolidation"]
        OldHero["Hero.tsx: 281 lines of inlined SVG symbols"]
        OldConnect["Connect.tsx: 220 lines of inlined SVG symbols"]
        SharedPattern["components/ui/StudioWallPattern.tsx<br/>(Single Source of Truth)"]

        OldHero -->|Replaced by| SharedPattern
        OldConnect -->|Replaced by| SharedPattern
    end

    subgraph Social_Icons["2. Social Icon Centralization"]
        DupWA1["Connect.tsx: Local WhatsappIcon"]
        DupWA2["ScopeEstimator.tsx: Local WhatsappIcon"]
        SharedIcons["components/SocialIcons.tsx: WhatsappIcon export"]

        DupWA1 -->|Imported from| SharedIcons
        DupWA2 -->|Imported from| SharedIcons
    end

    SharedPattern --> Result["50% HTML Payload Reduction on index.html (380KB -> ~180KB)"]
```

---

## 2. File-by-File Technical Modifications

### 2.1 Refactor `components/sections/Hero.tsx`
- **Import**: `import { StudioWallPattern } from "@/components/ui/StudioWallPattern";`
- **Diff**:
  - Remove lines 20–287 containing the ambient radial-gradient div and the entire `<svg className="absolute inset-0 ...">` block.
  - Insert `<StudioWallPattern id="heroWall" theme="zinc" />` directly at the top of the section.
- **Verification**: Visually identical light-gray ambient lighting and sharp outlined IT symbols.

### 2.2 Refactor `components/sections/Connect.tsx`
- **Import**: `import { StudioWallPattern } from "@/components/ui/StudioWallPattern";`
- **Diff**:
  - Remove `function HeroMatchedWallPattern() { ... }` (lines 41–288).
  - In `Connect()` JSX (line 424): Replace `<HeroMatchedWallPattern />` with:
    ```tsx
    <StudioWallPattern id="connectWall" theme="zinc" className="opacity-30 -z-10" />
    ```

### 2.3 Centralize `WhatsappIcon`
- **File**: `components/SocialIcons.tsx`
  - Export `WhatsappIcon`:
    ```tsx
    export function WhatsappIcon(props: IconProps) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      );
    }
    ```
- **File**: `components/sections/Connect.tsx`
  - Remove local `WhatsappIcon` function.
  - Import `WhatsappIcon` from `@/components/SocialIcons`.
- **File**: `components/services/ScopeEstimator.tsx`
  - Remove local `WhatsappIcon` function (if present).
  - Import `WhatsappIcon` from `@/components/SocialIcons`.

---

## 3. Verification Protocol
1. Run `npm run build` and confirm exit code 0.
2. Measure file size of `f:\project\portsite1\.next\server\app\index.html`.
3. Compare against baseline (380.9 KB) to confirm ~50% reduction.
4. Generate `DOABLES/002/ACCOMPLISHMENT_REPORT.md`.
