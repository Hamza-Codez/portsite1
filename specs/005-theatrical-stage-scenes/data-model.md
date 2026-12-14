# Data Model: Theatrical Stage Scenes

**Feature**: `005-theatrical-stage-scenes`  
**Date**: 2026-11-13  
**Status**: Ratified

---

## 1. Entities & Schemas

### 1.1 TheatricalScene
Represents one of the seven consecutive narrative scenes mounted on the homepage.

```typescript
export interface TheatricalScene {
  id: ChapterId;                // Stable DOM anchor ID (e.g., 'home', 'manifesto')
  sceneNumber: string;          // '01' through '07'
  roman: string;                // 'I' through 'VII'
  title: string;                // Primary scene title (e.g., 'The Prologue')
  subtitle: string;             // Narrative description for tooltips & mobile dock
  anchorHref: string;           // Navigation hash (e.g., '/#manifesto')
  theme: string;                // Thematic focus per PRD §6
  focalPoint: string;           // Unambiguous primary visual element
}
```

### 1.2 ManifestoPillar
Represents one pillar of the philosophical triptych in Scene II.

```typescript
export interface ManifestoPillar {
  id: 'thought' | 'structure' | 'execution';
  roman: 'I' | 'II' | 'III';
  title: string;                // 'Thought' | 'Structure' | 'Execution'
  latinAphorism: string;        // Classical scholarly motto
  thesis: string;               // Core philosophy sentence
  elaboration: string;          // Contextual engineering rationale
  practicalApplication: string;// Concrete standard applied in code
  iconName: string;             // Visual indicator
}
```

### 1.3 CapabilityDiscipline
Represents one of the four engineering domains in Scene IV.

```typescript
export interface CapabilityDiscipline {
  id: 'application-engineering' | 'backend-data' | 'intelligent-systems' | 'product-craft';
  title: string;                // Domain heading
  description: string;          // Architectural context
  competencies: readonly string[]; // Specific engineering abilities
  tools: readonly string[];     // Verified tech stack items
  evidenceLink?: string;        // Link to exhibit or credential validating this domain
}
```

### 1.4 JourneyMilestone
Represents a chronological milestone in Scene V (The Journey).

```typescript
export interface JourneyMilestone {
  period: string;               // Time span (e.g., '2019 – 2021')
  title: string;                // Milestone headline (e.g., 'Pre-Medical, then a change of direction')
  place: string;                // Educational institution or context
  description: string;          // Honest, reflective personal account
  scientificTakeaway: string;   // How this phase strengthened engineering rigor
}
```

### 1.5 ProjectExhibit
Represents an individual curated software exhibit in Scene III.

```typescript
export interface ProjectExhibit {
  title: string;
  category: "Frontend" | "Full-Stack" | "Academic";
  description: string;
  brief?: string;
  challenge?: string;
  tech: string;
  live?: string;
  source: string;
  preview?: string;
}
```

### 1.6 CredentialRecord
Represents a verified institutional qualification in Scene VI.

```typescript
export interface CredentialRecord {
  title: string;
  issuer: string;
  date: string;
  skills: string;
  description: string;
  badge?: string;
  verificationUrl?: string;
}
```

---

## 2. Validation & Invariants

1. **Sequential Integrity**: The 7 scenes MUST maintain contiguous numbering (`01` through `07`) and Roman numerals (`I` through `VII`) without gaps or duplicates.
2. **Anchor Identity**: Every scene's `id` MUST match an existing HTML element with the same `id` on the page root (`app/page.tsx`).
3. **No Fictitious Entities**: All milestones, credentials, and projects must match verified data in `lib/profile.ts` and `PRD.md`.
4. **Contrast Compliance**: Any foreground/background pairing in scene definitions must guarantee a contrast ratio $\ge 4.5:1$ under both light and dark themes.

