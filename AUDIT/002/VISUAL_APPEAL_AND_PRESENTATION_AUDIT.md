# Visual Appeal, Rounded Geometry, Smooth Scroll & Mature Presentation Audit (Audit 002)

**Audit ID**: `AUDIT-002-VISUAL-BROADCAST`  
**Audit Date**: November 2026  
**Target Repository**: `e:\Projects\portsite1`  
**Scope**: Full-stack visual, geometric, typographic, scroll-physics, and editorial copy audit across all 23 routes (`app/`, `components/`, `lib/`)  
**Core Mandate**:
1. **Rounded, Softly Elevated Card Geometry** — Eliminate sharp corners (`rounded-none`, `rounded-sm`, `rounded`, `rounded-md`), harsh brutalist block offset shadows (`shadow-[5px_5px_0px_...]`), and cluttering corner screws in favor of continuous curvature (`rounded-2xl` / `rounded-3xl`) and diffused 3D depth.
2. **Clean, Formatted Smooth Scrolls** — Eliminate CSS reduced-motion kill-switches, linear scroll stiffness, and multi-screen scroll traps (`320vh` header locks) in favor of spring-damped motion and natural scroll ergonomics.
3. **Practical Display Words, Readable Tags & Mature Screen Presentation** — Replace cryptic sci-fi/terminal underscore jargon, pretentious Latin subtitles, and illegible micro-tags (`6.5px–8px`) with executive engineering language and clean `10px–11px` pill chips (`rounded-full`).

---

## 1. Executive Summary & Visual Maturity Scorecard

While the portfolio's core 3D WebGL artifacts and 7-scene homepage sequence establish a strong foundation, a line-by-line inspection reveals **five systemic fractures** where older design iterations (Brutalist Parchment/Lapis Lazuli, Industrial Sci-Fi Terminal, and Flat Boilerplate) collide with the target **Mature 3D Studio Atelier** aesthetic.

| Audit Dimension | Current Score | Severity | Primary Root Cause |
| :--- | :---: | :---: | :--- |
| **1. Card Curvature & Shadow Cohesion** | **54 / 100** | 🔴 Critical | `/projects/[slug]`, `error.tsx`, `not-found.tsx`, and 5 archetype cards still use sharp `rounded-sm`/`rounded-md` corners and brutalist offset block shadows (`shadow-[5px_5px_0px_#18181b]`, `shadow-[4px_4px_0px_#1877F2]`). |
| **2. Smooth Scroll & Motion Physics** | **60 / 100** | 🔴 Critical | `app/globals.css` (L336–347) contains a `@media (prefers-reduced-motion: reduce)` rule that forces `0.001ms !important` on all CSS transitions/animations when Windows OS animations are off; `Projects.tsx` uses raw linear `useTransform` without spring damping; `PavilionHeader.tsx` traps users in a `320vh` scroll lock. |
| **3. Tag Ergonomics & Micro-Typography** | **58 / 100** | 🟠 High | Tech stack and metadata chips across `Projects.tsx`, `Capabilities.tsx`, `Journey.tsx`, `Credentials.tsx`, and `Connect.tsx` use `6.5px–8.5px` text inside sharp `rounded` / `rounded-md` boxes instead of readable `10px–11px` `rounded-full` pills. |
| **4. Practical Display Copy & Tone** | **62 / 100** | 🟠 High | Overuse of faux-terminal underscore strings (`SOLUTIONS_MATRIX`, `DISPATCH_DECK`, `OPERATIONAL_STANDARDS`, `VERIFIED_ENGINEERING_RECORD`), surveyor metaphors (`00 YD • FOUNDATION`), and Latin case-study subtitles (`Origines & Necessitas`). |
| **5. Dead Archetypes & Primitive Adoption** | **65 / 100** | 🟡 Medium | 8 additional orphaned files (`components/projects/archetypes/*`, `lib/transitions.ts`, `lib/tokens/unimode.ts`, `components/Section.tsx`) remain in the tree, while rebuilt `Card.tsx` and `Button.tsx` have 0 imports. |

---

## 2. Deep-Dive Finding 1: Sharp Edges, Brutalist Shadows & Visual Fragmentation

