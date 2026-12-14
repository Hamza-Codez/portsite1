# Phase 0: Research & Architecture Decisions

**Feature**: Portfolio Route Optimization & Precision Design System  
**Spec Reference**: `specs/001-optimize-routes-and-design/spec.md`  
**Status**: Resolved & Ratified  

---

## 1. Route Consolidation & The "Thin-Route" Elimination

### Context
The initial codebase featured 12 standalone route folders. Several pages (`/skills`, `/credentials`, `/education`, `/process`) were "thin wrappers" that merely rendered an isolated section with `pt-24 pb-12` padding, leaving the user with an empty viewport containing only 2–3 cards.

### Decision
Consolidate the sitemap into **5 Master Destination Hubs** + **Canonical Anchor Interception**:
1. **`/` (The Master Canvas)**: Comprehensive high-conversion narrative for first-time visitors.
2. **`/services` (Client Offerings & Advisory)**: Dedicated client packaging, scopes, deliverables, and booking workflow.
3. **`/projects` (The Deep Showcase & Archive)**: Full 11-project catalog with category filtering and live preview windows.
4. **`/about` (The Master Biographical & Foundations Hub)**: Consolidates the Triad Manifesto, the Pre-Med empirical origin story, university coursework, 11 verified credentials, and technical capabilities in one rich narrative.
5. **`/writing` & `/writing/[slug]` (Editorial & Perspectives)**: Technical essays, post-mortems, and system architectures.

Legacy URLs (`/skills`, `/credentials`, `/education`, `/process`) will be permanently mapped or redirected to their respective canonical sections within `/about` or homepage anchors.

### Rationale
- Eliminates hollow viewports and broken user journeys.
- Significantly boosts organic search ranking and semantic clarity by consolidating related content into authoritative pillar pages.
- Reduces duplicate maintenance overhead between homepage sections and sub-page wrappers.

### Alternatives Considered
- **Keep 12 Separate Micro-Routes**: Rejected. Visitors experience jarring, empty layouts when clicking nav links on desktop and mobile.
- **Pure Single-Page Application (SPA) with Hash-Only Navigation**: Rejected. Prevents deep-linking, breaks social share previews for specific topics (like articles or services), and harms SEO discovery.

---

## 2. Design Token System & Precision Card Unification

### Context
Components previously utilized 5 competing card paradigms:
- `SciFiCardPrecise`: Dual-nested 45° polygon chamfers.
- `HexCardPrecise`: Honeycomb polygon clip paths with hard black/zinc shadows.
- `BubbleCard`: Cursor-following inverting lens.
- `Screw` panels: Industrial hardware aesthetic with metallic screws.
- Raw glass cards with hardcoded hex colors (`#fcfcfc`, `#0c0d10`, `text-black/70`).

### Decision
Standardize on a **Unified Precision Surface Token System** utilizing Next.js / Tailwind CSS v4 `@theme` tokens:
- Backgrounds: `var(--bg-0)` (canvas base) and `var(--bg-1)` (elevated surface).
- Inks: `var(--ink)` (primary foreground) and `var(--muted)` (secondary tone).
- Structure: `var(--border)` (hairline trace) and `var(--surface)` (glass scrim).
- Card Primitives: Reconcile card wrappers to use consistent `rounded-xl`, semantic theme variables, and purposeful clip-path variants (`editorial` vs `technical-chamfer`), eliminating hardcoded hex codes.

### Rationale
- Guarantees 100% WCAG AAA contrast compliance across light (`#F3F4F6`) and dark (`#0B0C0E`) modes.
- Prevents visual dissonance where adjacent sections appear authored by different teams.
- Drastically simplifies CSS bundle weight and maintenance.

### Alternatives Considered
- **Adopting a Generic UI Component Library (e.g., Shadcn/ui or Radix default)**: Rejected. Destroys the bespoke, futuristic editorial identity of Hamza Ahmad's personal brand.
- **Pure Utility Inline Hex Colors**: Rejected. Leads to maintenance nightmare when updating theme variables or contrast ratios.

---

## 3. High-Performance Interactive Project Curation

### Context
11 projects were rendered in a single, unfilterable desktop sticky stack spanning ~9 full viewport heights.

### Decision
Implement **Reactive Category Filtering** across both desktop and mobile layouts:
- Categories: `All (11)`, `Full-Stack (4)`, `Frontend (5)`, `Academic (2)`.
- Synchronized active counter badges that update instantly.
- Desktop: Filtered sticky card stack with smooth CSS transitions.
- Mobile: Touch scroll-snap carousel syncing with category state.

### Rationale
- Technical leads and founders can locate relevant case studies within 1 click.
- Significantly shortens scrolling fatigue while maintaining the signature macOS window-chrome visual immersion.

### Alternatives Considered
- **Standard Flat 3-Column Grid**: Evaluated as a potential view toggle, but sticky stacking preserves unique craftsmanship for the default showcase.

---

## 4. Editorial Writing & Thought Leadership Engine

### Context
No dedicated writing infrastructure existed in the codebase. Perspectives were confined to short bullet points in the About section.

### Decision
Deploy an in-memory, strongly typed Markdown/Content module (`lib/articles.ts`) coupled with Next.js App Router Static Site Generation (`generateStaticParams`):
- Category Tracks: `AI Systems`, `Full-Stack`, `UI/UX Craft`, `Perspectives`.
- Key Features: Read time estimates, publication dates, responsive typography, code highlighting, and author attribution footers.

### Rationale
- Zero database latency or external CMS failure points.
- 100% static HTML generation at build time for instant page loads globally.
- Clean separation of editorial prose from layout presentation.

### Alternatives Considered
- **Headless CMS (Sanity / Contentful)**: Rejected. Introduces unnecessary API keys, network waterfalls, and potential cold-start latency for a curated portfolio.

