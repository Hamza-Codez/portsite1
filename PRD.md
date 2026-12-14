# PRODUCT REQUIREMENTS DOCUMENT
# THE DIGITAL ATELIER
### An immersive architectural portfolio for Muhammad Hamza Ahmad

**Product category:** Personal engineering portfolio  
**Experience direction:** Architectural storytelling × Greek mythology × contemporary digital craftsmanship  
**Primary objective:** Present an engineer's capabilities, work, thinking and professional identity through an unforgettable, high-performance digital experience.

---

# 1. THE CREATIVE VISION

## 1.1 The concept

Do not build another developer portfolio.

Build a digital atelier: a place where engineering is exhibited as craftsmanship, projects are presented as completed works, and the visitor is guided through a deliberate visual narrative.

Imagine entering an architectural monument.

The opening is monumental but restrained. The visitor encounters a clear identity, a compelling statement and a sense of scale. As they scroll, the architecture changes. Colours emerge from the background. Shapes dissolve into the next scene. Typography changes its rhythm. Project imagery appears like artefacts in a curated gallery.

The visitor is not presented with a wall of cards.

They are taken through a sequence of carefully directed scenes.

The experience should borrow from:

- **Greek mythology:** mythology, symbolism, proportion, sculpture, classical references and the idea of a journey.
- **Renaissance architecture:** deliberate composition, geometry, balance, detail and craftsmanship.
- **Baroque theatre:** movement, contrast, reveal, tension and dramatic transitions.
- **Contemporary editorial design:** restrained typography, whitespace, precise hierarchy and strong art direction.
- **Modern engineering:** clean interfaces, structured information, technical credibility and performance.

These influences must become one coherent design language. They must not appear as disconnected decorative themes.

## 1.2 The artistic principle

Every section must have a reason to exist.

Every transition must have a purpose.

Every animation must communicate a change.

Every visual element must either:
1. Explain something.
2. Establish atmosphere.
3. Direct attention.
4. Reveal information.
5. Improve navigation.

If an effect does none of these, remove it.

The objective is not to make the website complicated. It is to make a sophisticated experience feel effortless.

## 1.3 The visitor's emotional journey

The experience should progress through five emotional stages:

| Stage | Visitor feeling | Intended response |
|---|---|---|
| Arrival | Curiosity | "This is different." |
| Discovery | Interest | "There is substance behind this presentation." |
| Exploration | Engagement | "I want to understand how this person builds." |
| Recognition | Confidence | "This engineer can think, design and execute." |
| Departure | Motivation | "I should contact this person." |

The portfolio must remain professionally useful throughout. Atmosphere must never obstruct the visitor from finding projects, skills, experience, credentials or contact information.

---

# 2. PRODUCT OBJECTIVES

## Primary objectives

1. Establish a distinctive professional identity.
2. Present selected engineering projects with genuine evidence.
3. Explain technical capabilities through understandable narratives.
4. Demonstrate the ability to think about architecture, implementation and user experience.
5. Make contacting the portfolio owner straightforward.
6. Create a memorable experience without sacrificing usability or performance.

## Secondary objectives

- Make the portfolio visually distinctive enough to be remembered.
- Demonstrate frontend craftsmanship through the experience itself.
- Provide a scalable content system for adding future projects and writing.
- Allow sections and project presentations to evolve without redesigning the entire application.

## What success looks like

A recruiter should be able to understand the candidate within approximately one minute.

A technical visitor should be able to inspect project details, technology choices and implementation evidence.

A potential client should understand what services are actually offered.

A casual visitor should be encouraged to explore further because the presentation is compelling.

---

# 3. INFORMATION ARCHITECTURE

The site should behave like one connected exhibition rather than a collection of unrelated pages.

## 3.1 Primary destinations

### `/` — The Grand Entrance

The complete introductory experience.

Contains:
- Hero composition.
- Professional identity.
- Selected works.
- Engineering philosophy.
- Capabilities.
- Professional journey.
- Contact invitation.

### `/work` — The Gallery of Works

A curated collection of software projects.

Contains:
- Selected projects.
- Project categories.
- Project status.
- Technology information.
- Individual project narratives.
- GitHub and live demonstrations where available.

### `/about` — The Architect Behind the Work

The personal and professional narrative.

Contains:
- Biography.
- Educational journey.
- Career progression.
- Technical philosophy.
- Professional development.
- Credentials.
- Resume.

### `/contact` — The Final Encounter

A focused contact destination.

Contains:
- Contact statement.
- Email.
- LinkedIn.
- GitHub.
- Optional functional contact form.

### `/writing` — The Intellectual Gallery (future phase)

