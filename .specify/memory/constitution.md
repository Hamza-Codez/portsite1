<!--
SYNC IMPACT REPORT
==================
Version Change: 1.0.0 → 1.1.0 (Development Strategy & Lean Verification Amendment)
Modified Principles:
  - Principle 10.2: Renamed from "Risk-Based Testing" to "Lean Verification Over Testing Ceremonies". Explicitly forbids unit test suites, mock harnesses, and ritualistic test ceremonies in favor of lean, empirical verification.
  - Principle 10.3: Renamed from "Practical Verification" to "Direct Browser & Compilation Verification". Eliminates automated unit test generation and runner rituals from implementation plans and tasks.
  - Article XIII: Updated Definition of Done to reflect type soundness, build integrity, and direct browser inspection over test ceremony artifacts.
Added Sections / Principles:
  - Principle 9.8 — Strict Single-Feature Sequential Progression: Mandates developing strictly one feature at a time to near-perfection before proceeding to subsequent features.
Removed Sections:
  - References to automated unit test suite generation and test framework dependencies in Article X.
Follow-up TODOs:
  - None. All development strategy and verification governance rules are active and binding.
-->

# The Digital Atelier Constitution
### Architectural Portfolio — Muhammad Hamza Ahmad

**Version:** 1.1.0 | **Ratified:** 2026-11-13 | **Last Amended:** 2026-11-13  
**Development Methodology:** Spec-Driven Development (SDD)  
**Specification Framework:** GitHub Spec Kit  
**Status:** Active and Binding

---

## Preamble

The Digital Atelier is not intended to be a conventional developer portfolio.

It is an architecturally composed digital experience that presents engineering work through visual storytelling, artistic direction, technical craftsmanship and deliberate interaction.

The project combines the visual vocabulary of Greek mythology, Renaissance architecture, Baroque theatrical composition and contemporary digital design.

However, artistic ambition must never compromise usability, accessibility, maintainability, factual accuracy or performance.

This constitution establishes the principles, constraints, engineering standards and development governance that every specification and implementation must follow.

**All project specifications, plans, tasks, code changes and future enhancements MUST comply with this constitution.**

When a proposed feature conflicts with a constitutional principle, the conflict must be identified and resolved before implementation.

---

## Article I — Product Identity and Experience

### Principle 1.1 — Narrative-Driven Experience
The portfolio MUST communicate through a continuous narrative rather than a collection of disconnected website sections.
- Every major section MUST have a defined narrative purpose.
- Each section MUST contribute to the visitor's understanding of the portfolio owner.
- Section sequencing MUST establish a coherent beginning, development and conclusion.
- Transitions MUST preserve the feeling of movement through one connected exhibition.
- Content MUST remain understandable without decorative effects or animation.

The visitor should experience a guided journey, not a conventional sequence of cards and content blocks.

### Principle 1.2 — Architectural Visual Language
The design MUST maintain a coherent combination of classical and contemporary influences.

Approved visual references include:
- Greek mythology and classical symbolism.
- Renaissance geometry and architectural proportion.
- Sculptural forms and marble-inspired surfaces.
- Baroque composition, contrast and dramatic reveals.
- Modern editorial typography.
- Contemporary technical diagrams and digital artefacts.

These references MUST be integrated into one consistent visual language. The implementation MUST NOT become a fantasy-themed website, mythology encyclopedia or random collection of classical illustrations.

### Principle 1.3 — Purposeful Design
Every visual element MUST serve at least one purpose:
1. Communicate information.
2. Establish visual identity.
3. Direct attention.
4. Explain structure.
5. Support navigation.
6. Reveal meaningful content.

Decorative complexity without user or narrative value MUST be avoided.

### Principle 1.4 — No Generic Portfolio Patterns
The implementation MUST avoid defaulting to:
- Repetitive boxed-card grids.
- Generic SaaS dashboard layouts.
- Ordinary straight section boundaries.
- Unnecessary floating panels.
- Random gradient backgrounds.
- Excessive glassmorphism.
- Generic technology icon walls.
- Unmotivated animations.

Reusable components are encouraged, but their visual compositions MUST support the intended editorial and architectural experience.

---

## Article II — User Experience and Navigation

