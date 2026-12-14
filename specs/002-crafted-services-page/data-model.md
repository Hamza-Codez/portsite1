# Phase 1: Data Model & Entity Specifications

**Feature**: Crafted Services & Solutions Pavilion  
**Branch**: `002-crafted-services-page`  
**Spec Reference**: `specs/002-crafted-services-page/spec.md`  
**Status**: Ratified  

---

## 1. Core Data Entities

### 1.1 DomainPavilion
Represents an exhaustive architectural exhibition for a core engineering discipline on `/services`.

```typescript
export interface DomainPavilion {
  id: string;                      // e.g., "ai-systems"
  domainNumber: string;            // e.g., "01"
  title: string;                   // e.g., "AI Systems & Agentic Engineering"
  tagline: string;                 // e.g., "Deterministic state machines and validated loops over naive prompts."
  thesis: {
    problemStatement: string;      // The flaw in standard industry implementations
    architecturalSolution: string; // The engineering discipline applied
    philosophyQuote: string;       // Memorable architectural axiom
  };
  schematic: {
    title: string;                 // e.g., "Deterministic Agent Evaluation Pipeline"
    nodes: readonly {
      index: string;               // e.g., "01"
      name: string;                // e.g., "Context Ingestion"
      description: string;         // e.g., "RAG retrieval and Vector Store filtering"
      telemetry: string;           // e.g., "Latency: <40ms"
    }[];
  };
  sprintPhases: readonly {
    phase: string;                 // e.g., "Phase 1: Discovery & Schema Design"
    timeline: string;              // e.g., "Week 1"
    deliverables: readonly string[];
  }[];
  handoverArtifacts: readonly string[]; // Complete list of handover items
  proofProjects: readonly {
    title: string;                 // Project name, e.g., "Aperture"
    description: string;           // How it validates this domain
    live?: string;                 // Live deployment link
    source?: string;               // Source code repository link
  }[];
  technologies: readonly string[];
}
```

---

### 1.2 ScopeEstimatorOption & ScopeTier
Represents parameters in the interactive scope and timeline estimator widget.

```typescript
export interface ScopeTier {
  id: "sprint-mvp" | "production-platform" | "architecture-overhaul" | "advisory-retainer";
  name: string;
  tagline: string;
  baseTimeline: string;          // e.g., "2 – 3 Weeks"
  sprintCount: number;           // e.g., 2
  idealFor: string;
  includedDeliverables: readonly string[];
}

export interface ScopeAddon {
  id: string;
  name: string;
  domainId: string;
  timelineImpact: string;        // e.g., "+3 to 5 Days"
  deliverableAddition: string;
}

export interface ScopeManifest {
  domainId: string;
  domainTitle: string;
  tierId: string;
  tierName: string;
  selectedAddons: string[];
  estimatedDuration: string;
  deliverables: string[];
  inquirySubject: string;
  inquiryBody: string;
}
```

---

### 1.3 EngagementProtocol & ClientFAQ
Represents operational standards, SLAs, and client advisory questions.

```typescript
export interface EngagementProtocol {
  iconName: string;
  title: string;
  sla: string;                   // e.g., "<24h Asynchronous Cadence"
  description: string;
  pledge: string;
}

export interface ClientFAQ {
  id: string;
  question: string;
  category: "Engagement & Sprints" | "Technical Stack" | "Billing & IP" | "Post-Launch";
  answer: string;
}
```

---

## 2. Relationships & User Journey Flow

```mermaid
flowchart TD
    Hub[Services Pavilion Header] --> NavStrip[Quick Anchor Strip: #ai-systems, #full-stack, #ui-ux, #consulting]
    NavStrip --> P1[Domain 01: AI Systems Pavilion]
    NavStrip --> P2[Domain 02: Full-Stack Architecture Pavilion]
    NavStrip --> P3[Domain 03: UI/UX Craft Pavilion]
    NavStrip --> P4[Domain 04: Technical Strategy Pavilion]
    
    P1 --> Estimator[Interactive Scope & Timeline Estimator]
    P2 --> Estimator
    P3 --> Estimator
    P4 --> Estimator
    
    Estimator --> Protocols[Operational Hygiene & Guarantees]
    Protocols --> FAQ[Client Consultation FAQ Accordion]
    FAQ --> DirectContact[Pre-filled Email & WhatsApp Transmission]
```

1. **Pavilions to Projects**: Every pavilion embeds live proof points directly referencing verified projects (`Aperture`, `StockEase`, `Essentify+`, etc.).
2. **Estimator to Contact**: Changing parameters in the estimator updates the generated `ScopeManifest`, which pre-populates the email and WhatsApp transmission payload.

