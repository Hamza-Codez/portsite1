import type {
  DomainPavilion,
  ScopeTier,
  ScopeAddon,
  EngagementProtocol,
  ClientFAQ,
} from "./types";

export const domainPavilions: DomainPavilion[] = [
  {
    id: "ai-systems",
    domainNumber: "01",
    title: "AI Systems & Agentic Engineering",
    tagline: "Models are primary actors, not decorative API wrappers.",
    businessValue: {
      headline: "Autonomous Digital Employees & Intelligent Workflows",
      description:
        "Eliminate manual operational overhead and repetitive support triage with deterministic, bounded AI agents that read company policies, query internal databases, and safely execute workflows without hallucinations.",
      primaryMetric: {
        value: "60%",
        label: "OPERATIONAL OVERHEAD CUT",
        context: "Autonomous resolution of tier-1 workflows under 2.5s",
      },
      turnaround: "2–3 WEEKS DELIVERY",
      miniStack: "Python · OpenAI Agents SDK · Model Context Protocol · Fastify",
      coreDeliverables: [
        {
          title: "Autonomous Agent Workflow Engine",
          timeline: "Week 1",
          deliverable:
            "Production state machine with explicit validation gates, zero-hallucination guardrails, and persistent conversation context.",
        },
        {
          title: "CRM, Database & Tool Integration",
          timeline: "Week 2",
          deliverable:
            "Secure Model Context Protocol (MCP) servers bridging your proprietary APIs, SQL databases, and internal tools.",
        },
        {
          title: "Regression Evals & Production Handover",
          timeline: "Week 3",
          deliverable:
            "Automated LLM-as-a-judge evaluation harness, real-time observability telemetry dashboard, and complete deployment runbooks.",
        },
      ],
    },
    thesis: {
      problemStatement:
        "90% of prototype AI agents fail in production because developers trust models with unconstrained autonomy, unbounded tool execution, and zero rollback capabilities.",
      architecturalSolution:
        "We constrain probabilistic LLMs to deterministic typed agentic workflows (OpenAI Agents SDK) with strict guardrails validation gates, Model Context Protocol (MCP) servers, and automated evaluation harnesses.",
      philosophyQuote:
        "Real agency isn't prompt cleverness; it's building rigid state machines where models reason safely within verifiable boundaries.",
    },
    schematic: {
      title: "Deterministic Agentic Execution Pipeline",
      nodes: [
        {
          index: "01",
          name: "Context & Ingestion",
          description: "Vector store semantic retrieval and multi-policy context synthesis.",
          telemetry: "Context: <1200 tokens",
        },
        {
          index: "02",
          name: "Typed Reasoning Node",
          description: "Model plans action and emits strictly typed tool call schema.",
          telemetry: "Schema: Validated",
        },
        {
          index: "03",
          name: "Deterministic Gate",
          description: "Validation middleware checks business rules before execution.",
          telemetry: "Gate: 0 Side-effects",
        },
        {
          index: "04",
          name: "Tool Execution & State Mutation",
          description: "Executes verified side-effect with automated rollback checkpoint.",
          telemetry: "Rollback: Ready",
        },
        {
          index: "05",
          name: "Eval & Continuous Benchmark",
          description: "Evaluation harness scores trajectory against golden test cases.",
          telemetry: "Eval: 99.4% Pass",
        },
      ],
    },
    sprintPhases: [
      {
        phase: "Phase 1: Context Ingestion & Tool Schema Design",
        timeline: "Week 1",
        deliverables: [
          "OpenAPI / database to Model Context Protocol (MCP) servers",
          "Zod / Pydantic schema contracts for all permissible side-effects",
          "Initial evaluation benchmark dataset with 100+ baseline queries",
        ],
      },
      {
        phase: "Phase 2: State Machine & Router Engineering",
        timeline: "Week 2",
        deliverables: [
          "OpenAI Agents SDK workflow with explicit guardrails and error boundaries",
          "Fallback model routers for latency and cost optimization",
          "Human-in-the-loop escalation queues and persistent conversation memory",
        ],
      },
      {
        phase: "Phase 3: Benchmark Hardening & Observability",
        timeline: "Weeks 3 – 4",
        deliverables: [
          "Automated LLM-as-a-judge regression evaluation harness",
          "Telemetry dashboard tracking token spend, latency, and success rates",
          "Complete deployment runbooks and production handover",
        ],
      },
    ],
    handoverArtifacts: [
      "Production MCP server and tool integration code",
      "Deterministic OpenAI Agents SDK workflow & guardrail definitions",
      "Automated LLM-as-a-judge regression evaluation harness",
      "Full API documentation, schema types, and deployment config",
      "Post-launch observability dashboard and telemetry hooks",
    ],
    proofProjects: [
      {
        title: "Aperture",
        description:
          "Autonomous digital employee for storefronts that reads real orders and written policies to handle support autonomously.",
        live: "https://customer-support-agent-hazel.vercel.app/",
        source: "https://github.com/Hamza-Codez",
      },
      {
        title: "Climate Tracker",
        description:
          "Hackathon project tracking global climate metrics with FastAPI services and autonomous data ingestion.",
        live: "https://automation-climate-5h7y.vercel.app/",
        source: "https://github.com/Hamza-Codez/automationClimate",
      },
    ],
    technologies: [
      "OpenAI Agents SDK",
      "MCP Servers",
      "RAG Retrieval",
      "Vector DBs",
      "Pydantic / Zod",
      "LLM Evals",
      "Python",
      "FastAPI",
    ],
  },
  {
    id: "full-stack",
    domainNumber: "02",
    title: "Scalable Full-Stack & Distributed Architecture",
    tagline: "Design for year two, not the demo.",
    businessValue: {
      headline: "High-Performance Full-Stack Platforms Built for Scale",
      description:
        "Launch resilient web platforms engineered for speed, high transaction volume, and zero technical debt. Built to sustain real traffic surges without painful mid-flight rewrites.",
      primaryMetric: {
        value: "99.98%",
        label: "VERIFIED SYSTEM RELIABILITY",
        context: "Sub-100ms global edge response times with concurrent streaming",
      },
      turnaround: "3–5 WEEKS DELIVERY",
      miniStack: "Next.js 16 · React 19 · TypeScript · PostgreSQL",
      coreDeliverables: [
        {
          title: "Server-First Core Application",
          timeline: "Weeks 1–2",
          deliverable:
            "Edge-rendered Next.js 16 architecture with end-to-end type safety, optimistic UI updates, and zero client bundle bloat.",
        },
        {
          title: "Database & Authentication Architecture",
          timeline: "Weeks 3–4",
          deliverable:
            "Optimized PostgreSQL relational schema with automated migrations, session handling, and enterprise RBAC security gates.",
        },
        {
          title: "Payment Systems & Cloud Cutover",
          timeline: "Week 5",
          deliverable:
            "Stripe webhook integrations, Redis distributed caching for hot queries, automated CI/CD, and zero-downtime cutover.",
        },
      ],
    },
    thesis: {
      problemStatement:
        "Early-stage MVPs often collapse when real traffic arrives due to tightly coupled monoliths, N+1 database queries, and untyped client-server communication.",
      architecturalSolution:
        "We architect full-stack applications using Next.js App Router, edge-rendered Server Components, strongly typed Server Actions, and high-throughput Python backend services with ACID-compliant relational schemas.",
      philosophyQuote:
        "A scalable platform isn't complicated machinery; it's clean schema boundaries and predictable latency.",
    },
    schematic: {
      title: "Distributed Edge-to-DB Streaming Pipeline",
      nodes: [
        {
          index: "01",
          name: "Edge SSR & Streaming",
          description: "Concurrent UI rendering with zero client bundle bloat.",
          telemetry: "OPTIMIZED ASSETS",
        },
        {
          index: "02",
          name: "Type-Safe Actions",
          description: "Direct server mutations with end-to-end TypeScript validation.",
          telemetry: "RPC: End-to-End",
        },
        {
          index: "03",
          name: "Microservice Layer",
          description: "High-throughput FastAPI microservice executing business logic.",
          telemetry: "EDGE ROUTED",
        },
        {
          index: "04",
          name: "Relational Storage",
          description: "PostgreSQL with optimized indexes and automated migration pipelines.",
          telemetry: "ACID: Guaranteed",
        },
      ],
    },
    sprintPhases: [
      {
        phase: "Phase 1: Data Architecture & System Topology",
        timeline: "Weeks 1 – 2",
        deliverables: [
          "Relational ERD schema and database index optimization",
          "Authentication, session management, and RBAC security gates",
          "Automated GitHub Actions CI/CD deployment pipeline",
        ],
      },
      {
        phase: "Phase 2: Core Platform & Reactive Interfaces",
        timeline: "Weeks 3 – 4",
        deliverables: [
          "Server Components data-fetching architecture with zero bundle waste",
          "Optimistic UI state updates for immediate user feedback",
          "Stripe/payment gateway integration and webhook handlers",
        ],
      },
      {
        phase: "Phase 3: Hardening, Caching & Cloud Deployment",
        timeline: "Weeks 5 – 6",
        deliverables: [
          "Redis distributed caching layer for hot queries",
          "Load testing validation simulating 10k+ concurrent requests",
          "Automated database backup policies and production cutover",
        ],
      },
    ],
    handoverArtifacts: [
      "Modular Next.js & FastAPI repository with 100% strict TypeScript/Python types",
      "PostgreSQL database migration scripts and seed configurations",
      "Automated GitHub Actions CI/CD deployment workflows",
      "Telemetry setup with structured error logging and performance metrics",
      "Complete deployment documentation and architectural walkthrough video",
    ],
    proofProjects: [
      {
        title: "Japan Business Directory",
        description:
          "Full-stack business platform featuring multi-filter discovery, Geoapify location mapping, and sub-100ms API routes.",
        live: "https://business-diectory.vercel.app/",
        source: "https://github.com/Hamza-Codez",
      },
      {
        title: "StockEase Dashboard",
        description:
          "Real-time inventory management platform with Firebase backend and dynamic data visualizations.",
        live: "https://stockease-app.vercel.app/",
        source: "https://github.com/Hamza-Codez/Stockease-App",
      },
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Docker",
    ],
  },
  {
    id: "ui-ux",
    domainNumber: "03",
    title: "High-Craft UI/UX & Motion Design Systems",
    tagline: "Surprise is a defect. Polish is the feature.",
    businessValue: {
      headline: "Class-A Digital Product Craft & Cohesive Design Systems",
      description:
        "Transform complex product capabilities into intuitive, tactile interfaces that elevate brand authority, prevent customer churn, and allow engineering teams to ship features 3x faster.",
      primaryMetric: {
        value: "3.2x",
        label: "SHIPPING VELOCITY MULTIPLIER",
        context: "Single source of truth linking Figma tokens directly to production code",
      },
      turnaround: "2–3 WEEKS DELIVERY",
      miniStack: "Tailwind CSS · Radix UI · Framer Motion · Figma",
      coreDeliverables: [
        {
          title: "Mathematical Design Token Cadence",
          timeline: "Week 1",
          deliverable:
            "Tokenized color system with WCAG AAA accessibility, mathematical typography scale, and 4/8px spatial cadence.",
        },
        {
          title: "Accessible Production Component Suite",
          timeline: "Week 2",
          deliverable:
            "Modular React component kit with full keyboard navigation, screen-reader compliance, and zero layout shift.",
        },
        {
          title: "60fps Micro-Interactions & Storybook",
          timeline: "Week 3",
          deliverable:
            "Hardware-accelerated Framer Motion interactions, reduced-motion fallbacks, and comprehensive token documentation.",
        },
      ],
    },
    thesis: {
      problemStatement:
        "Most product interfaces suffer from a disconnect between Figma designs and code, resulting in janky layout shifts, inconsistent spacing, and accessibility compliance failures.",
      architecturalSolution:
        "We create mathematical design token systems where typography, spatial scale (4/8px), color contrast (WCAG AAA), and GPU-accelerated motion (Framer Motion) compile directly into cohesive component libraries.",
      philosophyQuote:
        "Tactile user interfaces feel alive not through excessive decoration, but through mathematical rhythm and zero-latency feedback.",
    },
    schematic: {
      title: "Mathematical Spatial & Compositing Stack",
      nodes: [
        {
          index: "01",
          name: "Token Hierarchy",
          description: "Semantic CSS variables for light and dark themes.",
          telemetry: "Tokens: Strict Semantic",
        },
        {
          index: "02",
          name: "4/8px Spatial Matrix",
          description: "Consistent visual cadence across every padding and margin.",
          telemetry: "Rhythm: 4px Base",
        },
        {
          index: "03",
          name: "GPU Layer Compositing",
          description: "Hardware-accelerated transforms preventing reflows.",
          telemetry: "FPS: 60fps Locked",
        },
        {
          index: "04",
          name: "Accessibility Gate",
          description: "High-contrast audit ensuring readability for all users.",
          telemetry: "Contrast: WCAG AAA",
        },
      ],
    },
    sprintPhases: [
      {
        phase: "Phase 1: Design Tokens & Typography Cadence",
        timeline: "Week 1",
        deliverables: [
          "Tokenized color system with WCAG AAA verification in light/dark modes",
          "Mathematical typography scale and spatial grid rhythm",
          "Figma-to-code component mapping guide",
        ],
      },
      {
        phase: "Phase 2: Accessible Component Library & Micro-Interactions",
        timeline: "Week 2",
        deliverables: [
          "Modular component kit (navbars, cards, modals, form controls)",
          "Hardware-accelerated micro-interactions with Framer Motion",
          "Complete keyboard navigation and screen-reader accessibility pass",
        ],
      },
      {
        phase: "Phase 3: Motion Orchestration & Performance Profiling",
        timeline: "Week 3",
        deliverables: [
          "Smooth scroll orchestration with Lenis and scroll-linked animations",
          "useReducedMotion compliance check across all animations",
          "60fps locked rendering pass with zero layout shifts (CLS < 0.01)",
        ],
      },
    ],
    handoverArtifacts: [
      "Figma design tokens mapped 1:1 to Tailwind CSS variables",
      "Accessible React component library with Storybook/preview pages",
      "GPU-accelerated micro-interaction suite with reduced-motion fallbacks",
      "Comprehensive accessibility and contrast audit certificate",
    ],
    proofProjects: [
      {
        title: "Essentify+",
        description:
          "Feature-rich productivity engine with zero external state libraries, built on browser primitives and instant local reactivity.",
        live: "https://essentiafy-to-do-hpr4.vercel.app/",
        source: "https://github.com/Hamza-Codez/Essentiafy-To-Do",
      },
      {
        title: "Flavourz Restaurant & Café",
        description:
          "Luxury dining website featuring an interactive menu, deals showcase, and fluid motion reservations.",
        live: "https://flavourz.vercel.app/",
        source: "https://github.com/Hamza-Codez",
      },
    ],
    technologies: [
      "Framer Motion",
      "Tailwind CSS",
      "Radix UI",
      "CSS Tokens",
      "WCAG AAA",
      "Figma",
      "Lenis",
      "SVG Animation",
    ],
  },
  {
    id: "consulting",
    domainNumber: "04",
    title: "Technical Strategy & Code Audits",
    tagline: "The code you ship matters less than the decisions you can live with.",
    businessValue: {
      headline: "Rigorous Architecture Audits & Strategic Code Reviews",
      description:
        "Expose silent performance regressions, security vulnerabilities, and architectural liabilities before scaling or raising capital. Gain a prioritized, pragmatic roadmap that protects engineering velocity.",
      primaryMetric: {
        value: "100%",
        label: "ACTIONABLE REMEDIATION ROADMAP",
        context: "Prioritized implementation backlog separating critical vulnerabilities from future debts",
      },
      turnaround: "3–5 DAYS TURNAROUND",
      miniStack: "TypeScript · PostgreSQL · Docker · Turborepo",
      coreDeliverables: [
        {
          title: "Deep Performance & Latency Profiling",
          timeline: "Days 1–2",
          deliverable:
            "Flamegraph analysis isolating slow database queries, N+1 ORM bottlenecks, and unindexed joins.",
        },
        {
          title: "Security & Vulnerability Assessment",
          timeline: "Days 2–3",
          deliverable:
            "Exhaustive verification of authentication boundaries, token handling, third-party packages, and injection vectors.",
        },
        {
          title: "Executive Findings & Prioritized Playbook",
          timeline: "Days 4–5",
          deliverable:
            "C-suite executive findings report and engineering-ready Jira backlog with concrete code fix snippets.",
        },
      ],
    },
    thesis: {
      problemStatement:
        "Fast-moving startups accumulate hidden technical debt, slow database queries, and architectural bottlenecks that threaten growth right as user adoption spikes.",
      architecturalSolution:
        "We conduct exhaustive 3–5 day technical audits, identifying latency regressions via flamegraphs, verifying security boundaries, and delivering a prioritized, actionable refactoring roadmap.",
      philosophyQuote:
        "A great audit doesn't just point out flaws; it gives founders a clear path forward that protects velocity.",
    },
    schematic: {
      title: "Comprehensive Audit & Remediation Funnel",
      nodes: [
        {
          index: "01",
          name: "Profiling & Flamegraphs",
          description: "Isolating slow database queries and render bottlenecks.",
          telemetry: "Trace: Deep Profiling",
        },
        {
          index: "02",
          name: "Vulnerability & Auth Scan",
          description: "Verifying JWT handling, RBAC permissions, and API boundaries.",
          telemetry: "Security: Checked",
        },
        {
          index: "03",
          name: "Architecture Topology",
          description: "Evaluating dependency coupling and data flow clarity.",
          telemetry: "Topology: Mapped",
        },
        {
          index: "04",
          name: "Prioritized Action Plan",
          description: "Phased remediation roadmap with sprint estimates.",
          telemetry: "Plan: Actionable",
        },
      ],
    },
    sprintPhases: [
      {
        phase: "Phase 1: Codebase Walkthrough & Profiling",
        timeline: "Days 1 – 2",
        deliverables: [
          "Static analysis and automated security vulnerability scan",
          "Database query profiling and slow-transaction flamegraph analysis",
          "Architecture topology diagram identifying coupling hotspots",
        ],
      },
      {
        phase: "Phase 2: Deep-Dive Analysis & AI Integration Review",
        timeline: "Days 3 – 4",
        deliverables: [
          "Full-stack performance bottleneck breakdown with line-by-line remedies",
          "AI workflow feasibility and cost-per-inference projection",
          "Security audit covering authentication, CORS, and data validation",
        ],
      },
      {
        phase: "Phase 3: Executive Delivery & Remediation Roadmap",
        timeline: "Day 5",
        deliverables: [
          "Executive summary slide deck for founders and engineering leadership",
          "Prioritized engineering backlog organized into 3 remediation sprints",
          "1-hour live debrief and technical Q&A session with your team",
        ],
      },
    ],
    handoverArtifacts: [
      "Executive Summary & Technical Debt Matrix document",
      "Database query optimization and indexing plan",
      "Performance flamegraph breakdown with specific line-by-line remedies",
      "Prioritized engineering backlog for internal developers",
      "1-hour recorded executive debrief and architecture consultation session",
    ],
    proofProjects: [
      {
        title: "Production Architecture Consulting",
        description:
          "Systematic code audits, agentic evaluation harnesses, and performance tuning for founders and scale-ups.",
        source: "https://github.com/Hamza-Codez",
      },
    ],
    technologies: [
      "Performance Profiling",
      "Query Optimization",
      "Security Auditing",
      "Code Refactoring",
      "Architecture Reviews",
      "Flamegraphs",
    ],
  },
];

