# Research & Architecture Decisions: Project Case Study Exhibition Hub

**Feature**: `006-project-case-studies`  
**Date**: 2026-11-13  
**Status**: Completed & Ratified

---

## Decision 1: Next.js Dynamic Static Generation (`/projects/[slug]`)

### Decision
Implement `/projects/[slug]` as a dynamic route utilizing `generateStaticParams()` in `app/projects/[slug]/page.tsx` to pre-render all verified project case studies into static HTML during `npm run build`.

### Rationale
- Complies with Next.js App Router best practices (`generateStaticParams` ensures static HTML generation without runtime server dependencies).
- Ensures sub-second global page loads and perfect SEO/OpenGraph metadata per case study.
- Gracefully handles invalid slugs via Next.js `notFound()`.

### Alternatives Considered
- *Client-side query parameter routing (`/projects?slug=...`)*: Rejected because it prevents deep static pre-rendering, degrades SEO, and breaks clean URL hierarchy.
- *Server-side on-demand rendering (`dynamic = 'force-dynamic'`)*: Rejected because all project data is statically verified content; static generation is significantly faster and more reliable.

---

## Decision 2: Centralized Case Study Data Store (`lib/case-studies.ts`)

### Decision
Create a dedicated, strongly typed data module `lib/case-studies.ts` that exports:
1. `CASE_STUDIES: readonly ProjectCaseStudy[]` with complete 7-part architectural content for verified candidate projects.
2. Query helpers: `getCaseStudyBySlug(slug: string)`, `getAllCaseStudySlugs()`, `getAdjacentCaseStudies(slug: string)`.

### Rationale
- Keeps `lib/profile.ts` clean for concise portfolio summaries while giving deep technical case studies their own rich data domain.
- Enforces strict TypeScript typing across all seven architectural sections: Brief, Objective, Architecture, Craft, Challenge, Result, Evidence.

### Alternatives Considered
- *MDX files per project*: Rejected because the project already uses TypeScript object models for data structures (`lib/profile.ts`, `lib/chapters.ts`), providing strict type safety, zero build-time MDX compilation overhead, and seamless integration with React components.

---

## Decision 3: Five Curated Presentation Archetypes (PRD §7.2)

### Decision
Implement the five presentation archetypes defined in PRD §7.2 through modular component renderers:
1. **Monument**: Expansive visual framing with large typography and highlighted metrics (e.g. Aperture, StockEase).
2. **Editorial Split**: Asymmetric side-by-side technical explanation and visual interface evidence (e.g. Climate Tracker, Japan Business Directory).
3. **Full Bleed**: Immersive visual application presentation (e.g. Flavourz, JoyCart).
4. **Technical Exhibit**: System architecture, data flow diagram, and engineering hurdle focus (e.g. Global Mart, Essentify+).
5. **Compact Archive**: Streamlined architectural record for foundational/academic systems (e.g. FrenzyFlix, Farm@UAF).

### Rationale
- Directly fulfills PRD §7 and Constitution Principle 1.4 ("No Generic Portfolio Patterns").
- Eliminates monotonous card grids by adapting presentation to each project's distinct engineering character.

### Alternatives Considered
- *Single universal card template*: Rejected as a direct violation of PRD §7 and Constitution Principle 1.4.

---

## Decision 4: Visual Language & Natural Stone Aesthetic

### Decision
Apply the refined natural mineral stone slab styling (`bg-[#FBF9F5]` / `dark:bg-[#121316]`), solid black inner plaques (`bg-black dark:bg-[#0A0A0C]`), and cobalt/lapis lazuli datum seams (`#1877F2`) across all case study pages and archetype cards.

### Rationale
- Harmonizes with the refined visual direction established in Feature 005.
- Provides deep tactile contrast without artificial or sterile white surfaces.

---

## Decision 5: Lean Verification Strategy

### Decision
Verification relies strictly on static compilation integrity (`npm run build` validating all dynamic routes) and empirical browser viewport inspection (responsiveness, contrast, and navigation).

### Rationale
- Mandated by Constitution v1.1.0 Article X (Lean Verification Over Testing Ceremonies).
- Zero automated unit test suites or mock harnesses.