### Principle 2.1 — Synchronized Navigation
The navigation system MUST reflect the visitor's actual location within the application.
- Active routes MUST remain synchronized with application navigation.
- Active homepage chapters MUST correspond to the currently dominant visible section.
- Scroll progress MUST reflect actual page progress.
- Direct section navigation MUST work.
- Browser history MUST remain functional.
- Navigation MUST remain usable on mobile devices.

The application MUST maintain a predictable source of truth for navigation state. Independent and competing scroll-tracking mechanisms MUST NOT be introduced.

### Principle 2.2 — Stable Section Pagination
The chapter pagination system MUST:
- Use stable section identifiers.
- Detect section visibility efficiently.
- Apply deterministic activation rules.
- Prevent active-section flickering.
- Support direct anchor navigation.
- Handle viewport and layout changes.
- Respect reduced-motion preferences.

Pagination MUST communicate position and progress without occupying excessive screen space.

### Principle 2.3 — Organic Section Transitions
Consecutive sections MUST NOT be separated exclusively by ordinary straight horizontal boundaries.

The design system SHOULD use:
- Organic silhouettes.
- Asymmetric curves.
- Elliptical surfaces.
- Layered architectural planes.
- SVG masks.
- Controlled colour fields.
- Sculptural transitions.

Transitions MUST be responsive, reusable and lightweight. Their visual complexity MUST NOT cause clipping, overflow, rendering instability or accessibility problems.

### Principle 2.4 — Usability Over Artistic Complexity
A visitor MUST be able to:
- Understand the professional identity quickly.
- Find selected projects.
- Explore project details.
- Understand technical capabilities.
- Access education and experience information.
- Download the resume.
- Contact the portfolio owner.

No essential information may depend exclusively on hover, animation, scroll position or decorative interaction.

---

## Article III — Content Integrity and Professional Authenticity

### Principle 3.1 — Verified Information Only
The portfolio MUST display factual and supportable professional information.

AI agents MUST NOT fabricate:
- Projects.
- Professional experience.
- Employment titles.
- Client relationships.
- Certificates.
- Testimonials.
- Performance metrics.
- Project outcomes.
- User statistics.
- Production deployments.
- Technical achievements.

When information is unavailable, the implementation MUST use an explicitly identified development placeholder or omit the information. Unverified content MUST NOT be presented as an established fact.

### Principle 3.2 — Evidence-Based Project Presentation
Every published project MUST have an accurate representation of its current state. Project status MUST distinguish between:
- Completed.
- In progress.
- Prototype.
- Archived.

Where available, project presentations SHOULD provide:
- Project description.
- Actual contribution.
- Technologies used.
- Engineering challenges.
- Implementation approach.
- Verified outcomes.
- Repository links.
- Live demonstration links.
- Genuine screenshots.

A project MUST NOT be described as production-ready merely because a deployment exists.

### Principle 3.3 — Professional Clarity
Artistic language MUST NOT obscure professional information. Descriptions MUST remain concise, understandable and technically meaningful.

The portfolio MUST communicate what was built, why it was built and what the portfolio owner actually contributed.

### Principle 3.4 — Dynamic Content Integrity
Dynamic presentation MUST be driven by structured and verified content. The system MUST gracefully handle:
- Missing images.
- Missing descriptions.
- Missing repository links.
- Missing live demonstrations.
- Incomplete case studies.
- Optional project metadata.

Missing information MUST NOT be replaced with arbitrary values.

---

## Article IV — Content Architecture and Curation

### Principle 4.1 — Structured Content
Portfolio content MUST be separated from presentation logic. Projects, credentials, capabilities, experience, profile information and navigation chapters SHOULD be maintained in typed and structured data sources.

Components MUST NOT contain duplicated hardcoded project information.

### Principle 4.2 — Intentional Curation
Content ordering MUST be deterministic and editorially controlled. The system SHOULD support:
- Featured projects.
- Priority ordering.
- Project categories.
- Visibility.
- Project presentation types.
- Project status.
- Publication state.

Random project ordering MUST NOT be used.

### Principle 4.3 — Adaptive Presentation
The presentation system MUST adapt to the available content:
- A single featured project may receive a large editorial composition.
- Multiple featured projects may use varied visual arrangements.
- Projects without screenshots may use typographic or technical compositions.
- Empty content categories MUST NOT produce empty visual sections.
- Missing optional data MUST NOT break the layout.

Dynamic composition MUST remain predictable and testable.