A place for genuine technical writing, engineering notes and lessons learned.

Do not publish an empty writing section merely to complete the navigation.

## 3.2 Navigation philosophy

Navigation must remain synchronized with the visitor's actual position.

Implement a persistent but visually restrained navigation system.

It should include:

- Current page indicator.
- Current section or chapter indicator.
- Scroll progress.
- A compact chapter index.
- Direct access to major destinations.

On the homepage, the active chapter must update as the visitor moves through sections.

On other pages, the active destination must reflect the current route.

The navigation must never become a competing visual attraction.

---

# 4. THE SYNCHRONIZED PAGINATION SYSTEM

## 4.1 Concept: The Living Chapter Index

Create a scroll-aware pagination system that connects the entire experience.

This is not ordinary numbered pagination.

It is a synchronized navigation instrument.

The visitor should always understand:

- Where they are.
- What chapter they are experiencing.
- How much of the experience remains.
- What the next chapter is about.
- How to move to another chapter.

## 4.2 Desktop presentation

Use a compact vertical chapter rail or an elegant horizontal progress instrument, depending on the page composition.

Example:

`01 — The Entrance`

`02 — The Philosophy`

`03 — The Works`

`04 — The Craft`

`05 — The Journey`

`06 — The Encounter`

The current chapter should receive a distinctive active treatment.

Possible visual treatments:
- A small illuminated marker.
- A thin progress line.
- A changing chapter number.
- A subtle animated label.
- A short descriptive title.

Avoid large navigation panels permanently occupying screen space.

## 4.3 Mobile presentation

On mobile, transform the chapter rail into a compact progress indicator.

It may display:

`03 / 06 — The Works`

A small expandable chapter index can provide direct navigation.

Do not force a desktop-style vertical navigation rail onto narrow screens.

## 4.4 Synchronization rules

The pagination system must use actual section visibility and route state.

Implement:

1. Each major section receives a stable identifier.
2. Intersection Observer detects the currently dominant section.
3. A consistent activation threshold determines the active chapter.
4. The navigation updates when the active section changes.
5. Clicking a chapter navigates to the correct section.
6. Browser history and route changes remain functional.
7. Scroll progress updates without causing excessive rendering.
8. Direct links to section anchors must work.
9. Reduced-motion preferences must be respected.

Use a single source of truth for the active section.

Do not implement independent, competing scroll listeners for every visual component.

**Important:** the active chapter should not flicker when two adjacent sections are briefly visible. Establish deterministic activation rules and test them on different viewport sizes.

---

# 5. THE ARCHITECTURAL TRANSITION SYSTEM

## 5.1 The problem to solve

Conventional websites use rectangular section boundaries.

One background ends. Another begins. A straight horizontal line separates the two.

That is precisely the visual behaviour this portfolio should avoid.

The transitions must feel like architectural spaces flowing into one another.

The visitor should never experience the page as a stack of ordinary boxed sections.

## 5.2 Design direction: Organic Architectural Boundaries

Create a custom transition language using irregular, controlled shapes.

Possible treatments:

- Asymmetric curved boundaries.
- Large elliptical colour fields.
- Layered organic silhouettes.
- Angled architectural planes.
- Sculptural arcs.
- Curved masks.
- Gradual colour transitions.
- Overlapping background forms.
- Decorative contour lines.

Each section should have its own visual identity, but the entire page must remain compositionally connected.

<Visual direction>

Imagine a dark stone gallery opening into a warm marble chamber. A curved bronze surface enters from one side. The next section gradually reveals itself through an irregular silhouette. The boundary feels sculpted rather than cut.

</Visual direction>

## 5.3 Transition construction

Use lightweight CSS techniques first:

- CSS gradients.
- Pseudo-elements.
- Border-radius.
- `clip-path` where browser support is appropriate.
- SVG masks and shapes.
- Absolute-positioned decorative layers.
- Carefully controlled background blending.

Use SVG for complex, reusable transition silhouettes.

Do not introduce a large animation library merely to create curved section boundaries.

## 5.4 Colour composition

Build a deliberate colour progression.

Suggested palette:

| Colour | Purpose |
|---|---|
| Obsidian | Main dark environment |
| Warm marble | Primary light surface |
| Antique gold | Important highlights |
| Terracotta | Warm transition colour |
| Aegean blue | Selected technical or narrative accents |
| Deep olive | Secondary organic atmosphere |
| Chalk white | Typography and high-contrast surfaces |

Suggested initial tokens:

- Obsidian: `#11110F`
- Warm marble: `#E9E1D3`
- Antique gold: `#B89A62`
- Terracotta: `#A75D43`
- Aegean blue: `#496F83`
- Deep olive: `#41483B`
- Chalk: `#F7F3EB`

