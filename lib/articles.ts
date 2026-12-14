import type { TechnicalArticle } from "./types";

export type Article = TechnicalArticle;

export const articles: TechnicalArticle[] = [
  {
    slug: "illusion-of-agency",
    title: "The Illusion of Agency: Why 90% of AI Agents Fail in Production",
    subtitle: "Moving beyond naive prompt loops to deterministic state machines and schema evaluation.",
    publishedAt: "November 2025",
    readingTime: "5 min read",
    track: "AI Systems",
    tags: ["Agentic AI", "OpenAI Agents SDK", "MCP", "LLM Evals"],
    summary:
      "Most demo-ready AI agents fail when confronted with real users and messy APIs. Here is why unconstrained autonomous loops fail, and how state machines with validation gates keep agents honest.",
    takeaways: [
      "Unconstrained ReAct loops compound hallucination error rates exponentially with each turn.",
      "Schema-first validation (Zod/Pydantic) must precede any database write or side-effect.",
      "Treat LLMs as probabilistic compute modules within an otherwise deterministic state graph.",
      "Evals are not optional: continuous benchmark suites (LLM-as-a-judge) provide honest signals."
    ],
    callout: {
      type: "insight",
      title: "Production Architecture Principle",
      text: "Real agency requires deterministic rollback boundaries. Never allow an LLM free rein over mutating APIs without an explicit, reversible transaction gate."
    },
    codeSnippet: {
      language: "typescript",
      filename: "eval-gate.ts",
      code: `// Deterministic State Machine Validation Gate
export async function validateAgentTransition(
  intent: AgentActionIntent,
  schema: ZodSchema<StorefrontMutation>
): Promise<ExecutionGateResult> {
  const parsed = schema.safeParse(intent.payload);
  if (!parsed.success) {
    return { status: "REJECTED", error: parsed.error.format() };
  }
  // Enforce idempotency key check before dispatch
  return await verifyIdempotencyKey(intent.idempotencyToken);
}`
    },
    content: [
      "In the whirlwind of excitement surrounding LLMs, building an 'AI Agent' that writes a poem or searches Google is a trivial afternoon demo. But deploying an agentic worker that reads live storefront policies, interacts with SQL databases, and processes refund logic is a completely different discipline.",
      "The fundamental flaw in 90% of failed agent implementations is unconstrained autonomy: developers trust the model to plan its own trajectory, execute arbitrary tools, and determine when its job is finished in a single unvalidated loop.",
      "When we built Aperture—an AI digital employee for storefronts—we learned that real agency requires deterministic guardrails. You do not give an LLM free rein over side-effects. You constrain it to a typed state machine with explicit rollback capabilities.",
      "By utilizing structured outputs (Zod/Pydantic schemas) and Model Context Protocol (MCP) servers, tools are strictly typed. Before any database write or customer-facing action is executed, a validation layer verifies parameter integrity against business rules.",
      "The future of AI engineering is not about prompt trickery; it is about building rigorous evaluation harnesses (LLM-as-a-judge, SWE-bench suites) that treat models as powerful but probabilistic compute nodes within an otherwise deterministic system."
    ]
  },
  {
    slug: "reactive-ux-without-state-libraries",
    title: "Why We Don't Need Another State Library: Building Reactive UX with URL and Local Storage",
    subtitle: "Architectural lessons from Essentify+: Zero-dependency reactivity that outperforms heavy bundles.",
    publishedAt: "October 2025",
    readingTime: "4 min read",
    track: "UI/UX Craft",
    tags: ["Frontend", "State Architecture", "Performance", "TypeScript"],
    summary:
      "Modern web development often drowns in state management libraries for tasks that native web standards handle with superior durability and zero bundle overhead.",
    takeaways: [
      "URL search params provide native deep-linking, back/forward history, and shareable states.",
      "Custom EventTarget dispatchers enable cross-component reactivity in under 50 lines.",
      "Zero bundle overhead means faster First Contentful Paint and zero dependency churn.",
      "Native browser primitives outlast popular client state frameworks by decades."
    ],
    callout: {
      type: "finding",
      title: "Bundle Reduction Finding",
      text: "Eliminating heavy observable state stores trimmed 34kB off client bundles while restoring instant back-button navigation across all filter states."
    },
    codeSnippet: {
      language: "typescript",
      filename: "useUrlState.ts",
      code: `// Lightweight URL Search Param State Hook
export function useUrlFilter<T extends string>(key: string, fallback: T) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const setFilter = (next: T) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, next);
    router.replace(\`?\${params.toString()}\`, { scroll: false });
  };

  return [searchParams.get(key) as T ?? fallback, setFilter] as const;
}`
    },
    content: [
      "Every year brings a new client-side state library promising to solve the exact problems solved by the previous three. Yet, the most resilient, shareable, and maintainable state store has been built into web browsers since the 1990s: the URL query string and local storage.",
      "When building Essentify+, a local-first productivity engine, I imposed a strict constraint: zero external state management dependencies. No Redux, no Zustand, no complex observable machinery.",
      "By anchoring application view state to URL search parameters, users gain deep-linking, browser history navigation (back/forward buttons just work), and bookmarkable filters for free.",
      "For persistent offline data, combining the Web Storage API with custom EventTarget dispatchers provides synchronous local reads and reactive cross-tab synchronization with under 50 lines of strongly typed code.",
      "Before installing another 30kB state package, ask yourself: Can the URL own this view state? Can Web Storage own this persistence? The answer is almost always yes."
    ]
  },
  {
    slug: "anatomy-to-algorithms",
    title: "From Anatomy to Algorithms: How Empirical Biology Shaped My Software Thinking",
    subtitle: "Why an empirical pre-medical foundation became my secret weapon in systems architecture.",
    publishedAt: "September 2025",
    readingTime: "6 min read",
    track: "Perspectives",
    tags: ["Philosophy", "Career Journey", "Systems Thinking", "Empiricism"],
    summary:
      "How scientific controls, diagnosis differential trees, and cellular metabolic networks directly translate to distributed system debugging and AI evaluations.",
    takeaways: [
      "Differential diagnosis methodology isolates root causes faster than trial-and-error debugging.",
      "Biological homeostasis mirrors distributed backpressure and auto-throttling algorithms.",
      "Empirical discipline rejects speculative assumptions: 'Surprise is a defect.'",
      "Rigorous experimental controls prevent confounding variables in performance telemetry."
    ],
    callout: {
      type: "note",
      title: "Systems Axiom",
      text: "In medicine, treating symptoms without isolating the underlying etiology is malpractice. In distributed architecture, adding cache layers to mask un-indexed queries is the exact same mistake."
    },
    content: [
      "Before writing my first line of C++ or designing a relational schema, my academic world was governed by organic chemistry, anatomical physiology, and cellular biology. When I made the pivotal decision to transition into Computer Science, many considered it a complete departure. It wasn't.",
      "In biological sciences, you are taught that organisms are complex open systems that maintain equilibrium (homeostasis) through continuous feedback loops. If an organ system experiences failure, you never guess—you run diagnostics, form differential hypotheses, and isolate variables.",
      "When you look at modern distributed software—microservices communicating through asynchronous message queues, rate-limiters acting as cell membranes, and telemetry dashboards operating as circulatory monitors—the parallels are profound.",
      "More importantly, empirical biology instilled in me a healthy skepticism of claims without proof. In software, this translates directly to our engineering manifesto: 'Surprise is a defect.' Don't speculate why a service latency spiked—profile the flamegraph. Don't assume an agent won't hallucinate—benchmark it against 500 edge cases.",
      "Technology stacks change every three years. The habit of testing a claim before trusting it is permanent."
    ]
  },
  {
    slug: "nextjs-app-router-mental-model",
    title: "Next.js App Router in 2026: The Clean Mental Model for Streaming & Server Actions",
    subtitle: "A practical guide to eliminating client bundle bloat and structuring high-performance web products.",
    publishedAt: "August 2025",
    readingTime: "5 min read",
    track: "Full-Stack",
    tags: ["Next.js 16", "React 19", "Server Actions", "Turbopack"],
    summary:
      "Understanding React Server Components as an edge compute pipeline rather than a templating engine. How to structure apps for instantaneous first paints.",
    takeaways: [
      "Keep server data trees decoupled from interactive client leaf nodes.",
      "Streaming React 19 Suspense boundaries guarantee sub-300ms First Contentful Paint.",
      "Server Actions eliminate ad-hoc API boilerplate while maintaining end-to-end type safety.",
      "Turbopack compiles routes on demand, enabling frictionless iteration."
    ],
    callout: {
      type: "insight",
      title: "RSC Architecture Model",
      text: "The server is the primary compute and security perimeter; the client is merely an interactive display membrane. Heavy parsers and credentials should never cross the network barrier."
    },
    codeSnippet: {
      language: "typescript",
      filename: "stream-action.ts",
      code: `// React 19 Server Action with Optimistic Response
"use server";

export async function transmitInquiryAction(prevState: ActionState, formData: FormData) {
  const raw = Object.fromEntries(formData);
  const validated = InquirySchema.safeParse(raw);
  
  if (!validated.success) {
    return { status: "ERROR", issues: validated.error.issues };
  }
  
  await edgeQueue.publish("inquiries", validated.data);
  return { status: "SUCCESS", timestamp: Date.now() };
}`
    },
    content: [
      "The transition to the Next.js App Router represented one of the most significant paradigm shifts in modern frontend engineering. For many developers, the friction came not from the APIs themselves, but from clinging to outdated mental models.",
      "In the old Pages router, every page was treated as a client-side bundle that happened to be pre-rendered on the server. In the App Router, the server is the primary execution runtime, and the client is merely an interactive leaf node.",
      "When architecting scalable applications, we separate data-fetching trees from interactive controls. By keeping data fetching in Server Components, database credentials, complex transformations, and heavy parsing libraries never reach the user's browser bundle.",
      "Turbopack and React 19's concurrent primitives allow us to stream UI components as chunks resolve, driving First Contentful Paint (FCP) below 300ms even on constrained mobile networks.",
      "When you design for year two, simplicity wins: keep client components small and tactile, push business logic to the server, and let the edge do the heavy lifting."
    ]
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getAdjacentArticles(slug: string): { prev?: Article; next?: Article } {
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? articles[index - 1] : undefined,
    next: index < articles.length - 1 ? articles[index + 1] : undefined,
  };
}