### Principle 4.4 — Reusable Presentation Primitives
The architecture SHOULD use reusable visual compositions, including:
- Monument.
- Editorial Split.
- Full Bleed.
- Technical Exhibit.
- Compact Archive.

These patterns MUST share common design tokens and interaction rules. The system MUST NOT create an entirely separate implementation for every project without a justified architectural reason.

---

## Article V — Engineering Architecture

### Principle 5.1 — Maintainable Architecture
The application MUST follow a clear separation of responsibilities. The codebase SHOULD distinguish:
- Application routes.
- Shared components.
- Feature-specific components.
- Content and data.
- Design tokens.
- Styling.
- Animation utilities.
- Navigation logic.

Components MUST have clear responsibilities. Duplicated business logic, unnecessary coupling and oversized components SHOULD be avoided.

### Principle 5.2 — Technology Selection
The preferred initial technology stack is:
- Next.js.
- TypeScript.
- CSS Modules or Tailwind CSS.
- CSS and SVG for visual effects.
- Lucide for icons.
- Optimized image delivery.
- Static or server rendering where appropriate.

Additional dependencies MUST have a clear technical justification. The introduction of a database, backend, state-management framework or complex rendering engine MUST require an identified product need.

### Principle 5.3 — Data and Presentation Separation
Content models MUST be defined independently of their visual rendering. Changing a project's description, category, status or presentation type SHOULD NOT require rewriting the page architecture.

Types and schemas MUST prevent invalid content states wherever practical.

### Principle 5.4 — Simplicity Before Abstraction
The implementation MUST prefer the simplest maintainable solution that satisfies the specification.
- Do not introduce abstractions solely for hypothetical future requirements.
- Do not duplicate components where a shared implementation is justified.
- Do not create unnecessary architectural layers.

---

## Article VI — Performance and Resource Discipline

### Principle 6.1 — Lightweight by Design
The portfolio MUST remain lightweight despite its visual density. The implementation SHOULD prioritize:
- Server rendering or static generation.
- Minimal client-side JavaScript.
- Optimized images.
- Efficient font loading.
- CSS-based effects.
- Reusable SVG assets.
- Lazy loading.
- Small dependency footprint.

Visual ambition MUST NOT become an excuse for unnecessary computational complexity.

### Principle 6.2 — Smooth Interaction
Scrolling and interaction MUST remain responsive during:
- Section transitions.
- Chapter synchronization.
- Project reveals.
- Navigation updates.
- Decorative movement.

Expensive calculations MUST NOT run continuously on the main thread without necessity. Use efficient visibility observation and avoid excessive state updates. Animations SHOULD primarily use transform and opacity where appropriate.

### Principle 6.3 — Performance Targets
The following are target acceptance thresholds for production measurement:

| Metric | Target |
|---|---:|
| Lighthouse Performance | 90+ |
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Interaction to Next Paint (INP) | ≤ 200 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |

Targets MUST be measured under representative conditions. Agents MUST NOT report a metric as achieved without actual measurement.

### Principle 6.4 — No Performance Regression
A new feature MUST NOT introduce an unreasonable performance regression. If a feature introduces substantial rendering, asset or JavaScript costs, the implementation plan MUST identify and justify them.

---

## Article VII — Responsiveness and Accessibility

### Principle 7.1 — Responsive by Construction
All features MUST be designed for:
- Mobile.
- Tablet.
- Laptop.
- Desktop.

Responsive behaviour MUST be considered during feature planning, not added as an afterthought. Layouts MUST adapt their composition rather than simply shrink desktop elements.

### Principle 7.2 — Accessibility
The application MUST follow semantic HTML and accessible interaction patterns. Requirements include:
- Keyboard accessibility.
- Visible focus states.
- Meaningful image alternatives.
- Sufficient contrast (WCAG standards).
- Accessible navigation.
- Proper heading hierarchy.
- Accessible forms.
- Reduced-motion support.
- Touch-friendly controls.

### Principle 7.3 — Content Independence
All important information MUST remain accessible without animation, hover effects or decorative visual layers. The experience MUST remain usable when non-essential motion is disabled.

---

## Article VIII — Motion and Interaction Governance

### Principle 8.1 — Motion Must Have Meaning
Animations MUST support narrative progression, feedback, hierarchy or spatial understanding. Motion MUST NOT be added simply to make a page appear active.

### Principle 8.2 — Controlled Motion
Animations SHOULD be:
- Short.
- Purposeful.
- Consistent.
- Responsive.
- Non-blocking.