export const scopeTiers: ScopeTier[] = [
  {
    id: "sprint-mvp",
    name: "Sprint MVP Build",
    tagline: "Rapid validation: high-craft prototype built for initial users and investors.",
    baseTimeline: "2 – 3 Weeks",
    sprintCount: 2,
    idealFor: "Early-stage founders validating a new product idea with real market velocity.",
    includedDeliverables: [
      "Core application architecture (Next.js / FastAPI)",
      "Essential user flows and reactive interface",
      "Basic database schema & authentication",
      "Automated deployment to cloud provider",
    ],
  },
  {
    id: "production-platform",
    name: "Production Platform",
    tagline: "End-to-end scalable application engineered for scale, reliability, and security.",
    baseTimeline: "4 – 6 Weeks",
    sprintCount: 4,
    idealFor: "Funded startups or businesses migrating legacy software to modern architecture.",
    includedDeliverables: [
      "Full-lifecycle web application with ACID database schema",
      "Autonomous agent or RAG retrieval engine integration",
      "Payment gateway, webhooks, and subscription management",
      "Automated CI/CD pipelines and production telemetry",
      "Post-deployment warranty and monitoring support",
    ],
  },
  {
    id: "architecture-overhaul",
    name: "Design System & UI Overhaul",
    tagline: "World-class front-end elevation, tokenized design systems, and tactile motion.",
    baseTimeline: "2 – 4 Weeks",
    sprintCount: 3,
    idealFor: "Teams needing an elite landing page, dashboard redesign, or design system.",
    includedDeliverables: [
      "Mathematical design token system (light & dark mode)",
      "Accessible React component library with WCAG AAA contrast",
      "60fps GPU-accelerated micro-interactions & smooth scrolling",
      "Complete performance optimization pass (sub-second FCP)",
    ],
  },
  {
    id: "advisory-retainer",
    name: "Architecture Audit & Advisory",
    tagline: "Targeted technical audit, bottleneck removal, and strategic roadmapping.",
    baseTimeline: "1 – 2 Weeks",
    sprintCount: 1,
    idealFor: "Founders preparing for scale or teams resolving mysterious performance issues.",
    includedDeliverables: [
      "Deep codebase profiling and flamegraph bottleneck identification",
      "Database query optimization and indexing plan",
      "Security vulnerability and auth verification",
      "Prioritized remediation backlog and executive debrief",
    ],
  },
];