### 2.1 Un-Migrated Case Study Pages (`/projects/[slug]`)
When a visitor clicks **Case Study ↗** on any project from the homepage or `/projects`, they are taken to `/projects/[slug]`, which renders an entirely different, un-migrated brutalist visual theme:

| File | Lines | Exact Issue Found | Target Remediation |
| :--- | :---: | :--- | :--- |
| [app/projects/[slug]/page.tsx](file:///e:/Projects/portsite1/app/projects/%5Bslug%5D/page.tsx) | L144, L169, L190, L228, L245, L256 | Uses `rounded-sm` tech tags, `rounded` challenge boxes, and `rounded-sm` CTA buttons with harsh `#1877F2` offset shadows (`shadow-[4px_4px_0px_#1877F2]` and `shadow-[4px_4px_0px_#18181b]`). | Upgrade containers to `rounded-2xl`, inner callouts to `rounded-xl`, tech tags to `rounded-full` (`11px`), and CTAs to `rounded-xl` tactile buttons with diffused shadows. |
| [components/projects/CaseStudyHeader.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudyHeader.tsx) | L40, L78, L81, L91, L101, L122, L153, L164 | Uses `rounded-sm` category badge (`shadow-[2px_2px_0px_#1877F2]`), `rounded-md` metadata cards with `bg-[#FBF9F5] dark:bg-[#121316]` and `shadow-[4px_4px_0px_#18181b]`, `rounded-sm` icon boxes, and `font-serif` headings. | Replace with `rounded-2xl` obsidian/metallic cards, `rounded-full` status pills, `rounded-xl` icon wells, Space Grotesk headings, and diffused elevation (`0 12px 32px -6px rgba(0,0,0,0.35)`). |
| [components/projects/CaseStudySection.tsx](file:///e:/Projects/portsite1/components/projects/CaseStudySection.tsx) | L34–68 | Outer section card uses `rounded-md border border-black/20 bg-[#FBF9F5] shadow-[5px_5px_0px_#18181b] dark:bg-[#121316] dark:shadow-[5px_5px_0px_#000000]` with a solid black header bar and gold/blue accents (`#B89A62`, `#1877F2`). | Redesign as a clean `rounded-2xl` or `rounded-3xl` studio card (`#0d0e12` with `border-white/12` and diffused 3D shadow), with a refined header strip and practical English subtitles. |
| [components/projects/ArchitectureDiagram.tsx](file:///e:/Projects/portsite1/components/projects/ArchitectureDiagram.tsx) | L16, L40–52, L66, L76 | Outer shell uses `rounded-md`; module cards use `rounded` with `shadow-[3px_3px_0px_#1877F2]` on hover; icon boxes and tech badges use `rounded-sm`. | Upgrade outer shell to `rounded-2xl`, module nodes to `rounded-xl` with soft emerald/sky glow on hover, and tech chips to `rounded-full`. |
| [components/projects/AdjacentProjectRail.tsx](file:///e:/Projects/portsite1/components/projects/AdjacentProjectRail.tsx) | L29, L47, L56, L74, L81, L98 | Previous/Next cards use `rounded-md` with `shadow-[4px_4px_0px_#18181b] hover:shadow-[6px_6px_0px_#1877F2]` and a sharp `h-[2px] bg-[#1877F2]` top line; bottom CTA uses `rounded-md` with `shadow-[6px_6px_0px_#1877F2]` and a `rounded-sm` button. | Upgrade Previous/Next cards and Consultation banner to `rounded-2xl` / `rounded-3xl` morphic obsidian cards with `rounded-xl` pill buttons and soft specular borders. |
| [app/projects/[slug]/not-found.tsx](file:///e:/Projects/portsite1/app/projects/%5Bslug%5D/not-found.tsx) | L10, L29 | Uses `shadow-[4px_4px_0px_#1877F2]` and `rounded-sm` button. | Align with unified `rounded-2xl` card and `rounded-xl` tactile button. |

### 2.2 Sharp 90-Degree Corners on System Boundaries (`error.tsx`, `not-found.tsx`, `loading.tsx`)
- **[app/error.tsx](file:///e:/Projects/portsite1/app/error.tsx#L33)**: Uses `border-2 border-foreground/80 bg-surface/50 p-8 sm:p-12 shadow-[8px_8px_0px_rgba(0,0,0,0.8)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.8)]` with **zero border-radius** (`0px` sharp corners) and sharp square buttons (L63, L70).
- **[app/not-found.tsx](file:///e:/Projects/portsite1/app/not-found.tsx#L19)**: Identical `0px` sharp corners and `8px_8px_0px` white brutalist block shadow.
- **[app/loading.tsx](file:///e:/Projects/portsite1/app/loading.tsx#L17)**: Uses `0px` sharp corners with L-shaped corner crosshair ticks.

### 2.3 Flat Boilerplate Cards in Writing Hub (`/writing` & `/writing/[slug]`)
- **[components/WritingHub.tsx](file:///e:/Projects/portsite1/components/WritingHub.tsx#L71)**: Article cards use `rounded-xl border border-border bg-background hover:border-foreground/40 shadow-sm` with square `rounded` track badges (L75). Compared to the rich 3D depth of the Homepage and Services page, `/writing` looks like an unstyled template.
- **[app/writing/[slug]/page.tsx](file:///e:/Projects/portsite1/app/writing/%5Bslug%5D/page.tsx#L71-L124)**: Uses `rounded` (`4px`) track and tag badges and a `rounded-md` footer button.

### 2.4 Decorative Corner Screws Cluttering Rounded Cards
Four components manually render 2 to 4 absolute-positioned "machined hex screws" at the corners of `rounded-2xl` cards:
- [components/projects/ZigZagProjectCard.tsx](file:///e:/Projects/portsite1/components/projects/ZigZagProjectCard.tsx#L46-L57) (4 corner screws)
- [components/sections/Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx#L38-L49) (4 corner screws on `MilestoneCard`, 2 top screws on `B.S. Computer Science` and `Coursework` cards at L159–164, L216–221)
- [components/sections/About.tsx](file:///e:/Projects/portsite1/components/sections/About.tsx#L114-L125) (4 corner screws on each Manifesto card)
- [components/services/EngagementStandards.tsx](file:///e:/Projects/portsite1/components/services/EngagementStandards.tsx#L116-L118) (1 top-left screw on each SLA card)

**Why this hurts visual appeal**: Placing tiny circular screw divs at `top-3 left-3` inside a `rounded-2xl` card causes geometric tension with the corner radius and collides visually with inner header badges (requiring awkward hacks like `pl-3` on L122 of `EngagementStandards.tsx`). Removing them immediately makes the cards look cleaner, rounder, and more refined.

---

## 3. Deep-Dive Finding 2: Smooth Scroll Physics, CSS Kill-Switches & Scroll Ergonomics

### 3.1 The Global CSS Animation Kill-Switch in `app/globals.css`
In [app/globals.css](file:///e:/Projects/portsite1/app/globals.css#L336-L347):
```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
```
**Impact**: On Windows 10/11, whenever a user disables Windows OS window animations ("Show animations in Windows" / "Animate controls and elements inside windows" for snappy desktop performance), Chromium activates `@media (prefers-reduced-motion: reduce)`. Because of the `!important` rule above, **every single CSS transition (`transition-all duration-300`), card hover lift (`hover:-translate-y-1.5`), image zoom (`group-hover:scale-105`), and status pulse (`animate-pulse`) across the entire website is killed instantly**.
**Remediation**: Remove the aggressive `*, *::before, *::after { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }` block from `app/globals.css` so hover transitions and ambient micro-animations remain smooth across all Windows configurations.

### 3.2 Linear Un-Damped Horizontal Scroll in Scene III (`Projects.tsx`)
In [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx#L64-L74):
```tsx
const { scrollYProgress } = useScroll({
  target: sectionRef,
  offset: ["start start", "end end"],
});

const x = useTransform(
  scrollYProgress,
  [0, 1],
  [0, -maxScrollDistance]
);
```
**Impact**:
1. Because `scrollYProgress` is fed directly into `useTransform` without a `useSpring` physics damper, scrolling with a notched mouse wheel causes the horizontal project track to step rigidly with each wheel notch rather than gliding smoothly to a rest.
2. In addition, the progress bar at the bottom of `Projects.tsx` (L322–339) also binds directly to raw `scrollYProgress` rather than a spring-smoothed value.
3. The cards inside `Projects.tsx` (L375) are constrained to `h-[282px] sm:h-[288px] lg:h-[292px]` with `rounded-xl` and `p-3`, leaving massive empty vertical space inside the `100dvh` desktop sticky container while cramping the card's title, tagline, and preview image (`h-[118px]`).

**Remediation**:
- Wrap `scrollYProgress` in `const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, mass: 0.35 })` and drive both `x` and the footer progress indicator from `smoothProgress`.
- Expand the card geometry to `rounded-2xl`, `p-4`, `h-[330px] sm:h-[345px] lg:h-[360px]`, with a taller `h-[155px] sm:h-[165px]` `rounded-xl` preview frame and softer borders.

### 3.3 The `320vh` Scroll Trap in `/services` (`PavilionHeader.tsx`)
In [components/services/PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx#L607-L638):
- The outer wrapper sets `lg:h-[320vh]` with a sticky `lg:h-[100dvh]` inner section so that vertical scrolling switches `activeIdx` from `0` to `3` on the right-hand instrument card while the left-hand hero text stays completely static for **3.2 full viewport heights**!
- A client or recruiter visiting `/services` has to scroll through more than three screens of unchanged hero text before they can even reach the first service section (`AISystemsPavilion`).
- **Remediation**: Reduce the scroll track on `PavilionHeader.tsx` to a natural single-screen hero (`lg:h-auto lg:min-h-[92dvh]`) with an auto-cycling (pausable on hover/click) or click-switched interactive instrument, or a compact `150vh` track, so visitors immediately flow into the 4 Service Pavilions without feeling stuck.

---

## 4. Deep-Dive Finding 3: Practical Display Words, Tags & Mature Presentation

### 4.1 Complete Inventory of Cryptic Jargon to Replace with Practical Engineering Copy
To make the portfolio broadcast-ready for CTOs, engineering managers, and product founders, cryptic pseudo-terminal labels and theatrical/Latin strings should be replaced with confident, practical engineering terminology:

| File | Line | Current Cryptic / Theatrical String | Recommended Mature / Practical Copy |
| :--- | :---: | :--- | :--- |
| [components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx) | L102 | `Examine Project Exhibits` | `View Selected Work` |
| [components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx) | L114 | `Schedule Scope` | `Start a Conversation` |
| [components/sections/Hero.tsx](file:///e:/Projects/portsite1/components/sections/Hero.tsx) | L86 | `Verified Shipments` | `Production-Tested Delivery` |
| [components/sections/Manifesto.tsx](file:///e:/Projects/portsite1/components/sections/Manifesto.tsx) | L115, L125 | `Scene II • The Manifesto` / `The Philosophical Triptych` | `Engineering Philosophy` / `How I Architect & Ship Systems` |
| [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx) | L153, L229 | `Scene III • Gallery` / `EXHIBIT [ 01 / 10 ]` | `Selected Works` / `Project 01 / 10` |
| [components/sections/Projects.tsx](file:///e:/Projects/portsite1/components/sections/Projects.tsx) | L303, L524 | `HORIZONTAL EXHIBITION` / `PROJECT 01` | `Selected Case Studies` / `01 • Verified Build` |
| [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx) | L740 | `Scene IV • Disciplines & Technical Depth` | `Core Capabilities & Stack` |
| [components/sections/Capabilities.tsx](file:///e:/Projects/portsite1/components/sections/Capabilities.tsx) | L631, L645, L659, L673 | `IV.A`, `IV.B`, `IV.C`, `IV.D` | `01`, `02`, `03`, `04` |
| [components/sections/Journey.tsx](file:///e:/Projects/portsite1/components/sections/Journey.tsx) | L72–76 | `00 YD • FOUNDATION`, `25 YD • EMPIRICAL`, `50 YD • SYSTEMS CORE`, `75 YD • CLOUD & HACKATHONS`, `100 YD • AGENTIC ARCHITECT` | `Stage 01 • Foundations`, `Stage 02 • Scientific Inquiry`, `Stage 03 • Computer Science`, `Stage 04 • Cloud & Full-Stack`, `Stage 05 • AI Systems` |
| [components/sections/Journey.tsx](file:///e:/Projects/portsite1/components/sections/Journey.tsx) | L148, L314 | `Scene V • The Trajectory` / `PROVENANCE • PHASE 01` | `Career & Academic Timeline` / `Milestone 01 • Verified` |
| [components/sections/Credentials.tsx](file:///e:/Projects/portsite1/components/sections/Credentials.tsx) | L110, L169, L248 | `Scene VI • The Credential Chamber` / `COLLECTIVE CREDENTIAL MATRIX • 11 TILES` / `11 / 11 VALIDATED ON DISK` | `Certifications & Accreditations` / `Verified Certifications (11)` / `11 Verified Institutional Certificates` |
| [components/sections/Connect.tsx](file:///e:/Projects/portsite1/components/sections/Connect.tsx) | L272 | `OPEN FOR COMMISSIONS` | `Available for Projects & Roles` |
| [components/services/PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx) | L148, L706 | `DISPATCH_DECK • AI AGENTS` / `SOLUTIONS_MATRIX • SCROLL TO SWITCH [01/04]` | `Architecture Preview • AI Agents` / `Engineering Services • 01 / 04` |
| [components/services/PavilionHeader.tsx](file:///e:/Projects/portsite1/components/services/PavilionHeader.tsx) | L589 | `DISPATCH` | `Simulate Flow` |
| [components/services/EngagementStandards.tsx](file:///e:/Projects/portsite1/components/services/EngagementStandards.tsx) | L53 | `OPERATIONAL_STANDARDS • HYGIENE_AND_SLAS` | `Working Standards & Delivery Guarantees` |
| [components/projects/ZigZagProjectCard.tsx](file:///e:/Projects/portsite1/components/projects/ZigZagProjectCard.tsx) | L157 | `EXHIBIT 01` | `Project 01` |
| [components/projects/ProjectGalleryHeader.tsx](file:///e:/Projects/portsite1/components/projects/ProjectGalleryHeader.tsx) | L39 | `Curated Exhibition • 10 Production Systems` | `Project Archive • 10 Verified Systems` |
| [app/projects/[slug]/page.tsx](file:///e:/Projects/portsite1/app/projects/%5Bslug%5D/page.tsx) | L76, L95, L112, L137, L166, L206, L224 | Latin subtitles: `Origines & Necessitas`, `Scopus & Finis`, `Forma & Structura`, `Ars & Instrumenta`, `Difficultas & Solutio`, `Effectus & Veritas`, `Testimonium & Codicis` | Practical English subtitles: `Problem & Context`, `Goals & Requirements`, `System Architecture`, `Stack & Implementation`, `Engineering Trade-offs`, `Production Outcomes`, `Deployment & Source Code` |
| [app/about/page.tsx](file:///e:/Projects/portsite1/app/about/page.tsx) | L44, L118 | `DOSSIER • MUHAMMAD HAMZA AHMAD` / `VERIFIED_ENGINEERING_RECORD` | `About • Muhammad Hamza Ahmad` / `Engineering Background & Credentials` |
| [components/sections/Education.tsx](file:///e:/Projects/portsite1/components/sections/Education.tsx) | L63 | `EPOCH 01` | `Milestone 01` |
| [app/error.tsx](file:///e:/Projects/portsite1/app/error.tsx) | L39, L50, L66, L73 | `SYSTEM_EXCEPTION_TRAP`, `FATAL_RENDER_FAULT`, `Re-execute Pipeline`, `Canvas Safe Mode` | `Unexpected Application Error`, `Something went wrong while loading this view`, `Try Again`, `Back to Home` |
| [app/not-found.tsx](file:///e:/Projects/portsite1/app/not-found.tsx) | L39, L50, L66 | `ERR_COORDINATE_NOT_FOUND`, `SIGNAL_LOST: The requested routing vector...`, `Return to Canvas` | `Page Not Found (404)`, `The page you're looking for doesn't exist or has moved.`, `Back to Home` |
| [app/loading.tsx](file:///e:/Projects/portsite1/app/loading.tsx) | L29, L33, L53 | `SYS_PIPELINE`, `INITIALIZING_STREAM`, `BUFF_READY: OK` | `Loading`, `Preparing view...`, `Hamza Ahmad Portfolio` |

### 4.2 Micro-Typography & Tag Chip Standardization
Across several components, tag chips use font sizes between `6.5px` and `8.5px` (`text-[6.5px]`, `text-[7px]`, `text-[7.5px]`, `text-[8px]`) and sharp `rounded` (`4px`) or `rounded-md` (`6px`) corners:
- **Sub-9px Text Locations**:
  - `components/sections/Projects.tsx`: `text-[7.5px]` status badge (L422, L436), `text-[7.5px]` year/role badge (L474), `text-[7.5px]` tech stack chips (L500).
  - `components/sections/Capabilities.tsx`: `text-[8px]` tool chips (L863, L875).
  - `components/sections/Journey.tsx`: `text-[8px]` tag (L267), `text-[7.5px]` yard label (L275), `text-[8px]` provenance footer (L304).
  - `components/sections/Credentials.tsx`: `text-[7px]` tile index (L210), `text-[6.5px]` issuer name (L238), `text-[8px]` skill chips (L353).
  - `components/sections/Connect.tsx`: `text-[7px]` email/WhatsApp label (L325, L361), `text-[7.5px]` copy button & focus tags (L335, L425).
- **Standardization Target**:
  - **Minimum Tag Font Size**: `10px` (`text-[10px]` or `text-[11px]`) for all tech stack chips, role badges, and metadata pills.
  - **Unified Tag Shape**: `rounded-full` (pill curvature) or `rounded-lg` (`8px`) with `px-2.5 py-0.5` or `px-3 py-1`, subtle border (`border-white/14`), and single-row flex truncation (`flex items-center gap-1.5 overflow-hidden whitespace-nowrap`).

---

## 5. Deep-Dive Finding 4: Remaining Orphaned Files & Primitive Adoption

Even after Phase 001's cleanup, **8 additional orphaned files** remain in the codebase with **0 imports**:
1. [components/projects/archetypes/MonumentCard.tsx](file:///e:/Projects/portsite1/components/projects/archetypes/MonumentCard.tsx) (Dead brutalist card)
2. [components/projects/archetypes/EditorialSplitCard.tsx](file:///e:/Projects/portsite1/components/projects/archetypes/EditorialSplitCard.tsx) (Dead brutalist card)
3. [components/projects/archetypes/FullBleedCard.tsx](file:///e:/Projects/portsite1/components/projects/archetypes/FullBleedCard.tsx) (Dead brutalist card)
4. [components/projects/archetypes/TechnicalExhibitCard.tsx](file:///e:/Projects/portsite1/components/projects/archetypes/TechnicalExhibitCard.tsx) (Dead brutalist card)
5. [components/projects/archetypes/CompactArchiveCard.tsx](file:///e:/Projects/portsite1/components/projects/archetypes/CompactArchiveCard.tsx) (Dead brutalist card)
6. [lib/transitions.ts](file:///e:/Projects/portsite1/lib/transitions.ts) (Dead transition config referencing deprecated wave dividers)
7. [lib/tokens/unimode.ts](file:///e:/Projects/portsite1/lib/tokens/unimode.ts) (Dead token dictionary)
8. [components/Section.tsx](file:///e:/Projects/portsite1/components/Section.tsx) (Unused wrapper)

Removing these 8 dead files eliminates the remaining brutalist code debt and keeps the component tree lean.

---

## 6. Summary of Recommended Action Tracks

See [PHASED_EXECUTION_ROADMAP.md](file:///e:/Projects/portsite1/AUDIT/002/PHASED_EXECUTION_ROADMAP.md) in this directory for the step-by-step implementation sequence across 4 deterministic phases:
- **Phase 1 — Smooth Scroll Physics & Global CSS Motion Unblocking** (`app/globals.css`, `Projects.tsx`, `PavilionHeader.tsx`)
- **Phase 2 — Rounded Geometry & Diffused Shadow Unification** (`/projects/[slug]` suite, `WritingHub.tsx`, `app/writing/[slug]/page.tsx`, `error.tsx`, `not-found.tsx`, `loading.tsx`, and corner-screw removal)
- **Phase 3 — Practical Executive Copy & Mature Pill-Tag Typography** (`Hero.tsx`, `Manifesto.tsx`, `Projects.tsx`, `Capabilities.tsx`, `Journey.tsx`, `Credentials.tsx`, `Connect.tsx`, `Education.tsx`, `About.tsx`, `PavilionHeader.tsx`, `EngagementStandards.tsx`, `ZigZagProjectCard.tsx`)
- **Phase 4 — Dead Archetype Purge & Final Production Build Verification** (Delete 8 orphaned files + run `next build` across all 23 routes)