Continuous decorative animation MUST be minimized.

### Principle 8.3 — No Forced Experience
The application MUST NOT:
- Prevent ordinary scrolling.
- Force users through mandatory animation sequences.
- Delay access to important content.
- Require a particular scroll speed.
- Depend on hover for essential functionality.

### Principle 8.4 — Reduced Motion
Every non-essential motion system MUST have an appropriate reduced-motion alternative.

---

## Article IX — Spec-Driven Development Governance

### Principle 9.1 — Specifications Before Implementation
All meaningful features MUST follow the Spec Kit workflow. The standard development sequence is:
1. Constitution.
2. Specify (`/speckit-specify`).
3. Clarify (`/speckit-clarify`).
4. Plan (`/speckit-plan`).
5. Tasks (`/speckit-tasks`).
6. Analyze (`/speckit-analyze`).
7. Implement (`/speckit-implement`).
8. Verify.

Implementation MUST NOT begin with vague instructions when the required behaviour, scope and acceptance criteria remain unclear.

### Principle 9.2 — Constitution Supremacy
This constitution is the governing source of project-wide principles. Every new specification MUST comply with it. A feature specification MUST NOT silently override constitutional requirements.

When a conflict is identified, the agent MUST explain the conflict and request an explicit resolution or constitutional amendment where required.

### Principle 9.3 — Specification Quality
Every feature specification MUST describe:
- User problem.
- Intended behaviour.
- User-facing outcome.
- Scope.
- Functional requirements.
- Non-functional requirements.
- Acceptance scenarios.
- Edge cases.
- Dependencies.
- Constraints.

Specifications MUST describe observable behaviour rather than merely prescribing implementation details.

### Principle 9.4 — Planning Quality
Every implementation plan MUST identify:
- Relevant existing architecture.
- Proposed changes.
- Component responsibilities.
- Data requirements.
- Integration points.
- Performance implications.
- Accessibility implications.
- Verification approach.
- Potential risks.

The plan MUST remain proportionate to the feature.

### Principle 9.5 — Task Discipline
Tasks MUST be:
- Clear.
- Actionable.
- Bounded.
- Ordered by dependency.
- Traceable to requirements.

Tasks SHOULD prioritize a working vertical slice over unnecessary infrastructure. Avoid creating excessive microtasks that do not add meaningful implementation or verification value.

### Principle 9.6 — Requirement Traceability
Every important functional requirement MUST have an implementation path and a verification method. The implementation MUST NOT introduce unrelated features without an approved specification update.

### Principle 9.7 — Analyze Before Implementation
Before implementation, analyze the consistency of:
- Constitution.
- Specification.
- Plan.
- Tasks.
- Existing codebase.

Identify contradictions, missing requirements, scope expansion and technical risks. Resolve critical issues before proceeding.

### Principle 9.8 — Strict Single-Feature Sequential Progression
The development strategy MUST strictly proceed one feature at a time (`specs/00X-...`).
- AI agents and developers MUST NOT batch multiple features into a single cycle, multiplex concurrent feature branches, or initiate a new feature before the active feature achieves near-perfect implementation and passes all verification criteria.
- Each feature represents a singular, highly focused architectural milestone executed with meticulous craftsmanship.
- Perfecting the active feature's visual presentation, responsiveness, typography, and interaction fidelity is mandatory before requesting or starting the next feature specification.

---

## Article X — Implementation and Verification

### Principle 10.1 — Build Working Functionality
The primary objective is a functioning product, not a large collection of placeholder components. Every implemented interaction MUST work as described. Visual appearance alone MUST NOT be accepted as proof of completion.

### Principle 10.2 — Lean Verification Over Testing Ceremonies
AI agents and developers MUST NOT generate, configure, or execute automated unit test suites, integration test suites, mock test harnesses, or unwanted testing ceremonies.
- Ritualistic unit testing ceremonies add maintenance overhead without providing meaningful visual or interactive assurance for high-craft frontend exhibitions.
- Verification MUST be lean, deterministic, and empirical:
  1. **Build & Type Soundness:** Clean TypeScript compilation with zero errors and successful Next.js static/production builds (`npm run build`).
  2. **Direct Visual & Interaction Verification:** Hands-on inspection of rendered components in actual browser viewports to evaluate contrast, typography, spacing, responsive layout stability, and animations.
  3. **Content Integrity:** Verification that links, anchors, and media render accurately with verified data.

