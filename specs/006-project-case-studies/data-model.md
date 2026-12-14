# Data Model: Project Case Study Exhibition Hub

**Feature**: `006-project-case-studies`  
**Date**: 2026-11-13  
**Status**: Ratified

---

## 1. Entities & Schemas

### 1.1 ProjectCaseStudy
Represents the comprehensive technical record for a project.

```typescript
export type PresentationArchetype =
  | "monument"
  | "editorial-split"
  | "full-bleed"
  | "technical-exhibit"
  | "compact-archive";

export type ProjectCategory =
  | "Full-Stack"
  | "Frontend"
  | "Academic"
  | "AI & Agents";

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface ArchitectureNode {
  name: string;
  role: string;
  tech: string;
}

export interface CaseStudySection {
  title: string;
  summary: string;
  details: readonly string[];
}

export interface ChallengeSection extends CaseStudySection {
  hurdle: string;
  alternativesConsidered: readonly string[];
  adoptedSolution: string;
  outcome: string;
}

export interface ArchitectureSection extends CaseStudySection {
  diagramNodes: readonly ArchitectureNode[];
  dataFlowDescription: string;
}

export interface EvidenceSection {
  sourceUrl: string;
  liveUrl?: string;
  previewImage?: string;
  deploymentStatus: "Production" | "Academic Verification" | "Internal Build";
  verificationNotes?: string;
}

export interface ProjectCaseStudy {
  slug: string;                           // URL identifier (e.g., 'aperture')
  title: string;                          // Official project title
  tagline: string;                        // Concise one-line thesis
  category: ProjectCategory;              // Primary discipline
  priority: number;                       // 1 (highest) to 10
  presentation: PresentationArchetype;    // PRD §7 presentation archetype
  year: string;                           // e.g., '2025'
  role: string;                           // e.g., 'Lead Systems Architect'
  timeframe: string;                      // e.g., '3 weeks sprint'
  techStack: readonly string[];           // Tools & languages
  metrics: readonly ProjectMetric[];      // Key demonstrable metrics
  
  // Canonical 7-Part Architectural Structure (PRD §8.1)
  brief: CaseStudySection;                // 01 — The Brief
  objective: CaseStudySection;            // 02 — The Objective
  architecture: ArchitectureSection;      // 03 — The Architecture
  craft: CaseStudySection;                // 04 — The Craft
  challenge: ChallengeSection;            // 05 — The Challenge
  result: CaseStudySection;               // 06 — The Result
  evidence: EvidenceSection;              // 07 — The Evidence
}
```

---

## 2. Invariants & Validation Rules

1. **Unique Slugs**: Every project case study MUST have a unique, lowercase, URL-safe slug matching `^[a-z0-9-]+$`.
2. **7-Section Completeness**: Every case study record MUST populate all seven architectural sections (`brief`, `objective`, `architecture`, `craft`, `challenge`, `result`, `evidence`). No section may be omitted or empty.
3. **Verified Evidence URLs**: `sourceUrl` MUST be a valid GitHub repository URL. If `liveUrl` is present, it MUST point to a verified active deployment.
4. **Static Pre-Rendering**: `getAllCaseStudySlugs()` MUST supply params for Next.js `generateStaticParams()`.
5. **Contrast AA Invariant**: Any text and background pairings rendered in case study templates MUST meet a minimum contrast ratio of 4.5:1.

