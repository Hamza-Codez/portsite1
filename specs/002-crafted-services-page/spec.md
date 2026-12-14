# Feature Specification: Crafted Services & Solutions Pavilion

**Feature Branch**: `002-crafted-services-page`  
**Created**: 2026-11-10  
**Status**: Draft  
**Input**: User description: "I want you To pan out a crafted services page rather then this small bunch of cards. Note keep services section in home page as it is but for explicit page there need for huge craftsman art"

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Founder & Client Comprehensive Solution Exploration (Priority: P1)

A prospective startup founder or enterprise client lands on `/services` seeking to hire Hamza for a mission-critical software initiative. Rather than encountering a duplicate of the brief homepage card switcher, they experience an expansive, high-craft editorial exhibition detailing the four core engineering domains in depth: AI Systems & Agentic Engineering, Scalable Full-Stack Architecture, High-Craft UI/UX Design Systems, and Technical Strategy & Architecture Audits. Each domain unfolds into a dedicated pavilion featuring core philosophy, technical diagrams, milestone-by-milestone deliverable breakdowns, and direct links to proven production systems.

**Why this priority**: Directly drives high-value client conversions and demonstrates architectural authority far beyond a generic freelance listing.

**Independent Test**: Navigate to `/services`, scroll through the full exhibition, inspect each domain pavilion's deep-dive breakdown (deliverables, timelines, and proof points), and click an inquiry trigger to initiate a scoped conversation.

**Acceptance Scenarios**:
1. **Given** a user navigates to `/services`, **When** the page loads, **Then** they see a dedicated destination header and a comprehensive narrative exhibition rather than a compact tab switcher.
2. **Given** a user inspects any of the 4 domain pavilions, **When** reviewing the domain, **Then** they can view the domain thesis, concrete handover artifacts, typical duration, ideal client archetype, and referenced project proof points.
3. **Given** the homepage (`/`) is viewed, **When** scrolling to the services section, **Then** the existing concise interactive bento switcher remains preserved and fully functional without disruption.

---

### User Story 2 - Interactive Project Scope & Timeline Estimator (Priority: P2)

A prospective client with a specific project idea wants to understand what an engagement would look like before reaching out. They interact with an on-page architectural scope configurator: selecting their project archetype (e.g., Autonomous Agent Integration, Full-Stack SaaS MVP, Design System Overhaul, Codebase Audit), desired velocity/timeline, and required integrations. The system dynamically presents a customized scope manifest, expected sprint phases, and pre-populates their inquiry transmission.

**Why this priority**: Eliminates ambiguity for clients, provides instant value and transparency, and pre-qualifies incoming inquiries with structured project context.

**Independent Test**: Select a service archetype and scope parameters in the interactive configurator, verify that sprint phases and deliverables update reactively, and click "Submit Inquiry" to verify that the contact transmission channel receives the structured manifest.

**Acceptance Scenarios**:
1. **Given** a user interacts with the scope configurator, **When** they select an engagement archetype and parameters, **Then** the estimated duration, sprint breakdown, and artifact list update in real time.
2. **Given** a configured scope manifest, **When** the user clicks the inquiry call-to-action, **Then** they are guided to transmission with their customized scope parameters attached.

---

### User Story 3 - Engineering Lead & Due-Diligence Rigor Inspection (Priority: P3)

A VP of Engineering or technical evaluator reviews the services page to assess whether Hamza possesses the operational maturity and engineering discipline required for complex enterprise initiatives. They inspect detailed sections on Engagement Hygiene & Protocols (asynchronous status cadence, test-driven validation standards, continuous preview deployments, zero technical debt guarantee) and Transparent Investment Frameworks with comprehensive client FAQs.

**Why this priority**: Technical stakeholders need operational assurance and proof of professional software hygiene before approving high-value technical contracts.

**Independent Test**: Review the Engagement Hygiene matrix and FAQ accordion to confirm all operational policies (IP ownership, communication SLA, post-handover warranty, revision protocol) are clearly addressed.