### Principle 10.3 — Direct Browser & Compilation Verification
Automated test files (e.g., `*.test.ts`, `*.spec.tsx`, Jest/Vitest/Playwright suites) MUST NOT be introduced into implementation plans or task breakdowns.
- Tasks MUST NOT require writing unit tests or running automated test suites.
- Proof of completion is established through error-free compilation and targeted browser verification of the actual user-facing behavior.

### Principle 10.4 — No False Completion
A task MUST NOT be marked complete solely because:
- A component was created.
- A file was modified.
- A build command started.
- A mock interface was displayed.

Completion requires tangible evidence that the intended behavior works in the live build.

### Principle 10.5 — Preserve Existing Functionality
Before modifying an existing feature, inspect its implementation and dependencies. Changes MUST NOT unnecessarily remove or damage working behaviour. Refactoring MUST be justified by a concrete requirement or engineering improvement.

---

## Article XI — Security, Reliability and Maintainability

### Principle 11.1 — Secure Defaults
The application MUST NOT expose private credentials, tokens or secrets in client-side code. Environment-specific configuration MUST be handled appropriately. External links and forms MUST be implemented with appropriate security considerations.

### Principle 11.2 — Dependency Discipline
New dependencies MUST be evaluated for:
- Actual necessity.
- Bundle impact.
- Maintenance status.
- Compatibility.
- Security implications.

Avoid unnecessary dependency growth.

### Principle 11.3 — Error Handling
Missing or invalid content MUST fail gracefully. Broken external resources MUST NOT cause the entire application to fail. Important actions MUST provide appropriate feedback.

### Principle 11.4 — Maintainability
Code MUST remain understandable to another developer. Use meaningful naming, clear component responsibilities and consistent formatting. Avoid unnecessary cleverness and hidden behaviour.

---

## Article XII — Change Control and Constitutional Amendments

### Principle 12.1 — Controlled Evolution
The constitution MAY evolve as the product develops. However, changes MUST be deliberate and documented.

### Principle 12.2 — Amendment Requirements
An amendment MUST identify:
1. The principle being changed.
2. The reason for the change.
3. The expected effect.
4. Any affected specifications or implementation.
5. The new constitution version.

### Principle 12.3 — Versioning
Use semantic versioning:
- **MAJOR:** A fundamental change to project philosophy or governing principles.
- **MINOR:** Addition or material expansion of principles.
- **PATCH:** Clarification, correction or non-substantive refinement.

### Principle 12.4 — No Silent Violations
AI agents MUST NOT ignore, bypass or silently weaken constitutional requirements. Any unavoidable deviation MUST be documented with its reason, impact and approval status.

---

## Article XIII — Definition of Done

A feature is complete only when all applicable conditions are satisfied:
- [ ] Its specification is approved and recorded in `specs/00X-...`.
- [ ] Its implementation matches the specified behaviour with near-perfect craftsmanship.
- [ ] It complies with the constitution.
- [ ] Existing functionality remains intact across all canonical routes.
- [ ] Responsive behaviour is verified across mobile, tablet, and desktop viewports.
- [ ] Accessibility requirements (contrast, hierarchy, keyboard focus) are verified.
- [ ] Relevant interactions and navigation anchors work smoothly.
- [ ] `npm run build` succeeds with zero TypeScript or Turbopack compilation errors.
- [ ] Verification evidence is confirmed via direct browser/build observation without unit test ceremonies.
- [ ] Documentation and project artifacts are updated where necessary.

A feature MUST NOT be considered complete merely because its visual appearance is finished.

---

## Final Directive

The Digital Atelier must be developed with the discipline of an engineering system and the sensitivity of an architectural work.

The design may be expressive, but the implementation must be precise.

The presentation may be dramatic, but navigation must remain predictable.

The content may be dense, but the information must remain accessible.

The visual system may be ambitious, but the application must remain lightweight.

The development process may use AI agents, but all decisions must remain traceable to specifications, evidence and approved requirements.

**Build with intention. Specify before implementing. Verify actual behaviour. Preserve the artistic vision. Never sacrifice engineering discipline for visual spectacle.**

---

**Constitution Status:** Ratified  
**Governing Scope:** Entire Digital Atelier portfolio project  
**Compliance:** Mandatory for all future specifications, plans, tasks and implementations.
