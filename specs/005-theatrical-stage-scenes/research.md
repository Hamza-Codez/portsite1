# Research & Architecture Decisions: Theatrical Stage Scenes

**Feature**: `005-theatrical-stage-scenes`  
**Date**: 2026-11-13  
**Status**: Completed & Ratified

---

## Decision 1: Homepage Scene Composition & 7-Stage Sequence

### Decision
Structure the homepage into exactly 7 theatrical scenes corresponding directly to PRD §6 ("The Experience as a Stage Play"):
1. **Scene I — The Prologue** (`id="home"`, `Hero.tsx`): Monumental arrival, professional identity, engineering value thesis, dual navigation actions.
2. **Scene II — The Manifesto** (`id="manifesto"`, `Manifesto.tsx`): Classical philosophical triptych (Thought, Structure, Execution).
3. **Scene III — The Gallery of Works** (`id="projects"`, `Projects.tsx`): Curated exhibits with varied editorial layouts, engineering challenges, and verifiable links.
4. **Scene IV — The Workshop of Capabilities** (`id="capabilities"`, `Capabilities.tsx`): Four disciplined capability pavilions (Application Engineering, Backend & Data, Intelligent Systems, Product Craft).
5. **Scene V — The Journey** (`id="journey"`, `Journey.tsx`): Truthful narrative of the transition from pre-medical foundations into computer science.
6. **Scene VI — The Credential Chamber** (`id="credentials"`, `Credentials.tsx`): Curated archive of 11 verified institutional credentials with issuer trust strip.
7. **Scene VII — The Epilogue** (`id="contact"`, `Connect.tsx`): Concluding exhibition statement, persistent contact points, and direct dispatch.

### Rationale
- Fulfills PRD §6 and Constitution Principle 1.1 (Narrative-Driven Experience).
- Replaces disconnected sections and unmounted components (`About.tsx`, `Education.tsx`) with a unified, cohesive narrative arc.
- Avoids generic portfolio card grids (Principle 1.4).

### Alternatives Considered
- *Retaining current 6-section structure*: Rejected because it omits "The Journey" (pre-med to CS story), leaves "The Manifesto" replaced by an agile sprint diagram, and bundles capabilities and credentials into an unstructured conglomerate.
- *Creating multi-page sub-routes for each scene*: Rejected because PRD §6 explicitly mandates that the homepage itself is the central theatrical exhibition; deep case studies and services remain available via dedicated routes (`/services`, `/projects/[slug]`).

---

## Decision 2: Living Chapter Index Alignment (7 Canonical Chapters)

### Decision
Update `lib/chapters.ts` to register the 7 canonical chapters with Roman numerals (`I` through `VII`), matching the 7 theatrical scenes:
- `01 / I`: The Prologue (`/#home`)
- `02 / II`: The Manifesto (`/#manifesto`)
- `03 / III`: The Works (`/#projects`)
- `04 / IV`: The Capabilities (`/#capabilities`)
- `05 / V`: The Journey (`/#journey`)
- `06 / VI`: The Credentials (`/#credentials`)
- `07 / VII`: The Epilogue (`/#contact`)

### Rationale
- `ChapterRail` and `MobileChapterDock` dynamically render from `CHAPTERS` in `lib/chapters.ts`.
- Updating the chapter registry ensures that scrolling through all 7 scenes continuously highlights the correct chapter number, title, and tooltip without desynchronization.
- Maintains single source of truth per Principle 2.1.

### Alternatives Considered
- *Hardcoding 6 chapters and grouping Manifesto with Prologue*: Rejected because it causes navigation desynchronization when the visitor is deep within the Manifesto.

---

## Decision 3: Six Sculptural Architectural Thresholds

### Decision
Deploy the 5 architectural divider variants from Feature 004 across the 6 scene thresholds:
1. **Threshold 1 (Prologue $\rightarrow$ Manifesto)**: `asymmetric-arc` (subtle sculptural curve from dark obsidian into warm classical tones).
2. **Threshold 2 (Manifesto $\rightarrow$ Works)**: `layered-plane` (architectural stepped plane leading into the gallery of exhibits).
3. **Threshold 3 (Works $\rightarrow$ Capabilities)**: `fluid-wave` (organic contour transitioning from project artefacts into disciplined engineering craft).
4. **Threshold 4 (Capabilities $\rightarrow$ Journey)**: `architectural-seam` (precision datum line transitioning from technical skills to human biographical narrative).
5. **Threshold 5 (Journey $\rightarrow$ Credentials)**: `layered-plane` (structured stone planes transitioning from the personal story to formal institutional achievements).
6. **Threshold 6 (Credentials $\rightarrow$ Epilogue)**: `ambient-basin` (elliptical illumination pool welcoming the visitor into the final transmission chamber).

### Rationale
- Each transition has an architectural rationale matching the narrative shift per PRD §5.5 and Constitution Principle 1.1.
- Eliminates any straight section dividing lines.
- Hardware-accelerated with zero cumulative layout shift.

### Alternatives Considered
- *Reusing the same divider at every threshold*: Rejected because PRD §5 explicitly mandates organic, varied architectural boundaries reflecting distinct narrative changes.

---

## Decision 4: Lean Verification Strategy (No Unit Test Suites)

### Decision
Verification is strictly conducted via static compilation integrity (`npm run build`) across all routes and empirical browser viewport inspection (responsiveness, contrast, reduced-motion compliance).

### Rationale
- Required by Constitution v1.1.0 Article X (Principles 10.2 & 10.3: Lean Verification Over Testing Ceremonies).
- Eliminates brittle mock harnesses and unit test maintenance burdens for visual presentation layers.

### Alternatives Considered
- *Generating Jest/Vitest unit test suites for React components*: Explicitly forbidden by Constitution Article X.

