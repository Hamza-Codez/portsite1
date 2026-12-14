# Feature Specification: Project Case Study Exhibition Hub

**Feature Branch**: `006-project-case-studies`

**Created**: 2026-11-13

**Status**: Draft

**Input**: User description: "next — Execute Feature 006 from PRD §7 (Dynamically Curated Sections: Monument, Editorial Split, Full Bleed, Technical Exhibit, Compact Archive) and PRD §8 (Project Content Strategy & Case Study Exhibition Hub at /projects/[slug] with 7-part architectural breakdown: Brief, Objective, Architecture, Craft, Challenge, Result, Evidence)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Inspecting In-Depth Technical Case Studies (Priority: P1) 🎯 MVP

As an engineering leader, hiring manager, or technical client, I want to click into dedicated case study routes (`/projects/[slug]`) to inspect deep technical breakdowns—including the problem brief, objective, system architecture, craft decisions, engineering challenges, measurable results, and verified code repositories—so that I can verify authentic technical competence far beyond superficial preview screenshots.

**Why this priority**: Technical recruiters and clients require verifiable proof of problem-solving rigor, architectural decision-making, and production results.

**Independent Test**: Can be tested independently by navigating to `/projects/aperture` (or any verified project slug) and verifying that all 7 architectural case study sections (The Brief, Objective, Architecture, Craft, Challenge, Result, Evidence) render with verified data and functional repository/live links.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to `/projects/[slug]` for any published project, **When** the page renders, **Then** the page displays a monumental exhibit header followed by all 7 canonical sections: 01 The Brief, 02 The Objective, 03 The Architecture, 04 The Craft, 05 The Challenge, 06 The Result, and 07 The Evidence.
2. **Given** a visitor reaches section 03 (The Architecture) and 05 (The Challenge), **When** reviewing system design, **Then** the technical narrative details component boundaries, data flow, and trade-offs rather than generic promotional copy.
3. **Given** a visitor reaches section 07 (The Evidence), **When** interacting with destination buttons, **Then** functional external links direct to the verified GitHub repository or active live deployment.

---

### User Story 2 - Browsing Curated Presentation Archetypes in the Work Gallery (Priority: P2)

As a visitor exploring the portfolio's work gallery (`/projects` and homepage Scene III), I want to see projects presented through varied, intentional editorial archetypes (Monument, Editorial Split, Full Bleed, Technical Exhibit, Compact Archive) based on their technical nature rather than an ordinary uniform grid so that browsing feels like an engaging, curated architectural exhibition.

**Why this priority**: Uniform card grids create visual fatigue and fail to distinguish flagship full-stack systems from technical tools or academic foundations per Constitution Principle 1.4.

**Independent Test**: Can be tested independently by visiting `/projects` and observing distinct visual presentation patterns adapted to each project's editorial weight.

**Acceptance Scenarios**:

1. **Given** a visitor views the flagship featured project (e.g., Aperture or StockEase), **When** rendered in the gallery, **Then** it receives the Monument presentation with expansive visual framing, strong typographic hierarchy, and direct case study access.
2. **Given** a visitor reviews full-stack or architecture-focused projects (e.g., Climate Tracker or Japan Business Directory), **When** rendered in the gallery, **Then** they appear in Editorial Split or Technical Exhibit compositions highlighting engineering challenges and data flow.
3. **Given** a visitor filters projects by category, **When** switching filters, **Then** the layout adapts gracefully with clear category counts without broken pagination.

---

### User Story 3 - Navigating Between Case Studies & Dispatching Scope Inquiries (Priority: P3)

As a technical evaluator who has completed reading one case study, I want an adjacent exhibition navigation rail to seamlessly advance to the next or previous project, or directly dispatch an architectural scope inquiry so that I can continue evaluating projects or immediately initiate collaboration without returning to the main menu.

**Why this priority**: Smooth inter-project navigation preserves immersion and converts evaluator interest into direct communication.

**Independent Test**: Can be tested independently by navigating through the bottom exhibition rail on a case study page to advance to the next project, and verifying that the consultation CTA opens the contact dispatch with the current project pre-selected.

**Acceptance Scenarios**:

1. **Given** a visitor reaches the end of a project case study, **When** viewing the exhibition rail, **Then** next and previous project cards provide title, category, and direct one-click navigation.
2. **Given** a visitor clicks the "Discuss This Architecture" CTA on a case study page, **When** navigated to the contact section, **Then** the inquiry context is pre-populated with the referenced project domain.

---

### Edge Cases