These are starting values, not fixed artistic limitations.

## 5.5 Rules for colour transitions

1. Never change the entire background randomly.
2. Introduce a new colour because the narrative is changing.
3. Use a dominant colour and no more than two supporting accents in a single scene.
4. Maintain sufficient text contrast.
5. Let one scene visually influence the next.
6. Avoid excessive gradients and glowing effects.
7. Do not make every section equally colourful.

The colour should behave like lighting in an architectural composition.

---

# 6. THE EXPERIENCE AS A STAGE PLAY

The homepage is the central theatrical experience.

Each section is a scene.

Each scene must have an entrance, a focal point, a meaningful body and an exit.

The sequence below is the recommended direction.

## SCENE I — THE PROLOGUE

**Theme:** Arrival and identity.

The visitor enters a dark, spacious composition.

The first screen should establish:

- Muhammad Hamza Ahmad.
- Software Engineer / Full-Stack Developer / AI Engineering interests, according to verified professional positioning.
- A concise statement about the work.
- A primary action to explore selected projects.
- A secondary action to view the resume or contact.

Visual language:

- Monumental typography.
- Restrained classical proportions.
- A subtle sculptural or geometric artefact.
- A carefully composed background.
- A small amount of purposeful movement.

The opening should feel like the entrance to a gallery.

Do not use a generic glowing laptop illustration or a large collection of floating technology icons.

The visitor must understand the professional identity immediately.

## SCENE II — THE MANIFESTO

**Theme:** How the work is approached.

Introduce the engineering philosophy.

The content should explain the relationship between:

- Thought.
- Structure.
- Execution.

Present this as a visual triptych inspired by classical composition, but translated into modern engineering language.

Possible narrative:

**Thought** — Understand the problem before selecting the technology.

**Structure** — Design systems with clear responsibilities and dependable foundations.

**Execution** — Turn the architecture into a useful, working product.

Do not turn this into three ordinary cards.

Use a continuous composition with changing typographic emphasis, distinct visual anchors and a shared background.

## SCENE III — THE GALLERY OF WORKS

**Theme:** Evidence and craftsmanship.

This is the most important professional section.

Present selected projects as individual exhibits.

Each project should feel like a distinct artefact.

Avoid the conventional equal-sized card grid.

Possible compositions:

- One large featured project.
- A smaller project emerging beside it.
- A full-width project scene.
- A split composition with image and narrative.
- A horizontal project sequence where justified.
- An asymmetric editorial arrangement.

The composition may change from project to project.

However, all projects must remain easy to understand and navigate.

Every project exhibit should communicate:

1. What was built?
2. Why was it needed?
3. What was the user's contribution?
4. Which technologies were used?
5. What engineering challenge was addressed?
6. What is demonstrably working?
7. Where can the visitor inspect it?

Each project must link to a detailed case study or an appropriate external destination.

## SCENE IV — THE WORKSHOP OF CAPABILITIES

**Theme:** Technical breadth and depth.

Do not display a wall of skill badges.

Organize capabilities into meaningful disciplines:

**Application Engineering**
- Frontend development.
- Responsive interfaces.
- Application architecture.
- API integration.

**Backend and Data**
- Backend API development.
- Database design.
- Authentication.
- Data consistency.

**Intelligent Systems**
- Generative AI application development.
- Agentic AI concepts and implementations.
- AI integration.
- Workflow automation.

**Product Craft**
- Interface design.
- User experience.
- Technical documentation.
- Testing and debugging.

Only include capabilities that can be supported by real experience or demonstrable work.

Use a dense editorial layout with short explanations and evidence links.

## SCENE V — THE JOURNEY

**Theme:** The person behind the engineering.

Present the personal and professional story.

The transition from a pre-medical educational background into computer science is a potentially meaningful part of this story.

Explain it honestly and concisely.

The visitor should understand:
- Where the journey began.
- What changed.
- What motivated the transition.
- How technical interests developed.
- What the current professional direction is.

Present the journey as a visual timeline or a continuous architectural progression.

Do not overdramatize personal history.

## SCENE VI — THE CREDENTIAL CHAMBER

**Theme:** Evidence of learning.

Present education, certificates and professional development.

Organize credentials by relevance rather than displaying every item with equal visual weight.

For each credential, provide:
- Issuer.
- Exact title.
- Completion date.
- Relevant skills.
- Verification link where available.

This scene should feel like a carefully curated archive.

## SCENE VII — THE EPILOGUE

**Theme:** Invitation.

The experience should conclude with a clear invitation to connect.

Possible message:

"Good engineering begins with a question. The next interesting one might be yours."

Present:
- Email.
- LinkedIn.
- GitHub.
- Resume.
- Optional contact form.

Use a visually memorable final composition.

The ending should feel like the closing of an exhibition, not the bottom of a website.

---

# 7. DYNAMICALLY CURATED SECTIONS

## 7.1 Core principle

The site must be content-driven.

Do not hardcode each project's layout independently into the page.

Create a structured content system that allows the portfolio to curate and display information consistently.

The content should determine which visual composition is appropriate.

The visual system should not force every project into the same layout.

## 7.2 Project presentation types

Support a small collection of reusable presentation patterns:

### A. Monument

For the strongest featured project.

- Large visual.
- Strong headline.
- Short narrative.
- Clear project action.

### B. Editorial Split

For projects where the technical explanation and visual evidence are equally important.

- Narrative on one side.
- Screenshot or illustration on the other.

### C. Full Bleed

For visually distinctive applications.

- Large project imagery.
- Minimal text overlay or adjacent description.
- Clear details action.

### D. Technical Exhibit

For projects where architecture, workflows or technical decisions matter more than visual appearance.

- System diagram or interface screenshot.
- Engineering challenge.
- Technology details.
- Evidence.

### E. Compact Archive

For secondary projects.

- Short description.
- Technology summary.
- Project status.
- Relevant link.

These are not five unrelated design systems. They are five compositions built from shared visual primitives.

## 7.3 Curated ordering

Projects should have explicit editorial priority.

Suggested metadata:

- `featured`
- `priority`
- `category`
- `presentation`
- `status`
- `visibility`
- `year`

Use these fields to determine which projects appear in the homepage selection and the full work archive.

Do not randomly rotate featured projects.

Do not use random layouts or arbitrary content ordering.

The curation must be intentional and predictable.

## 7.4 Adaptive section composition

Sections may adapt to available content.

Examples:

- If only one project is featured, give it a monumental composition.
- If three strong projects exist, create a varied editorial sequence.
- If a project has no screenshots, use a typographic or technical exhibit.
- If no writing articles exist, do not render an empty writing gallery.
- If a credential has no verification link, show its details without suggesting that it is independently verified.

The design must gracefully handle missing content.

## 7.5 Avoid unnecessary dynamism

Dynamic does not mean constantly moving.

Dynamic means that the presentation is intelligently composed from real content.

Use controlled variation, not randomness.

---

# 8. PROJECT CONTENT STRATEGY

The source material identifies the following project candidates:

1. Aperture.
2. Japan Business Directory.
3. StockEase.
4. Climate Tracker.
5. Essentify+.
6. Flavourz.
7. JoyCart.
8. Global Mart.
9. Previous portfolio.
10. FrenzyFlix.
11. Farm@UAF.

MoveMind may also be considered as a candidate project, subject to a factual case study and evidence of the work completed.

These projects must not automatically be published as completed production applications.

Before publication, verify:
- Actual ownership and contribution.
- Project completion status.
- Working features.
- Repository availability.
- Live deployment availability.
- Screenshots.
- Technology stack.
- Whether the work was individual or collaborative.

## 8.1 Project case study structure

Every featured project should use the same underlying information architecture:

**01 — The Brief**

What problem or opportunity led to the project?

**02 — The Objective**

What did the application need to achieve?

**03 — The Architecture**

How was the system organized?

**04 — The Craft**

What did the implementation involve?

**05 — The Challenge**

What was difficult, and how was it approached?

**06 — The Result**

What actually works today?

**07 — The Evidence**

Repository, live application, screenshots or demonstrable results.

The visual composition can vary. The information structure should remain consistent.

---

# 9. DESIGN LANGUAGE — THE ATELIER SYSTEM

## 9.1 Overall aesthetic

The design should combine classical architectural influence with contemporary technical precision.

The result must feel:

- Refined.
- Intellectual.
- Atmospheric.
- Confident.
- Editorial.
- Distinctive.
- Lightweight.

Avoid:
- Generic SaaS dashboards.
- Excessive glassmorphism.
- Repetitive boxed cards.
- Unnecessary floating panels.
- Random gradients.
- Constant glowing borders.
- Overused 3D effects.
- Decorative technology icons without meaning.

## 9.2 Typography

Use typography as an architectural material.

Suggested family:

- **Display:** Space Grotesk.
- **Body:** Geist or an equivalent highly readable sans-serif.
- **Technical:** Geist Mono.

Typography hierarchy:

- Monumental headings for scene entrances.
- Editorial subheadings for narrative sections.
- Compact body text for information density.
- Monospace labels for metadata and technical annotations.

