# Phase 1: Data Model & Entity Specifications

**Feature**: Portfolio Route Optimization & Precision Design System  
**Spec Reference**: `specs/001-optimize-routes-and-design/spec.md`  
**Status**: Ratified  

---

## 1. Core Data Entities

### 1.1 DomainOffering
Represents a specialized commercial service package within Hamza Ahmad's multi-domain repertoire.

```typescript
export interface DomainOffering {
  id: string;                      // Unique identifier, e.g., "ai-systems"
  domainNumber: string;            // Two-digit index, e.g., "01"
  title: string;                   // Domain title, e.g., "AI Systems & Agentic Engineering"
  tagline: string;                 // Core thesis, e.g., "Models are primary actors, not decorative API wrappers."
  icon: LucideIcon;                // Visual identifier component
  description: string;             // Detailed capability narrative
  technologies: readonly string[]; // Key technical tools & standards
  offering: {
    package: string;               // Commercial package title, e.g., "AI Agent & Workflow Integration"
    timeline: string;              // Typical duration, e.g., "2 – 4 Weeks"
    deliverable: string;           // Concrete handover summary
    idealFor: string;              // Target client archetype
  };
  metrics: readonly {
    label: string;                 // Attribute label, e.g., "Architecture"
    val: string;                   // Attribute value, e.g., "Agentic Loop"
  }[];
}
```

---

### 1.2 ShowcaseProject
Represents a verified production application, open-source repository, or academic build.

```typescript
export interface ShowcaseProject {
  title: string;                   // Project name, e.g., "Aperture"
  category: "Frontend" | "Full-Stack" | "Academic";
  description: string;             // Architectural problem & solution summary
  tech: string;                    // Comma-separated technology string
  live?: string;                   // Public deployment URL
  source: string;                  // GitHub repository URL
  preview?: string;                // Static 16:10 WebP/PNG screenshot path
}
```

---

### 1.3 TechnicalArticle
Represents an editorial publication, architectural post-mortem, or engineering perspective.

```typescript
export interface TechnicalArticle {
  slug: string;                    // URL route identifier, e.g., "illusion-of-agency"
  title: string;                   // Main headline
  subtitle: string;                // Contextual thesis
  publishedAt: string;             // Human-readable publication date, e.g., "November 2025"
  readingTime: string;             // Estimated duration, e.g., "5 min read"
  track: "AI Systems" | "Full-Stack" | "UI/UX Craft" | "Perspectives";
  tags: string[];                  // Keyword taxonomy
  summary: string;                 // Social preview & card description
  content: string[];               // Ordered array of editorial prose paragraphs
}
```

---

### 1.4 Credential & TrustBadge
Represents a verified professional specialization, hackathon honor, or institutional credential.

```typescript
export interface Credential {
  title: string;                   // Certification name, e.g., "Google UX Design Specialization"
  issuer: string;                  // Issuing authority, e.g., "Google"
  date: string;                    // Issuance date, e.g., "Oct 2025"
  skills: string;                  // Compact skill taxonomy
  description: string;             // Scope of competency
  badge?: string;                  // Transparent asset path
}
```

---

### 1.5 AcademicFoundation & JourneyMilestone
Represents formal computer science education, pre-medical academic origins, and career chronology.

```typescript
export interface EducationEntry {
  qualification: string;           // Degree/Certification, e.g., "BS Computer Science"
  institution: string;             // Academic institution, e.g., "University of Agriculture, Faisalabad"
  period: string;                  // Years, e.g., "2022 – 2026 (Expected)"
  location: string;                // Geography, e.g., "Faisalabad, PK"
  grade: string;                   // Performance metric, e.g., "3.1 CGPA"
  description: string;             // Academic focus summary
  subjects: readonly string[];     // Core subject highlights
}

export interface JourneyMilestone {
  period: string;                  // Chronological range, e.g., "2019 – 2021"
  title: string;                   // Epoch title, e.g., "Pre-Medical, then a change of direction"
  place: string;                   // Institution / Location
  description: string;             // Intellectual transition summary
}
```

---

## 2. Relationships & Navigation Flow

```mermaid
erDiagram
    DomainOffering ||--o{ ShowcaseProject : "proves capabilities of"
    TechnicalArticle }o--|| DomainOffering : "expands philosophy of"
    ShowcaseProject ||--o{ TechnicalArticle : "serves as case study in"
    EducationEntry ||--o{ Credential : "underpins"
    JourneyMilestone ||--o{ EducationEntry : "chronicles"
```

1. **Offerings $\rightarrow$ Projects**: Every service package in `/services` links directly to live proof points in `/projects`.
2. **Articles $\rightarrow$ Offerings & Projects**: Technical articles in `/writing` cite real code from `/projects` and direct readers to consultation booking in `/contact`.
3. **Foundations $\rightarrow$ About**: Degrees, coursework, and credentials converge into the master narrative at `/about`.

