# Presentation Theme & Typography Spec (`pptc.md`)

## 1. Color Palette (Strict 3-Token Matte System)

| Role | Name | Hex / Value | Usage |
| --- | --- | --- | --- |
| **Primary Dark Canvas** | Void Black | `#0A0A0B` | Main slide background, dark surfaces |
| **Deep Recessed Surface** | Pure Jet Black | `#060608` / `#000000` | Slide cards, KPI boxes, stage containers |
| **Secondary Dark Surface** | Carbon Slate | `#121316` | Subtle elevated panels & input blocks |
| **Primary Text / Light Canvas** | Pure White | `#FFFFFF` | Primary headings, body text, light slide canvas |
| **Muted Metadata** | Neutral Gray | `#8A8A8E` | Secondary captions, subtle metadata |
| **Single Signal Accent** | Vermilion | `#E63216` | Key metrics, active indicators, eyebrows, CTAs (max 15% of slide area) |
| **Metallic Red Accent** | Anodized Crimson | `#6E0E04 → #D92B14 → #630C03` | Optional brushed metallic red highlight bands |
| **Structural Hairline (Dark)** | Subtle Light Rule | `rgba(255, 255, 255, 0.14)` | `1px` borders, dividers, grid rules on dark slides |
| **Structural Hairline (Light)** | Subtle Dark Rule | `rgba(10, 10, 11, 0.14)` | `1px` borders, dividers, grid rules on white slides |

### Visual Rules
- **Geometry**: Strict `0px` sharp corners (`2px` max on small buttons). No rounded pill clouds or bubbly cards.
- **Depth**: Flat matte plane contrast + `1px` hairline borders only. No multi-color gradients, no neon scatter, no emojis, no decorative clip-art icons.
- **Aspect Ratio**: `16:9` widescreen (`1920 × 1080px`).

---

## 2. Typography (Strict 3-Role Font System)

> **Ban `serif` fonts** (no serif typefaces anywhere).

| Role | Typeface | Weights | Case & Tracking | Line Height | Usage |
| --- | --- | --- | --- | --- | --- |
| **Role A — Display & Headings** | **Space Grotesk** | `700` (Bold) – `800` (ExtraBold) | Uppercase, `-0.035em` tight tracking | `0.92 – 1.02` | Slide titles (`40–56pt`), section headers (`24–32pt`), stage titles (`16–20pt`) |
| **Role B — Editorial & Technical Prose** | **Geist** *(fallback: Inter)* | `400` (Regular) – `500` (Medium) | Sentence case, `0em` normal tracking | `1.50 – 1.55` | Descriptions, business outcomes, deliverables (`14–16pt`, max `45ch` line width) |
| **Role C — Coordinates, Labels & KPIs** | **Geist Mono** *(fallback: JetBrains Mono)* | `500` (Medium) – `700` (Bold) | Uppercase, `+0.08em – +0.12em` wide tracking, tabular numerals | `1.0 – 1.2` | Eyebrows (`DOMAIN 01 · ENTERPRISE AI`), slide counters (`SLIDE 01 / 04`), stack strings (`Python · OpenAI SDK · MCP`), large KPI numbers (`60%`) |

---

## 3. Slide-by-Slide Content (4 Slides)

### Slide 01 — AI Systems & Agentic Engineering
- **Eyebrow**: `DOMAIN 01 · ENTERPRISE AI`
- **Delivery Badge**: `2–3 WEEKS DELIVERY`
- **Title**: `AI SYSTEMS & AGENTIC ENGINEERING.`
- **Subtitle**: `Autonomous Digital Employees & Intelligent Workflows`
- **Business Outcome**: Eliminate manual operational overhead and repetitive support triage with deterministic, bounded AI agents that read company policies, query internal databases, and safely execute workflows without hallucinations.
- **Primary KPI**: `60%` — `OPERATIONAL OVERHEAD CUT` *(Autonomous resolution of tier-1 workflows under 2.5s)*
- **Stack**: `Python · OpenAI Agents SDK · Model Context Protocol · Fastify`
- **Delivery Package**:
  1. `Week 1 · STAGE 01` — **Autonomous Agent Workflow Engine**: Production state machine with explicit validation gates, zero-hallucination guardrails, and persistent conversation context.
  2. `Week 2 · STAGE 02` — **CRM, Database & Tool Integration**: Secure Model Context Protocol (MCP) servers bridging your proprietary APIs, SQL databases, and internal tools.
  3. `Week 3 · STAGE 03` — **Regression Evals & Production Handover**: Automated LLM-as-a-judge evaluation harness, real-time observability telemetry dashboard, and complete deployment runbooks.

