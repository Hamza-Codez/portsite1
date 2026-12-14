# Data Model & Transition Architecture: Architectural Organic Transitions & Atelier Palette

**Feature**: `004-architectural-transitions`  
**Date**: 2026-11-13  
**Status**: Completed

---

## 1. Domain Entities

### `TransitionSilhouette`
Represents the structural vector geometry connecting two consecutive exhibition chapters.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | `string` | Yes | Unique threshold identifier (e.g. `"trans-home-services"`) |
| `variant` | `string` | Yes | Structural curve typology: `"asymmetric-arc"`, `"layered-plane"`, `"fluid-wave"`, `"architectural-seam"`, `"ambient-basin"` |
| `upperChapterId` | `string` | Yes | Preceding chapter ID (`"home"`, `"services"`, `"projects"`, `"process"`, `"tech-stack"`) |
| `lowerChapterId` | `string` | Yes | Succeeding chapter ID (`"services"`, `"projects"`, `"process"`, `"tech-stack"`, `"contact"`) |
| `heightClass` | `string` | Yes | Responsive Tailwind height declaration (e.g. `"h-12 md:h-20 lg:h-28"`) |
| `hasAccentStroke` | `boolean` | Yes | Whether a hairline gold/bronze contour stroke is applied |

---

## 2. Canonical Registry: `TRANSITIONS_REGISTRY`

The 5 organic thresholds connecting the 6 homepage chapters:

```typescript
export interface TransitionConfig {
  id: string;
  variant: "asymmetric-arc" | "layered-plane" | "fluid-wave" | "architectural-seam" | "ambient-basin";
  upperChapterId: string;
  lowerChapterId: string;
  heightClass: string;
  hasAccentStroke: boolean;
  accentStrokeColor?: string;
}

export const TRANSITIONS: readonly TransitionConfig[] = [
  {
    id: "threshold-1",
    variant: "asymmetric-arc",
    upperChapterId: "home",
    lowerChapterId: "services",
    heightClass: "h-14 md:h-24 lg:h-32",
    hasAccentStroke: true,
    accentStrokeColor: "var(--atelier-gold)",
  },
  {
    id: "threshold-2",
    variant: "layered-plane",
    upperChapterId: "services",
    lowerChapterId: "projects",
    heightClass: "h-12 md:h-20 lg:h-28",
    hasAccentStroke: false,
  },
  {
    id: "threshold-3",
    variant: "fluid-wave",
    upperChapterId: "projects",
    lowerChapterId: "process",
    heightClass: "h-16 md:h-24 lg:h-32",
    hasAccentStroke: true,
    accentStrokeColor: "rgba(184, 154, 98, 0.4)",
  },
  {
    id: "threshold-4",
    variant: "architectural-seam",
    upperChapterId: "process",
    lowerChapterId: "tech-stack",
    heightClass: "h-12 md:h-20 lg:h-24",
    hasAccentStroke: true,
    accentStrokeColor: "var(--atelier-gold)",
  },
  {
    id: "threshold-5",
    variant: "ambient-basin",
    upperChapterId: "tech-stack",
    lowerChapterId: "contact",
    heightClass: "h-16 md:h-24 lg:h-36",
    hasAccentStroke: false,
  },
] as const;
```

---

## 3. Component Architecture & Rendering Flow

```
[Chapter Section (N)]
        │
        ▼
[ArchitecturalDivider (variant="...")] ──> Inlined SVG Curve with fillLower + accentStroke
        │
        ▼
[Chapter Section (N+1)]
```

All dividers are rendered with `aria-hidden="true"`, `pointer-events-none`, and `w-full overflow-hidden` to ensure zero accessibility interference and zero horizontal overflow.

