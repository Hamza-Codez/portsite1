# Data Model & Design Entities: Apple Park & Cultural Synthesis Hero and Navbar

**Feature Branch**: `007-cultural-hero-navbar`  
**Date**: 2026-11-15  
**Spec Reference**: `specs/007-cultural-hero-navbar/spec.md`

---

## 1. Domain Entities

### Entity: AtelierNavigationCapsule
Represents the floating, monolithic top-level spatial control anchored at the top of the viewport.

| Property | Type | Description | Validation / Constraints |
|:---|:---|:---|:---|
| `brandMark` | `Object` | Monogram & origin taxonomy | Non-empty label, link to `#` or `/` |
| `navItems` | `Array<NavItem>` | Primary navigation destinations | Minimum 4, maximum 7 items |
| `activeHref` | `String` | Currently matching route or chapter | Must match an active route |
| `isScrolled` | `Boolean` | Viewport scroll threshold (>40px) | Drives capsule compression & backdrop opacity |
| `isOpen` | `Boolean` | Mobile drawer visibility state | Boolean flag; locks background scroll when true |
| `culturalIndicator` | `String (SVG)` | Abstract geometric glyph (Sindhi rosette / Kashikari diamond) | Renders dynamically under/beside active item |

### Entity: NavItem
Represents an individual navigation link within the capsule.

| Property | Type | Description | Validation / Constraints |
|:---|:---|:---|:---|
| `name` | `String` | Human-readable label (e.g., "Exhibits", "Capabilities") | Concise (<=15 chars) |
| `href` | `String` | Target route or section anchor | Valid URL path or anchor (`#...`) |
| `isExternal` | `Boolean` | Whether link navigates out of atelier | Default false |
| `badge` | `Optional<String>` | Subtle micro-badge or chapter Roman numeral | Optional (e.g., "I", "II") |

---

### Entity: HeroExhibitionCanvas
Represents the primary landing section and thematic stage.

| Property | Type | Description | Validation / Constraints |
|:---|:---|:---|:---|
| `kicker` | `String` | Editorial classification & origin note | e.g. "Atelier of Engineering & Architecture" |
| `headline` | `String[]` | Primary headline split into balanced lines | Max 3 lines, high-contrast Obsidian Ink |
| `thesis` | `String` | Core professional & artistic narrative | 2–3 sentences, WCAG AA compliant |
| `rolePillars` | `Array<RolePillar>` | Core engineering disciplines | Exactly 3 pillars (e.g., Systems Architect, AI Systems, Full-Stack Craftsman) |
| `geometryField` | `GeometryConfig` | Sacred geometry & cultural motif parameters | Mathematical vectors (Fibonacci spiral, Chinar arc, Ajrak rosette) |
| `primaryCta` | `ActionLink` | Primary journey action | Direct anchor to `#projects` / `/projects` |
| `secondaryCta` | `ActionLink` | Secondary direct inquiry action | Direct anchor to `#contact` / `/contact` |
| `statusBadge` | `StatusIndicator` | Real-time availability indicator | Discrete pulse with "Available for Selected Commissions & Roles" |

### Entity: RolePillar
Represents a focal capability node highlighted in the hero exhibition.

| Property | Type | Description | Validation / Constraints |
|:---|:---|:---|:---|
| `id` | `String` | Unique key | e.g., `"arch"`, `"ai"`, `"craft"` |
| `label` | `String` | Discipline title | Concise |
| `thesis` | `String` | Intellectual commitment statement | 1 sentence |
| `culturalAccent` | `String` | Regional geometric micro-accent | SVG identifier |

---

## 2. State Transitions & Lifecycle

### Navigation Capsule State Machine
```
[Unscrolled - Floating Expanded] 
      │ (scrollY > 40px)
      ▼
[Scrolled - Compressed High-Blur Capsule]
      │ (Mobile Toggle Click)
      ▼
[Mobile Modal Sheet Open - Scroll Locked]
      │ (Dismiss / Route Selected)
      ▼
[Scrolled / Unscrolled Capsule]
```

### Hero Reveal Lifecycle
```
[Initial Server Paint: Unimode Daylight Base + Hairline Geometry]
      │ (Client Mount - Hydration Complete)
      ▼
[Fluid Light Sweep + Subtle Optical Refraction]
      │ (Reduced Motion Active? Yes -> Static State; No -> Organic Spring)
      ▼
[Steady-State Interactive: Cursor Refraction Physics + Micro-Indicators]
```

---

## 3. Design Tokens (Unimode Daylight System)

```typescript
export const UNIMODE_TOKENS = {
  canvas: {
    base: "#FBFBF9",            // Alabaster Daylight
    surface: "rgba(255, 255, 255, 0.85)", // Frosted Quartz
    elevated: "#FFFFFF",        // Pure Monolithic White
    border: "rgba(15, 18, 24, 0.08)",     // Precision Hairline
    borderSheen: "rgba(255, 255, 255, 0.95)",
  },
  ink: {
    primary: "#0F1218",         // Obsidian Deep Ink (Contrast > 14:1)
    secondary: "#475060",       // Architectural Slate (Contrast > 5.5:1)
    tertiary: "#8A93A3",        // Hairline Stone
  },
  pigments: {
    sindhiIndigo: "#1E3A8A",    // Hala / Ajrak Indigo Micro-Accent
    kashmiriTerracotta: "#A75D43", // Warm Glazed Clay Micro-Accent
    quartzGlow: "rgba(37, 99, 235, 0.08)",
  },
  radii: {
    capsule: "9999px",          // Apple Park Capsule
    panel: "24px",              // Machined Corner
    node: "12px",               // Tactile Pill
  },
  blur: {
    capsule: "blur(24px) saturate(180%)",
  }
} as const;
```