---

### Slide 02 — Scalable Full-Stack & Distributed Architecture
- **Eyebrow**: `DOMAIN 02 · SYSTEMS ARCHITECTURE`
- **Delivery Badge**: `3–5 WEEKS DELIVERY`
- **Title**: `SCALABLE FULL-STACK & DISTRIBUTED ARCHITECTURE.`
- **Subtitle**: `High-Performance Full-Stack Platforms Built for Scale`
- **Business Outcome**: Launch resilient web platforms engineered for speed, high transaction volume, and zero technical debt. Built to sustain real traffic surges without painful mid-flight rewrites.
- **Primary KPI**: `99.98%` — `VERIFIED SYSTEM RELIABILITY` *(Sub-100ms global edge response times with concurrent streaming)*
- **Stack**: `Next.js 16 · React 19 · TypeScript · PostgreSQL`
- **Delivery Package**:
  1. `Weeks 1–2 · STAGE 01` — **Server-First Core Application**: Edge-rendered Next.js 16 architecture with end-to-end type safety, optimistic UI updates, and zero client bundle bloat.
  2. `Weeks 3–4 · STAGE 02` — **Database & Authentication Architecture**: Optimized PostgreSQL relational schema with automated migrations, session handling, and enterprise RBAC security gates.
  3. `Week 5 · STAGE 03` — **Payment Systems & Cloud Cutover**: Stripe webhook integrations, Redis distributed caching for hot queries, automated CI/CD, and zero-downtime cutover.

---

### Slide 03 — High-Craft UI/UX & Motion Design Systems
- **Eyebrow**: `DOMAIN 03 · DESIGN ENGINEERING`
- **Delivery Badge**: `2–3 WEEKS DELIVERY`
- **Title**: `HIGH-CRAFT UI/UX & MOTION DESIGN SYSTEMS.`
- **Subtitle**: `Class-A Digital Product Craft & Cohesive Design Systems`
- **Business Outcome**: Transform complex product capabilities into intuitive, tactile interfaces that elevate brand authority, prevent customer churn, and allow engineering teams to ship features 3x faster.
- **Primary KPI**: `3.2x` — `SHIPPING VELOCITY MULTIPLIER` *(Single source of truth linking Figma tokens directly to production code)*
- **Stack**: `Tailwind CSS · Radix UI · Framer Motion · Figma`
- **Delivery Package**:
  1. `Week 1 · STAGE 01` — **Mathematical Design Token Cadence**: Tokenized color system with WCAG AAA accessibility, mathematical typography scale, and 4/8px spatial cadence.
  2. `Week 2 · STAGE 02` — **Accessible Production Component Suite**: Modular React component kit with full keyboard navigation, screen-reader compliance, and zero layout shift.
  3. `Week 3 · STAGE 03` — **60fps Micro-Interactions & Storybook**: Hardware-accelerated Framer Motion interactions, reduced-motion fallbacks, and comprehensive token documentation.

---

### Slide 04 — Technical Strategy & Code Audits
- **Eyebrow**: `DOMAIN 04 · TECHNICAL STRATEGY`
- **Delivery Badge**: `3–5 DAYS TURNAROUND`
- **Title**: `TECHNICAL STRATEGY & CODE AUDITS.`
- **Subtitle**: `Rigorous Architecture Audits & Strategic Code Reviews`
- **Business Outcome**: Expose silent performance regressions, security vulnerabilities, and architectural liabilities before scaling or raising capital. Gain a prioritized, pragmatic roadmap that protects engineering velocity.
- **Primary KPI**: `100%` — `ACTIONABLE REMEDIATION ROADMAP` *(Prioritized implementation backlog separating critical vulnerabilities from future debts)*
- **Stack**: `TypeScript · PostgreSQL · Docker · Turborepo`
- **Delivery Package**:
  1. `Days 1–2 · STAGE 01` — **Deep Performance & Latency Profiling**: Flamegraph analysis isolating slow database queries, N+1 ORM bottlenecks, and unindexed joins.
  2. `Days 2–3 · STAGE 02` — **Security & Vulnerability Assessment**: Exhaustive verification of authentication boundaries, token handling, third-party packages, and injection vectors.
  3. `Days 4–5 · STAGE 03` — **Executive Findings & Prioritized Playbook**: C-suite executive findings report and engineering-ready Jira backlog with concrete code fix snippets.