Avoid using oversized typography everywhere.

A monumental heading should feel monumental because it is rare.

## 9.3 Spatial composition

Use a consistent spacing system.

Create:
- Large breathing spaces around important scenes.
- Dense but readable technical areas.
- Asymmetric alignments.
- Layered content.
- Deliberate negative space.
- Clear focal points.

Do not fill every available area with decoration.

The empty space is part of the architecture.

## 9.4 Visual artefacts

Greek mythology and classical art should influence the visual vocabulary.

Possible references:

- Marble surfaces.
- Classical columns.
- Sculptural silhouettes.
- Laurel-inspired geometry.
- Ancient inscriptions.
- Architectural diagrams.
- Classical proportion.
- Bronze and stone textures.
- Mythological references used as subtle narrative metaphors.

Modern artefacts should provide the counterpoint:

- Interface fragments.
- Technical diagrams.
- Data visualizations.
- Grid annotations.
- Code-inspired typography.
- Contemporary product imagery.
- Minimal geometric structures.

**Important:** Do not use mythology as a costume.

Avoid turning the site into a fantasy game, a Greek mythology encyclopedia or a collection of random Greek statues.

The classical influence should be sophisticated and restrained.

---

# 10. MOTION AND INTERACTION DIRECTION

## 10.1 Motion philosophy

Every action should feel directed.

Movement should have weight, timing and intention.

The experience should not feel like a collection of unrelated animations.

## 10.2 Entrance animations

Use subtle, composed entrances:

- Typography reveals.
- Image masks opening.
- Slow opacity transitions.
- Small positional shifts.
- Layered background reveals.

Keep entrance sequences short enough that visitors can access information immediately.

Never make the visitor wait for an animation to finish before using the site.

## 10.3 Scroll interactions

Possible interactions:

- Chapter indicator changes.
- Background colour transitions.
- Image reveals.
- Small parallax shifts.
- Progressive typographic emphasis.
- Project exhibit transitions.
- Decorative contours responding subtly to scroll.

Use these selectively.

A visitor should not need to scroll at a particular speed to make the website behave correctly.

## 10.4 Micro-interactions

Use restrained feedback for:

- Navigation links.
- Project actions.
- Buttons.
- External links.
- Expandable project details.
- Theme switching.

Every interactive element must communicate that it is interactive.

## 10.5 Motion accessibility

Respect `prefers-reduced-motion`.

When reduced motion is enabled:
- Remove non-essential parallax.
- Replace elaborate reveals with simple transitions.
- Disable continuous decorative movement.
- Preserve all content and navigation.
- Avoid large positional shifts.

---

# 11. PERFORMANCE ARCHITECTURE

## 11.1 The non-negotiable requirement

The website must be visually ambitious but technically lightweight.

Do not solve visual problems by continuously adding animation libraries, oversized images, 3D scenes or expensive scroll calculations.

The architecture must prioritize performance from the beginning.

## 11.2 Recommended stack

| Layer | Recommendation |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | CSS Modules or Tailwind CSS |
| Animation | CSS first; lightweight motion library only where justified |
| Icons | Lucide |
| Visual shapes | CSS and SVG |
| Content | Typed local data modules |
| Images | Optimized responsive image delivery |
| Deployment | Vercel or another compatible platform |

Do not add a backend or database unless the portfolio develops a genuine need for one.

A static or mostly statically rendered portfolio is preferable for the initial release.

## 11.3 Performance rules

1. Avoid unnecessary client-side JavaScript.
2. Use server-rendered or statically generated content wherever practical.
3. Lazy-load below-the-fold imagery.
4. Use responsive image sizes.
5. Specify image dimensions to prevent layout shifts.
6. Avoid autoplaying large video backgrounds.
7. Keep animation workloads small.
8. Prefer transform and opacity for animation.
9. Avoid repeatedly measuring layout during scroll.
10. Avoid excessive blur, filters and layered shadows.
11. Use lightweight SVG instead of large raster illustrations where appropriate.
12. Load fonts efficiently and avoid unnecessary font weights.
13. Keep third-party scripts to a minimum.

## 11.4 Scroll performance

The scroll experience must remain smooth even with:

- Section transitions.
- Active pagination.
- Project reveals.
- Background changes.
- Decorative elements.

Use Intersection Observer for section detection.

Use requestAnimationFrame only where continuous animation is genuinely required.

Do not attach expensive state updates to every scroll event.

Do not animate layout properties such as width, height, top and left when a transform-based alternative is available.

## 11.5 Performance acceptance targets

Treat the following as measurable engineering targets, not marketing claims:

- Lighthouse Performance target: 90+ on representative production testing.
- Largest Contentful Paint: target 2.5 seconds or less.
- Interaction to Next Paint: target 200 ms or less.
- Cumulative Layout Shift: target 0.1 or less.
- No persistent scroll-induced layout instability.
- No avoidable horizontal overflow.
- No blocking entrance animation.

Test on a mid-range mobile device and a typical desktop connection.

Do not publish performance claims until they have been measured.

---

# 12. RESPONSIVE ARCHITECTURE

The experience must be designed for different screen sizes, not simply scaled down.

## Desktop

- Full editorial compositions.
- Asymmetric layouts.
- Chapter rail.
- Larger visual artefacts.
- Carefully controlled negative space.

## Tablet

- Simplified chapter navigation.
- Rebalanced split layouts.
- Reduced decorative layers.
- Readable typography.
- Touch-friendly interactions.

## Mobile

- Single-column narrative flow.
- Compact chapter progress.
- Reduced visual complexity.
- Optimized image crops.
- No forced horizontal scrolling.
- No hover-only functionality.
- Touch-friendly controls.
- Shorter animation sequences.

The narrative must remain coherent on all devices.

A mobile visitor must experience the same story, not a stripped-down version that loses the concept.

---

# 13. CONTENT MODEL AND DATA STRUCTURE

Build the portfolio around typed, structured content.

Suggested organization:

```text
src/
  app/
    page.tsx
    work/
      page.tsx
      [slug]/
        page.tsx
    about/
      page.tsx
    contact/
      page.tsx

  components/
    navigation/
    scenes/
    transitions/
    projects/
    motion/
    typography/
    shared/

  content/
    profile.ts
    projects.ts
    credentials.ts
    experience.ts
    capabilities.ts
    chapters.ts

  styles/
    tokens.css
    global.css
    transitions.css
```

## 13.1 Project model

```ts
type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;

  category: string;
  year?: string;

  status:
    | "completed"
    | "in-progress"
    | "prototype"
    | "archived";

  featured: boolean;
  priority: number;
  visibility: "public" | "private";

  presentation:
    | "monument"
    | "editorial-split"
    | "full-bleed"
    | "technical-exhibit"
    | "compact";

  technologies: string[];

  role?: string;
  challenge?: string;
  approach?: string;
  outcome?: string;

  image?: string;
  gallery?: string[];

  repositoryUrl?: string;
  liveUrl?: string;
};
```

## 13.2 Chapter model

```ts
type Chapter = {
  id: string;
  number: string;
  title: string;
  description?: string;

  background: string;
  accent: string;

  visible: boolean;
  navigationLabel: string;
};
```

## 13.3 Data-driven presentation

Use the project presentation field to select the correct visual composition.

Keep project content separate from its rendering components.

Do not create a new page component every time a project is added.

The content model should be easy to update and validate.

---

# 14. PROFESSIONAL POSITIONING AND CONTENT

The portfolio must communicate a credible professional identity.

The design can be theatrical. The information must remain factual.

## 14.1 Professional snapshot

Provide a concise introduction containing:

- Name.
- Current professional positioning.
- Education.
- Main technical disciplines.
- Current interests.
- Relevant professional experience.

## 14.2 Education

The source material identifies a computer science background at the University of Agriculture Faisalabad.

Confirm the exact degree title, dates and completion status before publishing.

## 14.3 Experience

Verify:
- Exact job titles.
- Employer names.
- Dates.
- Responsibilities.
- Project contributions.
- Technologies used.

Do not inflate responsibilities or seniority.

## 14.4 Credentials

The source material identifies 11 credential candidates.

Review every credential before publishing.

Only display exact titles, issuing organizations and completion dates that can be confirmed.

## 14.5 Resume

Provide a clear resume action in the navigation or professional snapshot.

The resume must:
- Open or download a real file.
- Have an appropriate filename.
- Be current.
- Be accessible on mobile.

Never create a decorative resume button that leads nowhere.

---

# 15. ACCESSIBILITY AND USABILITY

Artistic design must not compromise accessibility.

Requirements:

- Semantic HTML.
- Keyboard-accessible navigation.
- Visible focus states.
- Meaningful image alternative text.
- Sufficient text contrast.
- Correct heading hierarchy.
- Accessible forms.
- Reduced-motion support.
- Descriptive link labels.
- Touch-friendly controls.

Do not use colour as the only way to communicate active navigation or status.

Decorative SVGs should be hidden from assistive technologies where appropriate.

All essential information must remain available without animation.

---

# 16. SEO AND SHARING

Every major route must have:

- Unique page title.
- Useful meta description.
- Canonical URL.
- Open Graph metadata.
- Social sharing image.
- Correct heading hierarchy.