- **Non-Existent Project Slugs**: When a visitor attempts to access `/projects/unknown-slug`, the system must render an architecturally styled 404 page with direct links back to the curated gallery.
- **Projects Without Public Deployments**: When an academic or infrastructure project has no active public deployment, section 07 (The Evidence) must clearly state "Verified Academic / Internal Build" with direct repository links and avoid misleading dead buttons.
- **Mobile Viewport Diagrams**: When viewing technical architecture schematics on narrow screens (down to 320px), text and diagram components must stack cleanly or scroll horizontally with visual affordances without clipping.
- **Deep Anchor Linking**: When an external link targets a specific case study section (e.g., `/projects/aperture#architecture`), the viewport must smoothly align to that specific section with proper offset.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST provide dedicated dynamic case study routes at `/projects/[slug]` for all verified portfolio projects.
- **FR-002**: Every project case study MUST implement the canonical 7-part architectural structure: 01 The Brief, 02 The Objective, 03 The Architecture, 04 The Craft, 05 The Challenge, 06 The Result, and 07 The Evidence.
- **FR-003**: The project gallery MUST support five distinct presentation archetypes per PRD §7: Monument (featured flagship), Editorial Split (balanced visual and technical text), Full Bleed (visually immersive application), Technical Exhibit (system architecture focus), and Compact Archive (streamlined record).
- **FR-004**: Each project record MUST maintain structured editorial metadata: slug, title, category, priority, presentation archetype, timeframe, tech stack, brief, objective, architecture, craft, challenge, result, source URL, live URL, and preview image.
- **FR-005**: All candidate projects verified in `PRD.md` (Aperture, Japan Business Directory, StockEase, Climate Tracker, Essentify+, Flavourz, JoyCart, Global Mart, FrenzyFlix, Farm@UAF) MUST be registered with authentic factual technical content.
- **FR-006**: Each case study page MUST feature an adjacent project exhibition rail enabling sequential forward and backward traversal through the curated portfolio.
- **FR-007**: Each case study page MUST provide a direct architectural consultation CTA that routes to `/contact` or `/#contact` with the project domain pre-selected.
- **FR-008**: All project routes MUST satisfy WCAG 2.1 AA accessibility standards (minimum 4.5:1 text contrast, accessible touch targets, and alt text for all diagrams and previews).
- **FR-009**: The dynamic project routes MUST be statically generated at build time (`generateStaticParams`) ensuring sub-second global delivery.

### Key Entities *(include if feature involves data)*

- **ProjectCaseStudy**: Represents the comprehensive technical record for a project, containing slug, title, category, priority, presentation archetype, timeframe, tech stack list, seven structured narrative chapters (brief, objective, architecture, craft, challenge, result, evidence), source URL, live URL, and preview image assets.
- **ArchitectureComponent**: Represents a subsystem or module in the architecture section, containing component name, role, technology, and connection to other subsystems.
- **EngineeringChallenge**: Represents a technical hurdle overcome during implementation, containing problem statement, alternative approaches considered, adopted resolution, and verifiable outcome.
- **PresentationArchetype**: An enumeration of the five curated layout templates (`monument`, `editorial-split`, `full-bleed`, `technical-exhibit`, `compact-archive`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A technical evaluator can review all 7 sections of any project case study in under 60 seconds with clear visual hierarchy and legible typography.
- **SC-002**: 100% of published project case studies provide direct, working links to source repositories or live deployments.
- **SC-003**: 100% of dynamic project routes (`/projects/[slug]`) compile statically via `generateStaticParams` with zero build or hydration errors.
- **SC-004**: All text elements across all case study pages achieve a minimum contrast ratio of 4.5:1 against their underlying surfaces in both light and dark themes.
- **SC-005**: Gallery layouts on `/projects` utilize all five presentation archetypes appropriately, eliminating uniform card grid fatigue.

## Assumptions

- Factual technical data will be sourced directly from `lib/profile.ts`, `lib/portfolio-data.ts`, and `PRD.md` without inventing fictitious statistics or false claims of independent audit.
- No unit testing suites or mock testing ceremonies will be generated, adhering strictly to Constitution v1.1.0 Article X. Verification is performed via static type and compilation verification (`npm run build`) and browser viewport inspection.
- The project case studies reuse the Atelier design tokens (`--atelier-obsidian`, `--atelier-marble`, `--atelier-gold`, `--atelier-aegean`, `--atelier-chalk`) and the natural stone slab styling with solid black inner elements established in Feature 005.