**Acceptance Scenarios**:
1. **Given** a technical evaluator reviews the engagement protocols, **When** reading the standards, **Then** they see documented SLAs for communication (<24h), code ownership (100% client-owned), testing coverage, and deployment telemetry.
2. **Given** a user explores the FAQ section, **When** selecting a common question (e.g., timeline flexibility, stack adaptability, handover support), **Then** detailed answers expand smoothly without layout distortion.

---

### Edge Cases

- **Mobile Viewport Constraints**: How does an expansive, diagram-heavy pavilion render on small mobile screens without horizontal clipping or unreadable text? All diagrams and timeline strips must reflow into vertical sequential cards with responsive touch ergonomics.
- **Deep-linking directly to a Domain Pavilion**: When a visitor enters `/services#ai-systems` or `/services#full-stack`, the viewport smoothly scrolls and highlights the specific pavilion with clear visual focus.
- **No JS / Reduced Motion Settings**: When a visitor has motion reduction enabled, visual transitions (reveals, layout morphs) resolve immediately to their terminal state without blocking access to content.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST preserve the existing concise bento switcher on the homepage (`/`) completely untouched.
- **FR-002**: The explicit `/services` destination page MUST render an expansive, dedicated architectural exhibition rather than duplicating the homepage component.
- **FR-003**: System MUST provide comprehensive pavilions for all 4 primary domains:
  1. *AI Systems & Agentic Engineering*
  2. *Scalable Full-Stack Architecture*
  3. *High-Craft UI/UX & Motion Design Systems*
  4. *Technical Strategy & Code Audits*
- **FR-004**: Each domain pavilion MUST include:
  - An architectural thesis explaining why standard approaches fail and how this approach succeeds.
  - A visual architectural schematic or process loop.
  - A structured handover artifact checklist (source code, schemas, eval suites, docs).
  - Typical engagement timeline and ideal client profile.
  - Verifiable case study links connecting the service offering to real portfolio projects.
- **FR-005**: System MUST provide an interactive Solution Scope Configurator allowing clients to model their project parameters (domain, scope complexity, timeline) and generate a transparent estimate.
- **FR-006**: System MUST bridge the configured scope from the estimator directly into the contact transmission channels (Email subject / WhatsApp text).
- **FR-007**: System MUST present an Engagement Hygiene & Operational Standards section covering communication SLAs, IP ownership, sprint rhythm, and post-delivery guarantees.
- **FR-008**: System MUST provide an interactive FAQ addressing common client questions regarding engagement models, payment milestones, tech stack adaptability, and handover support.
- **FR-009**: The page MUST support direct anchor deep-linking (`#ai-systems`, `#full-stack`, `#ui-ux`, `#consulting`, `#estimator`).

---

### Key Entities

- **DomainPavilion**: Comprehensive specification of a commercial capability domain, containing thesis, architectural loop visual, deliverables list, timeline expectations, target archetype, and proof points.
- **ScopeConfiguration**: Client-selected project parameters, including service track, complexity tier, target duration, and generated deliverables manifest.
- **EngagementProtocol**: Explicit operational rule governing client communication, milestone check-ins, testing hygiene, and intellectual property ownership.
- **FAQItem**: Client question and comprehensive advisory answer categorized by engagement phase.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Content density and depth on `/services` increases significantly, providing at least 3x more architectural and deliverable context per domain compared to the homepage card overview.
- **SC-002**: Visitors can explore any domain's complete deliverable checklist and typical timeline within 15 seconds of landing on the page.
- **SC-003**: The interactive scope estimator allows a prospective client to configure a tailored project scope in under 60 seconds with 0 layout shift.
- **SC-004**: 100% of case study links within domain pavilions navigate directly to verified projects or live demonstrations.
- **SC-005**: The explicit `/services` page achieves 100% static compilation (`○ Static`) during production builds with sub-second page transition speeds.

---

## Assumptions

- The homepage (`/`) services bento switcher remains the primary quick-scanning summary, while `/services` serves as the authoritative, deep-dive destination.
- Pricing remains value- and scope-driven (milestone-based) rather than fixed hourly rates, aligning with executive engineering craftsmanship.
- Client inquiries generated from `/services` leverage the existing direct communication channels (email and WhatsApp) without requiring a third-party backend database.

