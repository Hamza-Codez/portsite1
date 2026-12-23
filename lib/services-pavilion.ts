import type {
  ScopeTier,
  ScopeAddon,
  EngagementProtocol,
  ClientFAQ,
} from "@/lib/types";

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
    title: "100% IP Ownership",
    sla: "Day 1 Transfer",
    description:
      "All repos, schemas, and assets belong exclusively to you from the first commit.",
    pledge: "Zero lock-in. Full repository & doc handover.",
  },
  {
    iconName: "Clock",
    title: "Direct Async Cadence",
    sla: "<24h Response",
    description:
      "Direct access to the engineer building your system. No agency middlemen.",
    pledge: "Sprint demo videos, clear tracking, fast turnaround.",
  },
  {
    iconName: "ShieldCheck",
    title: "Zero Tech Debt",
    sla: "Strict Hygiene",
    description:
      "End-to-end typed, tested, and documented so your team scales cleanly.",
    pledge: "Zero shortcuts. Architecture engineered for year two.",
  },
  {
    iconName: "Zap",
    title: "Milestone Previews",
    sla: "Weekly Builds",
    description:
      "Fixed milestones with continuous live preview links you test every week.",
    pledge: "Fixed-scope delivery. Zero surprise invoices.",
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