export const scopeAddons: ScopeAddon[] = [
  {
    id: "mcp-agent",
    name: "Model Context Protocol (MCP) Server",
    domainId: "ai-systems",
    timelineImpact: "+4 to 6 Days",
    deliverableAddition: "Custom autonomous MCP server for external tool execution & APIs",
  },
  {
    id: "eval-harness",
    name: "Automated LLM Eval Suite",
    domainId: "ai-systems",
    timelineImpact: "+3 to 5 Days",
    deliverableAddition: "Regression evaluation harness with 200+ test scenarios",
  },
  {
    id: "distributed-cache",
    name: "Redis Caching & Rate Limiting",
    domainId: "full-stack",
    timelineImpact: "+2 to 3 Days",
    deliverableAddition: "High-throughput Redis cache layer and IP-based rate limiting",
  },
  {
    id: "motion-suite",
    name: "Custom Motion & Canvas Effects",
    domainId: "ui-ux",
    timelineImpact: "+3 to 4 Days",
    deliverableAddition: "Bespoke GPU-accelerated canvas/SVG motion suite with reduced-motion gates",
  },
];

export const engagementProtocols: EngagementProtocol[] = [
  {
    iconName: "FileCheck2",
    title: "100% IP & Code Ownership",
    sla: "Day 1 Complete Transfer",
    description:
      "All repositories, infrastructure configs, schemas, and assets belong exclusively to you from the moment they are written.",
    pledge: "Zero vendor lock-in. Full access to raw repositories and documentation.",
  },
  {
    iconName: "Clock",
    title: "Direct Asynchronous Cadence",
    sla: "<24h Response Guarantee",
    description:
      "Direct communication with the engineer actually building your system. No agency middlemen, account managers, or lost messages.",
    pledge: "Regular sprint demo videos, transparent issue tracking, and rapid turnaround.",
  },
  {
    iconName: "ShieldCheck",
    title: "Zero Technical Debt Policy",
    sla: "Strict Lint & Type Hygiene",
    description:
      "Every module is end-to-end typed, thoroughly tested, and documented so your internal team can maintain and scale it effortlessly.",
    pledge: "Zero quick hacks. Clean architecture designed for year two.",
  },
  {
    iconName: "Zap",
    title: "Milestone-Driven Transparency",
    sla: "Continuous Previews",
    description:
      "Engagements are structured around concrete deliverable milestones with continuous preview deployments. You test working software every week.",
    pledge: "Zero surprise invoices. Transparent, fixed-scope milestone delivery.",
  },
];

