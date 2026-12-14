# Phased Execution Roadmap — Visual Appeal, Rounded Cards, Smooth Scroll & Mature Copy (Audit 002)

This actionable execution plan translates every finding in [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md) into four deterministic, zero-regression implementation phases.

---

## Phase 1: Smooth Scroll Physics & CSS Motion Unblocking

**Objective**: Ensure buttery-smooth scrolling, spring-damped horizontal card traversal, and uninterrupted CSS hover/ambient transitions on all devices and Windows configurations.

### 1.1 Remove the Global CSS Reduced-Motion Kill-Switch
- **File**: [app/globals.css](file:///e:/Projects/portsite1/app/globals.css#L336-L347)
- **Action**: Remove the `@media (prefers-reduced-motion: reduce)` block that forces `animation-duration: 0.001ms !important` and `transition-duration: 0.001ms !important` on `*`, `::before`, `::after`.

### 1.2 Add Spring Physics & Card Proportion Polish to Homepage Horizontal Gallery
- **File**: [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx)
- **Actions**:
  - Import `useSpring` from `framer-motion`.
  - Create `const smoothProgress = useSpring(scrollYProgress, { stiffness: 105, damping: 28, mass: 0.35 })`.
  - Drive horizontal translation `x` and the bottom progress bar from `smoothProgress` instead of raw linear `scrollYProgress`.
  - Upgrade `ProjectCard` outer radius from `rounded-xl` to `rounded-2xl`, increase padding from `p-3` to `p-4`, expand card height from `h-[282px]..h-[292px]` to `h-[320px] sm:h-[332px] lg:h-[340px]`, and upgrade the inner preview chamber to `rounded-xl` (`h-[142px] sm:h-[148px]`) with a subtle `1px solid rgba(255,255,255,0.12)` border and clickable `<Link href={`/projects/${project.slug}`}>` wrapper.

### 1.3 Streamline `/services` Hero Scroll Ergonomics
- **File**: [components/services/PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx#L637)
- **Action**: Reduce the outer scroll-lock container height from `lg:h-[320vh]` to `lg:h-[175vh]` (or single-screen interactive stage with auto-cycle/click switching) so visitors can smoothly transition into the 4 Service Pavilions without scrolling through 3+ screens of static left-column text.

---

## Phase 2: Rounded Card Geometry, Diffused Shadows & Corner-Screw Removal

**Objective**: Eliminate every sharp edge (`rounded-none`, `rounded-sm`, `rounded-md`) and harsh brutalist offset shadow (`shadow-[5px_5px_0px_...]`) across Case Studies, Writing Hub, and System pages, and remove cluttering corner screws.

### 2.1 Modernize `/projects/[slug]` Case Study Components
- **Files**:
  - [app/projects/[slug]/page.tsx](file:///e:/Projects/portsite1/app/projects/%5Bslug%5D/page.tsx)
  - [components/projects/CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx)
  - [components/projects/CaseStudySection.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudySection.tsx)
  - [components/projects/ArchitectureDiagram.tsx](file:///e:/Projects/portsite1/components/projects/ArchitectureDiagram.tsx)
  - [components/projects/AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx)
  - [app/projects/[slug]/not-found.tsx](file:///e:/Projects/portsite1/app/projects/%5Bslug%5D/not-found.tsx)
- **Actions**:
  - Replace all `rounded-sm` and `rounded-md` card/section containers with `rounded-2xl` / `rounded-3xl`.
  - Replace all brutalist offset block shadows (`shadow-[4px_4px_0px_#18181b]`, `shadow-[5px_5px_0px_#18181b]`, `shadow-[4px_4px_0px_#1877F2]`, `shadow-[6px_6px_0px_#1877F2]`) with organic diffused 3D morphic shadows (`0 16px 38px -8px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)`).
  - Replace parchment/Lapis Lazuli colors (`bg-[#FBF9F5]`, `#1877F2`, `#B89A62`) and `font-serif` headings with the portfolio's dark obsidian/zinc studio palette (`#0c0d12`, `#14151c`, emerald/sky accents) and Space Grotesk typography.
  - Upgrade all tech stack chips to `rounded-full` (`px-3 py-1 text-[11px]`) and CTA buttons to `rounded-xl`.

### 2.2 Upgrade Writing Hub & Article Reader (`/writing` & `/writing/[slug]`)
- **Files**:
  - [components/WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx)
  - [app/writing/[slug]/page.tsx](file:///e:/Projects/portsite1/app/writing/%5Bslug%5D/page.tsx)
- **Actions**:
  - Upgrade article cards in `WritingHub.tsx` to `rounded-2xl` morphic obsidian cards with soft corner luminescence, diffused elevation, and `rounded-full` track/tag pills.
  - Upgrade track badges, tag chips, author footer card (`rounded-2xl`), and CTA button (`rounded-xl`) in `app/writing/[slug]/page.tsx`.

### 2.3 Round and Soften System Pages (`error.tsx`, `not-found.tsx`, `loading.tsx`)
- **Files**:
  - [app/error.tsx](file:///e:/Projects/portsite1/app/error.tsx)
  - [app/not-found.tsx](file:///e:/Projects/portsite1/app/not-found.tsx)
  - [app/loading.tsx](file:///e:/Projects/portsite1/app/loading.tsx)
- **Actions**:
  - Replace `0px` sharp borders and `shadow-[8px_8px_0px_...]` brutalist shadows with `rounded-2xl` cards, diffused shadows, `rounded-xl` action buttons, and clear human-friendly status copy.

### 2.4 Remove Decorative Corner Screws from Rounded Cards
- **Files**:
  - [components/projects/ZigZagProjectCard.tsx](file:///e:/Projects/portsite1/components/projects/ZigZagProjectCard.tsx#L46-L57)
  - [components/sections/Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx#L38-L49) (and L159–164, L216–221)
  - [components/sections/About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx#L114-L125)
  - [components/services/EngagementStandards.tsx](file:///e:/Projects/portsite1/components/services/EngagementStandards.tsx#L116-L118)
- **Action**: Remove the absolute-positioned corner screw divs so the `rounded-2xl` card corners and inner content breathe cleanly.

---

## Phase 3: Practical Executive Copy & Mature Pill-Tag Typography

**Objective**: Replace cryptic sci-fi/terminal labels and Latin subtitles with executive engineering language, and raise all sub-9px micro-tags to legible `10px–11px` `rounded-full` pills.

### 3.1 Executive Copy & Practical Labels Sweep
Apply the copy transformations detailed in Section 4.1 of [VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md](file:///e:/Projects/portsite1/AUDIT/002/VISUAL_APPEAL_AND_PRESENTATION_AUDIT.md) across:
- [components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx) (`View Selected Work`, `Start a Conversation`, `Production-Tested Delivery`)
- [components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx) (`Engineering Philosophy`, `How I Architect & Ship Systems`)
- [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx) (`Selected Works`, `Project 01 / 10`, `Selected Case Studies`)
- [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx) (`Core Capabilities & Stack`, `01`–`04`)
- [components/sections/Journey.tsx](file:///e:/Projects/portsite1/components/sections/Journey.tsx) (`Career & Academic Timeline`, `Stage 01`–`Stage 05`, `Milestone 01 • Verified`)
- [components/sections/Credentials.tsx](file:///e:/Projects/portsite1/components/sections/Credentials.tsx) (`Certifications & Accreditations`, `Verified Certifications (11)`)
- [components/sections/Connect.tsx](file:///e:/Projects/portsite1/components/sections/Connect.tsx) (`Available for Projects & Roles`)
- [components/services/PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx) (`Engineering Services • 01 / 04`, `Architecture Preview`, `Simulate Flow`)
- [components/services/EngagementStandards.tsx](file:///e:/Projects/portsite1/components/services/EngagementStandards.tsx) (`Working Standards & Delivery Guarantees`)
- [components/projects/ZigZagProjectCard.tsx](file:///e:/Projects/portsite1/components/projects/ZigZagProjectCard.tsx) & [components/projects/ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx) (`Project 01`, `Project Archive • 10 Verified Systems`)
- [app/projects/[slug]/page.tsx](file:///e:/Projects/portsite1/app/projects/%5Bslug%5D/page.tsx) (Replace all 7 Latin subtitles with clear English engineering subtitles)
- [app/about/page.tsx](file:///e:/Projects/portsite1/app/about/page.tsx) & [components/sections/Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx) (`About • Muhammad Hamza Ahmad`, `Engineering Background & Credentials`, `Milestone 01`)

### 3.2 Upgrade Micro-Tags (`6.5px–8.5px`) to Legible Pill Chips (`10px–11px` + `rounded-full`)
- **Target Files**: `Projects.tsx`, `Capabilities.tsx`, `Journey.tsx`, `Credentials.tsx`, `Connect.tsx`, `ZigZagProjectCard.tsx`, `About.tsx`.
- **Action**: Convert sharp `rounded` / `rounded-md` tag spans to `rounded-full` pills and bump `text-[6.5px]`..`text-[8.5px]` to `text-[9.5px] sm:text-[10px]` or `text-[10px] sm:text-[11px]` while preserving the single-row chip budget (`slice(0, 3)` + `+N` counter).

---

## Phase 4: Dead Archetype Purge & Build Verification

**Objective**: Remove the 8 remaining orphaned files and verify a zero-error production build across all 23 static routes.

### 4.1 Delete 8 Orphaned Files
1. `components/projects/archetypes/MonumentCard.tsx`
2. `components/projects/archetypes/EditorialSplitCard.tsx`
3. `components/projects/archetypes/FullBleedCard.tsx`
4. `components/projects/archetypes/TechnicalExhibitCard.tsx`
5. `components/projects/archetypes/CompactArchiveCard.tsx`
6. `lib/transitions.ts`
7. `lib/tokens/unimode.ts`
8. `components/Section.tsx`

### 4.2 Production Build & Route Verification
- Run `npx tsc --noEmit` and `npm run build` to verify all 23 static routes compile cleanly with zero TypeScript or Turbopack errors.