Project detail pages should have descriptive titles and summaries.

Add structured metadata where appropriate.

Ensure that the site remains understandable when JavaScript is unavailable or delayed.

---

# 17. DEVELOPMENT STRATEGY — BUILD LIKE AN ARCHITECT

Do not ask an AI coding agent to build the entire experience in one enormous implementation cycle.

Build the foundation, verify it, and then add the artistic layers.

Each phase must have a defined output and acceptance criteria.

## PHASE 01 — FOUNDATION AND CONTENT AUDIT

**Objective:** Establish what the portfolio actually contains.

Tasks:

1. Inspect the existing repository.
2. Identify the framework and current implementation.
3. Audit available project information.
4. Verify professional biography.
5. Verify experience and credentials.
6. Identify available screenshots.
7. Verify GitHub and live project links.
8. Separate verified content from incomplete content.
9. Create the typed content models.
10. Define the initial route structure.

Deliverables:
- Content inventory.
- Verified project list.
- Profile data.
- Content schemas.
- Route plan.

Acceptance criteria:
- No invented achievements.
- No fake projects.
- No broken external links.
- No unverified professional claims presented as facts.

## PHASE 02 — DESIGN FOUNDATION

**Objective:** Establish the visual language before implementing individual sections.

Tasks:

1. Define colour tokens.
2. Define typography.
3. Define spacing.
4. Define responsive breakpoints.
5. Define section transition primitives.
6. Define image treatment.
7. Define animation principles.
8. Define light and dark surfaces if both themes are supported.
9. Build a small set of reusable design components.

Deliverables:
- Design token system.
- Typography system.
- Transition library.
- Responsive foundations.
- Component guidelines.

Acceptance criteria:
- All components use shared tokens.
- No random one-off colours.
- No inconsistent spacing.
- Transition primitives work at desktop and mobile widths.

## PHASE 03 — THE NARRATIVE SHELL

**Objective:** Build the complete structural experience without excessive animation.

Tasks:

1. Implement the primary routes.
2. Build the persistent navigation.
3. Implement synchronized chapter pagination.
4. Build the seven homepage scenes.
5. Add section IDs and anchor navigation.
6. Implement the page-level responsive structure.
7. Add the basic project archive.

Deliverables:
- Complete navigation.
- Functional homepage.
- Work archive.
- About page.
- Contact page.

Acceptance criteria:
- Every destination works.
- Chapter pagination stays synchronized.
- Direct anchor navigation works.
- Browser history remains functional.
- No section is inaccessible on mobile.

## PHASE 04 — ARCHITECTURAL ART DIRECTION

**Objective:** Transform the structural website into the intended exhibition.

Tasks:

1. Apply organic section boundaries.
2. Add colour progression.
3. Introduce classical and contemporary visual artefacts.
4. Implement varied project compositions.
5. Add carefully selected visual assets.
6. Refine typography and spacing.
7. Establish scene-specific visual identities.

Deliverables:
- Distinctive homepage.
- Architectural transition system.
- Curated project exhibits.
- Consistent visual language.

Acceptance criteria:
- No repetitive card-grid experience.
- Section transitions feel connected.
- Visual decoration supports the content.
- The experience remains understandable without decoration.

## PHASE 05 — MOTION AND DRAMATURGY

**Objective:** Add purposeful movement and interaction.

Tasks:

1. Add entrance reveals.
2. Add restrained scroll interactions.
3. Add navigation transitions.
4. Add image reveals.
5. Add project interactions.
6. Add micro-interactions.
7. Add reduced-motion alternatives.

Deliverables:
- Unified motion system.
- Responsive interactions.
- Reduced-motion experience.

Acceptance criteria:
- No blocking animations.
- No broken scroll behaviour.
- No flickering pagination.
- No unnecessary continuous animation.
- Keyboard and touch interactions remain functional.

## PHASE 06 — PERFORMANCE AND QUALITY

**Objective:** Ensure that the artistic experience performs like a well-engineered product.

Tasks:

1. Audit JavaScript bundle size.
2. Optimize image delivery.
3. Review font loading.
4. Inspect animation workloads.
5. Test scroll performance.
6. Test responsive layouts.
7. Test accessibility.
8. Run Lighthouse.
9. Fix layout shifts.
10. Verify external links and downloads.

Deliverables:
- Performance report.
- Accessibility review.
- Responsive QA report.
- Production-ready build.

Acceptance criteria:
- Performance targets are met or documented with reasons.
- No major accessibility blockers.
- No critical runtime errors.
- No broken navigation.
- No horizontal overflow on supported screen sizes.

## PHASE 07 — FINAL CURATION