export const clientFAQs: ClientFAQ[] = [
  {
    id: "faq-1",
    category: "Engagement & Sprints",
    question: "How do sprints and deliverables work in practice?",
    answer:
      "Engagements are organized into focused 1-to-2 week sprints. At the beginning of each sprint, we agree upon concrete milestone deliverables. You receive continuous preview deployments and an asynchronous video walkthrough at each checkpoint. You approve working software before moving to the next phase.",
  },
  {
    id: "faq-2",
    category: "Engagement & Sprints",
    question: "Can we start with a small prototype before committing to a full platform?",
    answer:
      "Absolutely. Many founders begin with a Sprint MVP (2–3 weeks) or an Architecture Audit (1 week). This establishes mutual trust, validates technical feasibility, and produces immediate value before scaling the engagement.",
  },
  {
    id: "faq-3",
    category: "Technical Stack",
    question: "Do you only work with Next.js and Python, or can you adapt to our stack?",
    answer:
      "While my primary specialization is modern TypeScript (Next.js, React) and Python (FastAPI, OpenAI Agents SDK), the underlying architectural principles—state machines, relational schemas, caching, and clean APIs—apply universally. I regularly work with Supabase, PostgreSQL, Docker, and Node.js ecosystems.",
  },
  {
    id: "faq-4",
    category: "Technical Stack",
    question: "How do you ensure AI agents don't hallucinate or execute dangerous actions?",
    answer:
      "We never allow LLMs unconstrained autonomy. Instead, models are bound to guardrails-controlled agentic workflows (OpenAI Agents SDK) where tool calls must pass strict schema validation gates (Zod/Pydantic) before executing any side-effects. Sensitive operations require human-in-the-loop confirmation, and automated evaluation suites benchmark model behavior across hundreds of test cases.",
  },
  {
    id: "faq-5",
    category: "Billing & IP",
    question: "Who owns the code and intellectual property produced during development?",
    answer:
      "You do—completely and permanently. 100% of the source code, design assets, schemas, evaluation datasets, and deployment configurations belong to your company from the moment they are written.",
  },
  {
    id: "faq-6",
    category: "Billing & IP",
    question: "How are payments and milestone invoices structured?",
    answer:
      "Engagements typically follow a milestone schedule tied to demonstrable software delivery (e.g., 50% deposit upon kickoff, 50% upon final acceptance and handover; or sprint-by-sprint payments for longer builds). There are zero hidden fees or surprise hourly invoices.",
  },
  {
    id: "faq-7",
    category: "Post-Launch",
    question: "What happens after the project is deployed?",
    answer:
      "Every project handover includes a comprehensive walkthrough document, architectural diagram, and recorded video onboarding. Furthermore, all production packages include a 14-to-30 day warranty window for bug fixes, performance monitoring, and handover support.",
  },
  {
    id: "faq-8",
    category: "Post-Launch",
    question: "Do you offer ongoing advisory or maintenance retainers?",
    answer:
      "Yes. For clients requiring ongoing strategic guidance, model evaluation reviews, or periodic feature sprints, I offer flexible monthly advisory and engineering retainers.",
  },
];

