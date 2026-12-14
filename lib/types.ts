import type { ComponentType } from "react";

/**
 * DomainOffering represents a specialized commercial service package
 * within the multi-domain repertoire (used on the home canvas overview).
 */
export interface DomainOffering {
  id: string;                      // Unique identifier, e.g., "ai-systems"
  domainNumber: string;            // Two-digit index, e.g., "01"
  title: string;                   // Domain title, e.g., "AI Systems & Agentic Engineering"
  tagline: string;                 // Core thesis
  icon: ComponentType<{ className?: string }>; // Visual identifier component
  description: string;             // Detailed capability narrative
  technologies: readonly string[]; // Key technical tools & standards
  offering: {
    package: string;               // Commercial package title
    timeline: string;              // Typical duration, e.g., "2 – 4 Weeks"
    deliverable: string;           // Concrete handover summary
    idealFor: string;              // Target client archetype
  };
  metrics: readonly {
    label: string;                 // Attribute label
    val: string;                   // Attribute value
  }[];
}

/**
 * DomainPavilion represents an exhaustive architectural deep-dive exhibition
 * for a core engineering discipline on the dedicated /services destination page.
 */
export interface DomainPavilion {
  id: string;                      // e.g., "ai-systems"
  domainNumber: string;            // e.g., "01"
  title: string;                   // e.g., "AI Systems & Agentic Engineering"
  tagline: string;                 // e.g., "Models are primary actors, not decorative API wrappers."
  businessValue?: {
    headline: string;              // High-impact outcome headline
    description: string;           // Concise ROI and problem statement
    primaryMetric: {
      value: string;               // e.g., "60%"
      label: string;               // e.g., "OPERATIONAL COST CUT"
      context: string;             // e.g., "Autonomous resolution under 2.5s"
    };
    turnaround: string;            // e.g., "2–3 WEEKS DELIVERY"
    miniStack: string;             // e.g., "Python · OpenAI SDK · MCP · Next.js"
    coreDeliverables: readonly {
      title: string;
      timeline: string;
      deliverable: string;
    }[];
  };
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

/**
 * ScopeTier represents an engagement scale tier within the interactive estimator.
 */
export interface ScopeTier {
  id: "sprint-mvp" | "production-platform" | "architecture-overhaul" | "advisory-retainer";
  name: string;
  tagline: string;
  baseTimeline: string;          // e.g., "2 – 3 Weeks"
  sprintCount: number;           // e.g., 2
  idealFor: string;
  includedDeliverables: readonly string[];
}

/**
 * ScopeAddon represents optional technical modules in the scope estimator.
 */
export interface ScopeAddon {
  id: string;
  name: string;
  domainId: string;
  timelineImpact: string;        // e.g., "+3 to 5 Days"
  deliverableAddition: string;
}

/**
 * ScopeManifest represents the calculated client project scope output.
 */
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

/**
 * EngagementProtocol represents operational hygiene standards and SLAs.
 */
export interface EngagementProtocol {
  iconName: string;
  title: string;
  sla: string;                   // e.g., "<24h Asynchronous Cadence"
  description: string;
  pledge: string;
}

/**
 * ClientFAQ represents strategic client consultation questions and answers.
 */
export interface ClientFAQ {
  id: string;
  question: string;
  category: "Engagement & Sprints" | "Technical Stack" | "Billing & IP" | "Post-Launch";
  answer: string;
}

/**
 * ShowcaseProject represents a verified production application,
 * open-source repository, or academic build.
 */
export interface ShowcaseProject {
  title: string;                   // Project name
  category: "Frontend" | "Full-Stack" | "Academic";
  description: string;             // Architectural problem & solution summary
  tech: string;                    // Comma-separated technology string
  live?: string;                   // Public deployment URL
  source: string;                  // GitHub repository URL
  preview?: string;                // Static screenshot path
}

/**
 * TechnicalArticle represents an editorial publication,
 * architectural post-mortem, or engineering perspective.
 */
export interface TechnicalArticle {
  slug: string;                    // URL route identifier
  title: string;                   // Main headline
  subtitle: string;                // Contextual thesis
  publishedAt: string;             // Human-readable publication date
  readingTime: string;             // Estimated duration
  track: "AI Systems" | "Full-Stack" | "UI/UX Craft" | "Perspectives";
  tags: string[];                  // Keyword taxonomy
  summary: string;                 // Social preview & card description
  content: string[];               // Ordered array of editorial prose paragraphs
  takeaways?: readonly string[];   // Key architectural conclusions
  callout?: {
    type: "note" | "insight" | "finding";
    title: string;
    text: string;
  };
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
}

/**
 * Credential represents a verified professional specialization,
 * hackathon honor, or institutional credential.
 */
export interface Credential {
  title: string;                   // Certification name
  issuer: string;                  // Issuing authority
  date: string;                    // Issuance date
  skills: string;                  // Compact skill taxonomy
  description: string;             // Scope of competency
  badge?: string;                  // Transparent asset path
}

/**
 * EducationEntry represents formal computer science education.
 */
export interface EducationEntry {
  qualification: string;           // Degree/Certification
  institution: string;             // Academic institution
  period: string;                  // Years, e.g., "2022 – 2026 (Expected)"
  location: string;                // Geography
  grade: string;                   // Performance metric
  description: string;             // Academic focus summary
  subjects: readonly string[];     // Core subject highlights
}

/**
 * JourneyMilestone represents pre-medical academic origins and career transitions.
 */
export interface JourneyMilestone {
  period: string;                  // Chronological range
  title: string;                   // Epoch title
  place: string;                   // Institution / Location
  description: string;             // Intellectual transition summary
}
