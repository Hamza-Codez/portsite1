# Data Model & State Architecture: Synchronized Living Chapter Pagination

**Feature**: `003-synchronized-chapter-pagination`  
**Date**: 2026-11-13  
**Status**: Completed

---

## 1. Domain Entities

### `Chapter`
Represents a static narrative chapter scene on the homepage canvas.

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | `string` | Yes | Stable HTML DOM element id (e.g. `"home"`, `"services"`, `"projects"`) |
| `number` | `string` | Yes | Zero-padded two-digit chapter numeral (e.g. `"01"`, `"02"`) |
| `roman` | `string` | Yes | Classical Roman numeral representation (e.g. `"I"`, `"II"`, `"III"`) |
| `title` | `string` | Yes | Short title (e.g. `"The Entrance"`, `"The Works"`) |
| `subtitle` | `string` | Yes | Architectural description revealed on hover/focus |
| `anchorHref` | `string` | Yes | Anchor URL target (e.g. `"/#home"`, `"/#projects"`) |

---

## 2. Navigation State (`ChapterNavState`)

Dynamic runtime state tracked across the lifecycle of the visitor's session on the home canvas.

| Field | Type | Description |
|---|---|---|
| `activeChapterId` | `string` | The currently dominant chapter ID (defaults to `"home"`) |
| `activeIndex` | `number` | Zero-based index (0 to 5) of the active chapter |
| `progressRatio` | `number` | Approximate scroll progress ratio between 0.0 and 1.0 |
| `isDrawerOpen` | `boolean` | Whether the mobile chapter jump drawer is open |
| `isNavigating` | `boolean` | Flag set during programmatic smooth scroll to suppress observer thrashing |

---

## 3. Canonical Registry: `CHAPTERS_REGISTRY`

The static array of 6 homepage narrative chapters:

```typescript
export interface ChapterItem {
  id: string;
  number: string;
  roman: string;
  title: string;
  subtitle: string;
  anchorHref: string;
}

export const CHAPTERS: readonly ChapterItem[] = [
  {
    id: "home",
    number: "01",
    roman: "I",
    title: "The Entrance",
    subtitle: "Identity, architectural thesis & agentic synthesis",
    anchorHref: "/#home",
  },
  {
    id: "services",
    number: "02",
    roman: "II",
    title: "The Atelier",
    subtitle: "Crafted engineering solutions, AI systems & code audits",
    anchorHref: "/#services",
  },
  {
    id: "projects",
    number: "03",
    roman: "III",
    title: "The Works",
    subtitle: "Curated gallery of 11 verified production applications",
    anchorHref: "/#projects",
  },
  {
    id: "process",
    number: "04",
    roman: "IV",
    title: "The Methodology",
    subtitle: "Deterministic sprint architecture & execution lifecycle",
    anchorHref: "/#process",
  },
  {
    id: "tech-stack",
    number: "05",
    roman: "V",
    title: "The Credentials & Stack",
    subtitle: "11 verified institutional credentials & engineering tools",
    anchorHref: "/#tech-stack",
  },
  {
    id: "contact",
    number: "06",
    roman: "VI",
    title: "The Transmission",
    subtitle: "Direct architectural consultation & scope dispatch",
    anchorHref: "/#contact",
  },
] as const;
```

---

## 4. State Transitions & Observer Lifecycle

```
[Page Load] ──> Read initial URL hash ──> Activate matching Chapter (or default "home")
      │
      ▼
[IntersectionObserver Active]
      │
   Section Enters Reading Zone (-25% top, -45% bottom)
      │
      ▼
   Check: Is isNavigating == false?
      ├─ Yes ──> Set activeChapterId ──> Update Rail UI ──> Update URL hash (replaceState)
      └─ No  ──> Ignore transient intersection until programmatic scroll ends
```