**Objective:** Make the experience feel finished rather than merely implemented.

Tasks:

1. Remove unnecessary content.
2. Refine section order.
3. Review every transition.
4. Review text density.
5. Verify every project statement.
6. Check visual consistency.
7. Test the entire visitor journey.
8. Finalize metadata and sharing previews.

Deliverables:
- Curated portfolio.
- Verified content.
- Production deployment.
- Final QA checklist.

---

# 18. AI IMPLEMENTATION RULES

These rules are mandatory for any AI agent implementing the portfolio.

## Rule 01 — Do not invent content

Never fabricate:
- Projects.
- Metrics.
- Clients.
- Employment history.
- Credentials.
- Performance results.
- User testimonials.
- Production deployments.

If information is missing, use a clear placeholder in the development environment and report it.

## Rule 02 — Do not create decorative functionality

Every button, link, filter, navigation item and interactive control must perform its advertised action.

## Rule 03 — Do not replace the design direction

Do not simplify the experience into a generic portfolio template.

Preserve the architectural storytelling concept.

## Rule 04 — Do not over-engineer

Do not introduce:
- Unnecessary state management.
- Unnecessary backend services.
- Unnecessary animation libraries.
- Unnecessary dependencies.
- Complex 3D environments without a justified purpose.

## Rule 05 — Reuse visual primitives

Use shared:
- Section wrappers.
- Transition shapes.
- Typography components.
- Project presentation components.
- Navigation components.
- Animation utilities.

## Rule 06 — Performance before decoration

Every visual feature must be evaluated for:
- Rendering cost.
- Mobile performance.
- Accessibility.
- Responsiveness.
- Maintainability.

## Rule 07 — Preserve working functionality

Before changing existing code, inspect it.

Do not delete existing functional behaviour merely to make the new design easier to implement.

## Rule 08 — Verify implementation

Do not report a feature as complete because its component exists.

Verify its actual behaviour in the running application.

## Rule 09 — No arbitrary data

Do not insert random projects, mock statistics, fake credentials or artificial activity to make the portfolio look populated.

Use only verified content.

## Rule 10 — Report honestly

At the end of each phase, report:
- What was implemented.
- What was tested.
- What passed.
- What failed.
- What remains incomplete.
- Any performance or architectural concerns.

---

# 19. FINAL ACCEPTANCE CHECKLIST

## Narrative and visual experience

- [ ] The homepage feels like a connected exhibition.
- [ ] Each scene has a clear purpose.
- [ ] Section boundaries are not ordinary straight breaks.
- [ ] Colour transitions are deliberate.
- [ ] Greek and Renaissance references are subtle and coherent.
- [ ] Modern technical artefacts complement the classical language.
- [ ] Project presentations are varied rather than repetitive.
- [ ] The visitor can understand the professional identity immediately.

## Navigation

- [ ] Chapter pagination synchronizes with scroll position.
- [ ] Active section state is stable.
- [ ] Direct anchor navigation works.
- [ ] Route navigation works.
- [ ] Mobile navigation is practical.
- [ ] Keyboard navigation works.

## Content

- [ ] All published projects are verified.
- [ ] Professional history is accurate.
- [ ] Credentials are accurate.
- [ ] Resume link works.
- [ ] Contact information is correct.
- [ ] No fake metrics or claims exist.

## Engineering

- [ ] Responsive at mobile, tablet and desktop widths.
- [ ] Images are optimized.
- [ ] Animations are lightweight.
- [ ] Reduced-motion support works.
- [ ] No unnecessary JavaScript.
- [ ] No critical console errors.
- [ ] No broken links.
- [ ] Performance has been measured.

---

# 20. THE FINAL ARTISTIC DIRECTIVE

Build this portfolio as if you were designing an architectural exhibition, directing a stage play and engineering a modern application simultaneously.

Think like an architect when composing the space.

Think like a sculptor when shaping transitions.

Think like a theatre director when controlling reveals and movement.

Think like an editorial designer when arranging information.

Think like an engineer when implementing the experience.

But remember the most important distinction:

**The portfolio is not a monument to decoration. It is a monument to the work.**

The visitor must never have to fight the design to understand the person behind it.

Let the opening create curiosity. Let the projects establish credibility. Let the engineering explanations demonstrate competence. Let the personal narrative create connection. Let the final scene invite conversation.

The visual experience should be extraordinary, but its underlying structure should be disciplined, accessible, maintainable and fast.

The desired result is not a website that merely looks impressive in a screenshot.

It is a website that feels intentional in every scroll, every transition, every interaction and every moment of discovery.

**Create an experience worth exploring. Make the work worth remembering.**