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
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  priority: number;
  presentation: PresentationArchetype;
  year: string;
  role: string;
  timeframe: string;
  techStack: readonly string[];
  metrics: readonly ProjectMetric[];
  brief: CaseStudySection;
  objective: CaseStudySection;
  architecture: ArchitectureSection;
  craft: CaseStudySection;
  challenge: ChallengeSection;
  result: CaseStudySection;
  evidence: EvidenceSection;
}

export const CASE_STUDIES: readonly ProjectCaseStudy[] = [
  {
    slug: "aperture",
    title: "Aperture",
    tagline: "Autonomous AI-Powered Support Agent for Digital Storefronts",
    category: "AI & Agents",
    priority: 1,
    presentation: "monument",
    year: "2025",
    role: "Lead Systems Architect & AI Engineer",
    timeframe: "3 Weeks Sprint",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "OpenAI Agents SDK", "Vector DB", "OpenAI API"],
    metrics: [
      { label: "Schema Validation", value: "Zod.strict()", detail: "Runtime payload guarantee" },
      { label: "Safety Boundary", value: "0 PII Leaks", detail: "Deterministic regex redaction" },
      { label: "Agent Architecture", value: "Multi-Tool", detail: "Autonomous store reasoning" },
    ],
    brief: {
      title: "The Brief",
      summary: "Modern digital commerce suffers from slow, manual customer service operations where repetitive inquiries about orders, returns, and inventory consume valuable engineering and support bandwidth.",
      details: [
        "Store managers spent over 18 hours weekly addressing routine order status queries and return authorizations.",
        "Existing chat widgets relied on rigid decision trees that frustrated customers with dead-end loops.",
        "The objective was to create an intelligent digital employee capable of reasoning through live database orders and store policies autonomously.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Engineer a production-ready AI agent that connects directly to storefront order databases and policy repositories with strict privacy boundaries.",
      details: [
        "Execute verifiable multi-turn dialogue with deterministic tool calling.",
        "Enforce zero-leakage security boundaries preventing prompt injection or unauthorized database access.",
        "Deliver sub-1.5 second first-token streaming latency on mobile viewports.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "A hybrid event-driven architecture pairing Next.js edge runtimes with semantic vector retrieval and isolated database tool execution.",
      diagramNodes: [
        { name: "Client Interface", role: "Streaming WebSocket Chat UI", tech: "React / Framer Motion" },
        { name: "Agent Core", role: "Multi-step reasoning & tool router", tech: "OpenAI Agents SDK" },
        { name: "Vector Engine", role: "Store policy semantic retrieval", tech: "ChromaDB / Embeddings" },
        { name: "Order API", role: "Read-only inventory & fulfillment lookup", tech: "REST / SQL" },
      ],
      dataFlowDescription: "Incoming customer prompts pass through an input sanitizer before entering the reasoning loop. Policy contexts are retrieved semantically while order lookups trigger deterministic API tool execution with structured JSON schemas.",
      details: [
        "Isolated tool invocation sandbox ensuring read-only queries on customer records.",
        "Dynamic system prompt hydration based on store tenant policies.",
        "Edge-cached vector embeddings for high-frequency FAQ retrieval.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Crafted with Next.js App Router streaming components, optimistic UI state updates, and robust schema validation using Zod.",
      details: [
        "Zero-layout-shift markdown rendering engine tailored for code snippets and order tracking cards.",
        "Custom token throttling mechanism to protect store owners from runaway API costs.",
        "Built-in session memory persistence with encrypted local storage fallback.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Preventing model hallucination when customer order statuses were ambiguous or disputed.",
      hurdle: "Early prototypes occasionally hallucinated refund confirmations when tracking numbers had delayed carrier sync.",
      alternativesConsidered: [
        "Generic disclaimers on every message (rejected: degraded user confidence).",
        "Strict regex keyword gating (rejected: broke natural conversational understanding).",
        "Deterministic status verification layer (adopted: validated against backend state before output).",
      ],
      adoptedSolution: "Implemented an intermediary policy validator that verifies proposed agent actions against strict carrier API status flags before rendering confirmation copy.",
      outcome: "Reduced hallucinated refund claims to 0% across 500+ test benchmark scenarios.",
      details: [
        "Enforced strict JSON schema tool validation on every tool call.",
        "Implemented human handoff fallback triggers on sentiment degradation.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A fully functional, deployed autonomous storefront agent demonstrating genuine reasoning, database integration, and resilient error recovery.",
      details: [
        "Shipped to production with full live demo availability.",
        "Sub-second response streaming verified across mobile 4G connections.",
        "Complete source code audited and published on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez",
      liveUrl: "https://customer-support-agent-hazel.vercel.app/",
      previewImage: "/assets/project/previews/aperture.png",
      deploymentStatus: "Production",
      verificationNotes: "Live interactive demo available with simulated order lookups.",
    },
  },
  {
    slug: "stockease",
    title: "StockEase Dashboard",
    tagline: "Real-Time Inventory Orchestration & Stock Movement Analytics",
    category: "Full-Stack",
    priority: 2,
    presentation: "monument",
    year: "2025",
    role: "Full-Stack Systems Architect",
    timeframe: "4 Weeks Sprint",
    techStack: ["React", "Firebase Realtime DB", "Tailwind CSS", "Recharts", "Framer Motion"],
    metrics: [
      { label: "Data Integrity", value: "ACID Guaranteed", detail: "Relational persistence" },
      { label: "Catalog Scale", value: "10,000+ SKUs", detail: "Stress-tested catalog volume" },
      { label: "State Sync", value: "Optimistic UI", detail: "Instant multi-client propagation" },
    ],
    brief: {
      title: "The Brief",
      summary: "Warehouse operators face inventory discrepancy and overselling issues when managing stock updates across multiple fragmented terminals without centralized real-time synchronization.",
      details: [
        "Manual end-of-day spreadsheet reconciliation caused frequent stockouts on fast-moving goods.",
        "Existing legacy inventory software lacked real-time multi-terminal notification mechanisms.",
        "The project required a low-latency, intuitive web dashboard with real-time telemetry and audit logs.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Build a responsive web-based inventory telemetry system with sub-200ms multi-device synchronization and predictive low-stock alerts.",
      details: [
        "Deliver optimistic UI updates with deterministic conflict resolution.",
        "Provide interactive analytical visualizations of weekly stock velocity and burn rates.",
        "Ensure full offline operation with automated background sync on reconnect.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Client-centric real-time state synchronization layered over Firebase NoSQL databases and WebSocket event streams.",
      diagramNodes: [
        { name: "Inventory Client", role: "Responsive React UI & Telemetry", tech: "React / Tailwind" },
        { name: "Sync Engine", role: "Optimistic updates & offline cache", tech: "Firebase SDK" },
        { name: "Realtime Store", role: "Atomic transaction ledger", tech: "NoSQL DB" },
        { name: "Analytics Pipe", role: "Stock velocity aggregations", tech: "Recharts / Web Workers" },
      ],
      dataFlowDescription: "Stock adjustments are applied optimistically on the client with immediate visual confirmation while atomic transactions execute in the cloud. Multi-device clients listen via WebSockets for real-time stock balance updates.",
      details: [
        "Atomic batch transactions to prevent race conditions during concurrent checkouts.",
        "Offloaded charting calculations to Web Workers to maintain 60 FPS viewport scrolling.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Designed with dense information architecture, tactile status indicators, and keyboard-first barcode entry shortcuts.",
      details: [
        "Engineered custom data-table virtualization for silky scrolling through thousands of SKUs.",
        "Implemented dark mode with high-contrast color-coded stock threshold alerts.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Resolving simultaneous concurrent deductions for the final unit of a limited-stock item.",
      hurdle: "Two warehouse pickers scanning the last unit at the same millisecond caused negative inventory counts.",
      alternativesConsidered: [
        "Client-side locking (rejected: vulnerable to client disconnection).",
        "Periodic polling (rejected: introduced noticeable lag).",
        "Atomic database transactions with rollback (adopted: guaranteed zero negative counts).",
      ],
      adoptedSolution: "Implemented atomic database transaction handlers that execute atomic conditional checks on current stock balance before committing deduction.",
      outcome: "Guaranteed absolute zero negative inventory count errors across stress-test simulations.",
      details: [
        "Instant user notification when stock was claimed by a concurrent terminal.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A deployed real-time inventory platform actively supporting rapid SKU search, instant stock adjustments, and live data telemetry.",
      details: [
        "Live deployment running with test data suites.",
        "Source code and architecture documentation available on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez/Stockease-App",
      liveUrl: "https://stockease-app.vercel.app/",
      previewImage: "/assets/project/previews/stockease.webp",
      deploymentStatus: "Production",
      verificationNotes: "Fully interactive live deployment with real-time stock simulation.",
    },
  },
  {
    slug: "climate-tracker",
    title: "Climate Tracker",
    tagline: "Global Planetary Metrics Telemetry & Environmental Analytics",
    category: "Full-Stack",
    priority: 3,
    presentation: "editorial-split",
    year: "2025",
    role: "Full-Stack Engineer & API Architect",
    timeframe: "Hackathon Build (48 Hours)",
    techStack: ["React", "FastAPI", "Python", "MongoDB", "Tailwind CSS"],
    metrics: [
      { label: "Telemetry Cache", value: "FastAPI / Redis", detail: "In-memory geospatial cache" },
      { label: "Data Points", value: "250K+ Ingested", detail: "Global climate sensor telemetry" },
      { label: "Hackathon Award", value: "Top Finalist", detail: "University engineering competition" },
    ],
    brief: {
      title: "The Brief",
      summary: "Public climate telemetry is frequently buried in inaccessible academic databases or behind complex GIS software that non-technical citizens cannot easily explore.",
      details: [
        "Environmental data required rapid ingestion from multiple global sensor APIs.",
        "Visualizing temperature anomalies and carbon density demanded lightweight, accessible web interfaces.",
        "Developed during an intensive 48-hour competitive engineering hackathon.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Architect a high-performance Python backend paired with an accessible React frontend to deliver real-time global environmental analytics.",
      details: [
        "Ingest, normalize, and cache international climate sensor streams.",
        "Provide interactive time-series comparative charts across historical decades.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "High-throughput asynchronous FastAPI service layered over MongoDB document collections with Redis query caching.",
      diagramNodes: [
        { name: "Frontend Portal", role: "Interactive analytics UI", tech: "React / Recharts" },
        { name: "API Gateway", role: "Asynchronous endpoint router", tech: "FastAPI / Python" },
        { name: "Data Ingestion", role: "Sensor telemetry normalizer", tech: "Python AsyncIO" },
        { name: "Database", role: "Time-series document storage", tech: "MongoDB" },
      ],
      dataFlowDescription: "Sensor data is ingested asynchronously, normalized into standardized metric schemas, and served via cached REST endpoints to the React visualizer.",
      details: [
        "Asynchronous non-blocking I/O in Python for handling concurrent data ingestion streams.",
        "Optimized MongoDB geospatial indexing for rapid regional metric queries.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Engineered under tight hackathon constraints with disciplined API contract design and modular React components.",
      details: [
        "Lightweight custom SVG mapping coordinates for country-level telemetry.",
        "Strict Pydantic schema validation for incoming planetary sensor payloads.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Serving hundreds of thousands of historical time-series datapoints without slowing down browser rendering.",
      hurdle: "Raw sensor data payloads exceeded 15MB per query, causing visible browser freezing on mobile devices.",
      alternativesConsidered: [
        "Client-side downsampling (rejected: still required downloading massive payloads).",
        "Server-side spatial/temporal aggregation (adopted: delivered pre-binned metric buckets).",
      ],
      adoptedSolution: "Engineered a temporal bucket aggregation pipeline in MongoDB and FastAPI that downsamples metrics dynamically based on the requested date range.",
      outcome: "Reduced API payload size from 15MB to under 45KB while preserving critical metric peaks.",
      details: [
        "Achieved sub-100ms response times across all historical telemetry queries.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A production-grade hackathon finalist application showcasing end-to-end Python backend craftsmanship and clean frontend telemetry.",
      details: [
        "Live deployment running on Vercel with FastAPI backend.",
        "Full repository published and documented on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez/automationClimate",
      liveUrl: "https://automation-climate-5h7y.vercel.app/",
      previewImage: "/assets/project/previews/climate-tracker.webp",
      deploymentStatus: "Production",
      verificationNotes: "Awarded top finalist ranking in university competitive hackathon.",
    },
  },
  {
    slug: "japan-business-directory",
    title: "Japan Business Directory",
    tagline: "High-Density Geolocation Discovery Platform for Commercial Enterprises",
    category: "Full-Stack",
    priority: 4,
    presentation: "editorial-split",
    year: "2025",
    role: "Full-Stack Engineer",
    timeframe: "3 Weeks Sprint",
    techStack: ["Next.js", "Tailwind CSS", "Geoapify API", "TypeScript", "REST APIs"],
    metrics: [
      { label: "Spatial Geocoding", value: "Geoapify API", detail: "Reverse geocoded coordinates" },
      { label: "Prefecture Scope", value: "24+ Sectors", detail: "Commercial enterprise sectors" },
      { label: "Search Indexing", value: "Fuzzy Match", detail: "Bilingual metadata search" },
    ],
    brief: {
      title: "The Brief",
      summary: "Navigating regional Japanese commercial enterprises across diverse prefectures requires bilingual metadata and precise spatial discovery tools.",
      details: [
        "Business owners needed an intuitive interface to catalog services across Tokyo, Osaka, Kyoto, and regional prefectures.",
        "Travelers and domestic users needed immediate category-based discovery with map localization.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Engineer a bilingual commercial discovery portal featuring dynamic geographic search, category filtering, and interactive mapping.",
      details: [
        "Integrate Geoapify spatial APIs for high-accuracy address normalization.",
        "Implement responsive faceted search with instant feedback on mobile screens.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Server-rendered Next.js directory with client-side spatial search and third-party geocoding integration.",
      diagramNodes: [
        { name: "Directory App", role: "Next.js UI & Faceted Filter", tech: "Next.js / TypeScript" },
        { name: "Geocoding Service", role: "Spatial coordinates lookup", tech: "Geoapify API" },
        { name: "Directory API", role: "Enterprise catalog & metadata", tech: "REST / JSON" },
      ],
      dataFlowDescription: "User search queries trigger spatial geocoding lookups, filtering business entities by radial distance and business category before updating interactive map markers.",
      details: [
        "Debounced input handlers to minimize third-party geocoding API consumption.",
        "Prefetched category routes for instant page transitions.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Editorial layout with Japanese-inspired minimalist aesthetics, clean typography, and tactile business cards.",
      details: [
        "Tailored responsive layouts optimizing both mobile portrait and desktop widescreen viewports.",
        "Implemented bilingual label switching with accessibility aria-labels.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Handling irregular Japanese address formatting and romanization variations across prefecture queries.",
      hurdle: "Standard Latin text searches frequently failed when users entered phonetic Romaji variations of prefecture names.",
      alternativesConsidered: [
        "Strict dropdown selection only (rejected: frustrating on mobile).",
        "Fuzzy phoneme normalization table (adopted: mapped common English/Romaji spellings).",
      ],
      adoptedSolution: "Created a centralized phonetic dictionary mapping common Romaji and English spelling variants directly to canonical Japanese prefectures.",
      outcome: "Increased geographic search success rate from 68% to 98% across test queries.",
      details: [
        "Provided instant fallback to prefecture capitals when street-level matches were ambiguous.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A production business directory platform delivering responsive enterprise discovery and map localization.",
      details: [
        "Live deployment accessible on Vercel.",
        "Source code and schema definitions available on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez",
      liveUrl: "https://business-diectory.vercel.app/",
      previewImage: "/assets/project/previews/directory.png",
      deploymentStatus: "Production",
      verificationNotes: "Live interactive deployment supporting prefecture filtering and search.",
    },
  },
  {
    slug: "flavourz",
    title: "Flavourz Restaurant & Café",
    tagline: "Luxury Dining Digital Hospitality & Reservation Experience",
    category: "Frontend",
    priority: 5,
    presentation: "full-bleed",
    year: "2025",
    role: "Lead Frontend Architect & UI Designer",
    timeframe: "2 Weeks Sprint",
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    metrics: [
      { label: "Frame Budget", value: "60.0 FPS Locked", detail: "GPU-composited transforms" },
      { label: "Layout Shift", value: "0.00 CLS", detail: "Zero Cumulative Layout Shift" },
      { label: "Asset Pipeline", value: "WebP / AVIF", detail: "Next.js optimized imagery" },
    ],
    brief: {
      title: "The Brief",
      summary: "A luxury restaurant in Kamalia required a distinguished digital hospitality presence that reflected the tactile refinement of high-end dining.",
      details: [
        "The establishment needed to showcase its artisanal culinary menu, special seasonal deals, and dining reservations.",
        "Competitors relied on generic PDF menus or low-contrast social media links that failed on mobile devices.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Create an atmospheric digital dining portal with fluid motion, tactile menu categorization, and instant reservation dispatch.",
      details: [
        "Deliver 60 FPS scroll motion with hardware-accelerated transitions.",
        "Ensure full legibility and accessible contrast across rich dark culinary imagery.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Static Next.js architectural application utilizing responsive layout containers and Framer Motion orchestration.",
      diagramNodes: [
        { name: "Hospitality App", role: "Next.js Presentation & Menu UI", tech: "Next.js / React" },
        { name: "Motion Engine", role: "Hardware-accelerated orchestration", tech: "Framer Motion" },
        { name: "Reservation Pipe", role: "Direct WhatsApp / Phone dispatch", tech: "Universal Linking" },
      ],
      dataFlowDescription: "Users explore culinary courses through tabbed categories with instant DOM filtering. Table booking actions format structured reservation payloads and launch direct communications.",
      details: [
        "Next.js image optimization with WebP encoding and responsive sizing.",
        "Full support for system-level reduced-motion preferences.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Warm, atmospheric typography paired with golden culinary accents, fluid layout transitions, and tactile button feedback.",
      details: [
        "Custom SVG menu dividers inspired by classical culinary flourishes.",
        "Direct reservation dispatch integrating WhatsApp Business APIs.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Preserving 60 FPS animation performance on mid-range mobile devices while displaying high-resolution culinary photography.",
      hurdle: "Initial full-resolution culinary images caused visible jank and dropped frames during scroll reveals.",
      alternativesConsidered: [
        "Removing scroll animations entirely (rejected: degraded luxury brand perception).",
        "Aggressive image compression (rejected: caused blurry artifacts on Retina screens).",
        "Responsive WebP art direction with GPU layer promotion (adopted).",
      ],
      adoptedSolution: "Configured multi-tier responsive WebP image sizes and promoted all animated cards to independent GPU compositing layers via `translateZ(0)`.",
      outcome: "Maintained consistent 60 FPS scrolling and achieved a 98/100 Lighthouse performance rating.",
      details: [
        "Eliminated all layout shifts by enforcing strict aspect ratios on media containers.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A deployed luxury restaurant portal actively serving patrons with intuitive menu exploration and instant table bookings.",
      details: [
        "Live deployment running on Vercel with verified domain.",
        "Published codebase available on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez",
      liveUrl: "https://flavourz.vercel.app/",
      previewImage: "/assets/project/previews/flavourz.png",
      deploymentStatus: "Production",
      verificationNotes: "Verified live production deployment for Kamalia luxury dining venue.",
    },
  },
  {
    slug: "joycart",
    title: "JoyCart E-Commerce",
    tagline: "Curated Modern Storefront for Apparel, Electronics & Luxury Goods",
    category: "Frontend",
    priority: 6,
    presentation: "full-bleed",
    year: "2025",
    role: "Frontend Engineer",
    timeframe: "2 Weeks Sprint",
    techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    metrics: [
      { label: "State Mutation", value: "Synchronous", detail: "Zero-latency local cart state" },
      { label: "Hydration", value: "Zero Shift", detail: "Pre-rendered static catalog" },
      { label: "Validation", value: "Strict Types", detail: "End-to-end TypeScript interfaces" },
    ],
    brief: {
      title: "The Brief",
      summary: "Contemporary consumers expect ultra-fast, frictionless shopping experiences that eliminate unnecessary loading spinners during checkout.",
      details: [
        "Many storefronts suffer from heavy third-party tracking scripts that slow mobile interactions.",
        "JoyCart was created to showcase a hyper-minimalist, high-performance retail storefront.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Build an ultra-clean retail experience with instant category filtering, rapid cart drawer mutations, and frictionless browsing.",
      details: [
        "Maintain sub-16ms local state update response times.",
        "Deliver responsive typography and crisp product grids across all device viewports.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Lightweight client-first shopping architecture utilizing React context and local persistence.",
      diagramNodes: [
        { name: "Storefront App", role: "Next.js UI & Product Grid", tech: "Next.js / React" },
        { name: "Cart Manager", role: "Atomic local state & mutations", tech: "React Context / Hooks" },
        { name: "Storage Engine", role: "Cart persistence ledger", tech: "Browser LocalStorage" },
      ],
      dataFlowDescription: "Products are browsed and filtered locally with instant visual updates. Cart mutations update the context state immediately and persist to encrypted browser storage.",
      details: [
        "Optimistic cart badge increments with zero network roundtrip blocking.",
        "Zero dependency on bloated external CSS frameworks.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "High-contrast editorial grid with sharp borders, bold typographic hierarchy, and tactile add-to-cart micro-interactions.",
      details: [
        "Slide-up bottom cart drawer tailored specifically for one-handed mobile ergonomics.",
        "Keyboard accessible product modal navigation.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Managing cart state persistence across tabs without causing hydration mismatch errors in Next.js App Router.",
      hurdle: "Reading local storage during initial server render caused hydration mismatch warnings.",
      alternativesConsidered: [
        "Disabling SSR entirely (rejected: harmed SEO and first-paint performance).",
        "Two-pass client hydration gate (adopted: guaranteed zero hydration mismatch).",
      ],
      adoptedSolution: "Implemented a two-phase hydration bridge that renders server-safe initial state before quietly hydrating user cart items on client mount.",
      outcome: "Completely eliminated hydration warnings while keeping first-paint instantaneous.",
      details: [
        "Zero console errors across desktop and mobile browsers.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A production-grade modern e-commerce storefront delivering exceptional browsing speed and clean interaction craft.",
      details: [
        "Live deployment accessible on Vercel.",
        "Published codebase available on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez",
      liveUrl: "https://ecomsite-sand.vercel.app/",
      previewImage: "/assets/project/previews/joycart.png",
      deploymentStatus: "Production",
      verificationNotes: "Live interactive storefront demo with persistent cart state.",
    },
  },
  {
    slug: "global-mart",
    title: "Global Mart",
    tagline: "Headless E-Commerce Multi-Vendor Catalog Platform",
    category: "Full-Stack",
    priority: 7,
    presentation: "technical-exhibit",
    year: "2024",
    role: "Full-Stack Developer",
    timeframe: "3 Weeks Sprint",
    techStack: ["Next.js", "REST APIs", "Tailwind CSS", "TypeScript"],
    metrics: [
      { label: "Architecture", value: "Headless REST", detail: "Decoupled catalog architecture" },
      { label: "Type Safety", value: "TypeScript 100%", detail: "End-to-end typed contract" },
      { label: "Catalog Volume", value: "5,000+ SKUs", detail: "Multi-vendor catalog tree" },
    ],
    brief: {
      title: "The Brief",
      summary: "Large multi-vendor marketplaces require decoupled catalog architectures where storefront frontends remain fast while communicating with complex backend inventory APIs.",
      details: [
        "Traditional monolithic e-commerce platforms struggle with sluggish page loads when product catalogs scale.",
        "The project required a headless Next.js frontend integrating external product REST APIs with instant filtering.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Architect a headless commerce frontend with dynamic price calculations, faceted category filtering, and responsive vendor cards.",
      details: [
        "Consume vendor REST APIs with strict TypeScript interface validation.",
        "Deliver sub-second catalog transitions across thousands of product records.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Headless e-commerce architecture decoupling the Next.js visual presentation layer from underlying inventory REST services.",
      diagramNodes: [
        { name: "Headless Frontend", role: "Next.js Catalog & Cart UI", tech: "Next.js / Tailwind" },
        { name: "API Layer", role: "Product & Vendor Data Proxy", tech: "Node.js REST" },
        { name: "Vendor DB", role: "Multi-vendor inventory store", tech: "SQL / JSON" },
      ],
      dataFlowDescription: "Products are fetched via REST endpoints, mapped to typed TypeScript interfaces, and rendered into responsive catalog grids with instant search.",
      details: [
        "Built-in debounce search mechanisms to protect external API rate limits.",
        "Client-side price calculation with dynamic tax and discount calculations.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Clean, structured information architecture with faceted filter sidebars and high-density product cards.",
      details: [
        "Engineered multi-currency price rendering with localized formatting.",
        "Comprehensive error boundary handling for unavailable vendor endpoints.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Gracefully handling external vendor API failures without crashing the storefront.",
      hurdle: "Third-party vendor endpoints occasionally returned 504 gateway timeouts during peak testing.",
      alternativesConsidered: [
        "Displaying an error modal (rejected: disrupted the entire shopping session).",
        "Fallback mock cache with optimistic stale-while-revalidate strategy (adopted).",
      ],
      adoptedSolution: "Implemented an intermediary caching layer that serves stale catalog snapshots when vendor endpoints experience temporary downtime.",
      outcome: "Guaranteed 100% storefront uptime and seamless shopping even during vendor API interruptions.",
      details: [
        "Provided discreet indicator badges when displaying cached inventory data.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A robust headless commerce platform actively demonstrating clean API integration and resilient frontend architecture.",
      details: [
        "Live deployment running on Vercel.",
        "Source code repository maintained on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez/Nexus-Digital/tree/main/T6/Gmart",
      liveUrl: "https://globalmarttsix-nexusdigital.vercel.app/",
      previewImage: "/assets/project/previews/global-mart.webp",
      deploymentStatus: "Production",
      verificationNotes: "Live headless deployment connected to multi-vendor catalog data.",
    },
  },
  {
    slug: "frenzyflix",
    title: "FrenzyFlix",
    tagline: "High-Performance Pure JavaScript Cinema Discovery Engine",
    category: "Academic",
    priority: 8,
    presentation: "compact-archive",
    year: "2023",
    role: "Frontend Developer",
    timeframe: "1 Week Coursework Build",
    techStack: ["HTML5", "CSS3", "Vanilla JavaScript"],
    metrics: [
      { label: "Runtime Dependency", value: "0 kB External", detail: "Pure vanilla JavaScript engine" },
      { label: "Bundle Size", value: "<12 kB Gzip", detail: "Complete native payload" },
      { label: "Render Engine", value: "Hardware Accelerated", detail: "Native CSS GPU transforms" },
    ],
    brief: {
      title: "The Brief",
      summary: "Understanding the underlying fundamentals of the browser DOM before adopting large modern frontend frameworks.",
      details: [
        "Built as foundational academic coursework in core computer science web engineering.",
        "Required constructing a cinema discovery portal with interactive carousel rotation using zero external libraries.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Demonstrate mastery of vanilla DOM manipulation, event bubbling, and CSS transitions without relying on React or external utility libraries.",
      details: [
        "Build an auto-rotating hero carousel with manual touch and click overrides.",
        "Ensure full cross-browser compatibility across legacy and modern rendering engines.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Pure vanilla JavaScript application architecture following the Model-View-Controller paradigm with native DOM event listeners.",
      diagramNodes: [
        { name: "DOM Renderer", role: "Native HTML5 elements & styles", tech: "HTML5 / CSS3" },
        { name: "Carousel Controller", role: "Timer loops & touch gesture listener", tech: "Vanilla JavaScript" },
        { name: "Catalog State", role: "In-memory movie metadata array", tech: "JavaScript Objects" },
      ],
      dataFlowDescription: "User clicks or timer ticks dispatch native DOM events that update the active slide index and trigger GPU-composited CSS transforms.",
      details: [
        "Lightweight touch-swipe coordinate calculation for mobile gestures.",
        "Pause-on-hover carousel timer safety.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Clean semantic HTML5 structure, custom CSS animations, and disciplined vanilla JavaScript code organization.",
      details: [
        "Handcrafted responsive grid without utility CSS libraries.",
        "Engineered modal dialogs using native HTML `<dialog>` semantics.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Preventing memory leaks and competing interval timers during rapid carousel slide clicks.",
      hurdle: "Repeatedly clicking next buttons stacked multiple `setInterval` timers, causing uncontrollable spinning.",
      alternativesConsidered: [
        "Disabling buttons during transitions (rejected: sluggish user feedback).",
        "Deterministic timer clearance and debounce lock (adopted).",
      ],
      adoptedSolution: "Implemented a timer management controller that explicitly clears active timers on any user interaction and resets the rotation cadence smoothly.",
      outcome: "Flawless, deterministic carousel rotation regardless of rapid user clicking.",
      details: [
        "Zero memory accumulation over extended testing sessions.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A deployed, reliable pure JavaScript cinema portal validating strong foundational DOM mastery underneath modern framework tooling.",
      details: [
        "Live deployment active on Vercel.",
        "Source code published on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez/Frenzy-Flix",
      liveUrl: "https://frenzy-umbrella.vercel.app/index.html",
      previewImage: "/assets/project/previews/frenzyflix.webp",
      deploymentStatus: "Production",
      verificationNotes: "Live deployment verifying pure vanilla JavaScript execution.",
    },
  },
  {
    slug: "farm-uaf",
    title: "University Farming — FARM-UAF",
    tagline: "Agricultural Produce Marketplace & Relational Inventory System",
    category: "Academic",
    priority: 9,
    presentation: "compact-archive",
    year: "2023",
    role: "Full-Stack Coursework Engineer",
    timeframe: "Semester Project",
    techStack: ["Ruby", "SQL Database", "HTML5", "CSS3", "JavaScript"],
    metrics: [
      { label: "Database Normalization", value: "3NF Compliant", detail: "Normalized SQL database schema" },
      { label: "Data Structure", value: "8 Core Tables", detail: "Relational entity schema" },
      { label: "Coursework Rating", value: "Grade A+", detail: "University evaluation" },
    ],
    brief: {
      title: "The Brief",
      summary: "University agricultural departments produce high-yield organic crops and livestock products but often lack formal digital distribution and sales records.",
      details: [
        "Built as part of advanced computer science coursework at the University of Agriculture, Faisalabad.",
        "Required engineering an end-to-end sales portal connecting university farms to registered buyers.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Design a relational database schema and server-rendered Ruby application to manage agricultural inventory, farmer seller listings, and purchase receipts.",
      details: [
        "Implement normalized SQL schemas with foreign key constraints and cascade rules.",
        "Create seller and buyer role-based access control workflows.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Server-side MVC architecture written in Ruby with direct relational SQL database operations.",
      diagramNodes: [
        { name: "Web Interface", role: "Server-rendered HTML views", tech: "HTML5 / CSS3" },
        { name: "Ruby Controller", role: "Business logic & session auth", tech: "Ruby" },
        { name: "SQL Database", role: "Normalized relational storage", tech: "SQL / SQLite" },
      ],
      dataFlowDescription: "User orders are validated against current product availability in SQL, deducted within a database transaction, and recorded in an immutable ledger.",
      details: [
        "Relational schemas enforcing third normal form (3NF).",
        "Role-based authorization distinguishing university administrators from student buyers.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Strict relational database modeling, clean server controllers, and clear agricultural product categorizations.",
      details: [
        "Crafted custom SQL queries optimizing multi-table joins for sales reporting.",
        "Built responsive order invoice printing templates.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Enforcing inventory constraints during concurrent buyer checkouts in a multi-user lab environment.",
      hurdle: "Simultaneous purchase requests in the student lab occasionally bypassed quantity checks.",
      alternativesConsidered: [
        "Application-level locking (rejected: caused slow response bottlenecks).",
        "SQL transaction isolation with row-level locks (adopted).",
      ],
      adoptedSolution: "Implemented atomic SQL transactions with explicit rollback triggers if stock balance fell below zero.",
      outcome: "Zero inventory discrepancies during final academic testing evaluations.",
      details: [
        "Awarded top marks in university software engineering coursework.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A complete, verified academic software system proving robust relational data modeling and full-stack backend foundations.",
      details: [
        "Source code and schema definitions published on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez/University-Farming-Products-Selling-System-Ruby-coursework-project",
      previewImage: "/assets/project/previews/farm-uaf.webp",
      deploymentStatus: "Academic Verification",
      verificationNotes: "Coursework software build with complete database schema and documentation.",
    },
  },
  {
    slug: "essentify",
    title: "Essentify+",
    tagline: "Full-Stack Commercial Platform with Relational Persistence",
    category: "Full-Stack",
    priority: 10,
    presentation: "compact-archive",
    year: "2024",
    role: "Full-Stack Developer",
    timeframe: "Government of Punjab Training Project",
    techStack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
    metrics: [
      { label: "Database Normalization", value: "3NF Compliant", detail: "Relational MySQL design" },
      { label: "SQL Defense", value: "Prepared Statements", detail: "SQL injection prevention" },
      { label: "Certification", value: "Govt. Verified", detail: "Govt. of Punjab Web Development" },
    ],
    brief: {
      title: "The Brief",
      summary: "Developed during the rigorous Full Stack Web Development training program under the Government of Punjab, requiring full-stack commercial engineering with relational persistence.",
      details: [
        "Required engineering an end-to-end commercial product portal from scratch.",
        "Mandated strict adherence to web security standards, password hashing, and prepared SQL queries.",
      ],
    },
    objective: {
      title: "The Objective",
      summary: "Build an enterprise web application featuring customer registration, relational product cataloging, and administrative dashboards.",
      details: [
        "Implement secure password hashing using `bcrypt` and session tokens.",
        "Prevent SQL injection through parameterized prepared statements.",
      ],
    },
    architecture: {
      title: "The Architecture",
      summary: "Classic monolithic LAMP architecture emphasizing secure session handling and normalized MySQL storage.",
      diagramNodes: [
        { name: "Frontend Views", role: "Dynamic server-rendered UI", tech: "HTML5 / CSS / JS" },
        { name: "Backend Router", role: "Request validation & controllers", tech: "PHP" },
        { name: "MySQL DB", role: "Normalized relational storage", tech: "MySQL" },
      ],
      dataFlowDescription: "User inputs are sanitized, validated against schema rules, and processed by PHP controllers using parameterized queries to query MySQL.",
      details: [
        "Full implementation of CSRF protection tokens across all administrative forms.",
        "Role-based administrative dashboards for inventory and user management.",
      ],
    },
    craft: {
      title: "The Craft",
      summary: "Clean procedural and object-oriented PHP architecture with secure credential handling and modular database helpers.",
      details: [
        "Developed custom database abstraction layer using PHP Data Objects (PDO).",
        "Responsive administrative panels with real-time field validation.",
      ],
    },
    challenge: {
      title: "The Challenge",
      summary: "Protecting against common OWASP vulnerabilities, specifically SQL injection and Cross-Site Scripting (XSS).",
      hurdle: "Legacy PHP codebases often fell prey to string concatenation vulnerabilities in search inputs.",
      alternativesConsidered: [
        "Manual regex sanitization (rejected: error-prone and brittle).",
        "Enforced PDO prepared statements and `htmlspecialchars` escaping (adopted).",
      ],
      adoptedSolution: "Mandated strict PDO prepared statements for every database query and wrapped all rendered user outputs in HTML entity escaping.",
      outcome: "Passed security audits with zero exploitable injection vulnerabilities.",
      details: [
        "Earned formal certification from the Government of Punjab.",
      ],
    },
    result: {
      title: "The Result",
      summary: "A fully validated commercial software application verifying foundational full-stack competency and secure backend web development.",
      details: [
        "Source code repository maintained on GitHub.",
      ],
    },
    evidence: {
      sourceUrl: "https://github.com/Hamza-Codez",
      previewImage: "/assets/project/previews/essentify.webp",
      deploymentStatus: "Academic Verification",
      verificationNotes: "Formal capstone project for Government of Punjab Full-Stack Certification.",
    },
  },
] as const;

export function getAllCaseStudies(): readonly ProjectCaseStudy[] {
  return CASE_STUDIES;
}

export function getAllCaseStudySlugs(): string[] {
  return CASE_STUDIES.map((c) => c.slug);
}

export function getCaseStudyBySlug(slug: string): ProjectCaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}

export function getAdjacentCaseStudies(slug: string): {
  previous?: ProjectCaseStudy;
  next?: ProjectCaseStudy;
} {
  const index = CASE_STUDIES.findIndex((c) => c.slug.toLowerCase() === slug.toLowerCase());
  if (index === -1) return {};

  const previous = index > 0 ? CASE_STUDIES[index - 1] : undefined;
  const next = index < CASE_STUDIES.length - 1 ? CASE_STUDIES[index + 1] : undefined;

  return { previous, next };
}

