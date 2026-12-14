<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:portfolio-architectural-rules -->
# Strict Class-A Font & Architectural Design Guardrails

1. **Strict 3-Role Font & Typographic Scale Guardrails (Ban `font-serif` & Sub-11px Micro-Text)**:
   - Exclusively use the 3 font variables loaded in `app/layout.tsx`:
     - **Role A — Display & Section Headings (`--font-space-grotesk`)**: Weights `700–800`, tracking `-0.035em`, leading `0.90–1.05`. Fixed scales: Hero Wordmark `clamp(4rem, 11vw, 10rem)`, Section H2 `clamp(2.25rem, 5vw, 4.5rem)` (supporting stepped `text-indent: clamp(4rem, 18vw, 15rem)` or `-90deg` vertical axis rotation), Row H3 `1.25rem–1.75rem`.
     - **Role B — Technical & Editorial Prose (`--font-geist-sans` / `font-sans`)**: Weight `400`, size `14px–16px`, leading `1.55`, constrained strictly to `30ch–45ch` measure (`58ch` max in longform reading).
     - **Role C — Coordinates & Monumental Numerals (`--font-geist-mono` / `font-mono`)**: `tabular-nums`. Inline coordinates: weight `500`, `11px–12px` uppercase, `tracking-[0.08em]` (never `<11px`). Baseline-clipped numerals (`01–04`): weight `700`, `clamp(3.75rem, 6.5vw, 6.5rem)`, `leading-[0.72]`, `translate-y-[16%]` clipped by an `overflow-hidden` wrapper resting cleanly on a `1px solid` hairline rule.
   - Explicitly ban `font-serif` (no serif typeface is loaded in `app/layout.tsx`) and ban ad-hoc font sizes outside these 3 roles.

2. **Zero Bubbly Cards & Strict `0px–4px` Radius Law**:
   - Ban `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, and `rounded-full` across all cards, containers, tags, badges, buttons, and media frames (`rounded-full` permitted strictly for subtle `1px` drafting circles or circular avatars).
   - Structural planes, covers, accordion rows, and overlapping spec sheets must be `0px` (`rounded-none`); small interactive buttons and form inputs may use `0px–2px` (`4px` max). Ban "box-inside-a-box" nesting.

3. **Standardized 3-Token Matte Palette (Zero Gradients, Blur Orbs & Neon Scatter)**:
   - Ban multi-stop metallic gradients (`linear-gradient(135deg, #000 -> #4a4a55)`), glassmorphic card blurs (`backdrop-blur`), multi-layer `inset` bevel shadows, `blur-3xl` glow orbs, and multi-hue Tailwind accents (`emerald`, `sky`, `blue`, `amber`, `purple`, `rose`, `teal`).
   - Exclusively use flat matte tokens: **Void** (`#0A0A0B` / `#121316`), **Paper** (`#F4F3EF` / muted `#8A8A8E`), **Single Signal Accent** (`#E63216` Vermilion, max 15% viewport area), and **1px Structural Hairlines** (`rgba(244,243,239,0.14)` on Dark / `rgba(10,10,11,0.14)` on Light).

4. **Strict Copy Economy & Inline Coordinates (Zero Pill Clouds)**:
   - Ban bloated status/filler tags (`Verified Build`, `Production-Tested Delivery`, `Digital Headquarters`, `Priority Channel`, `System Proven`, `Authenticated Record`, `Provenance`, `Epoch`).
   - Enforce copy budgets: Eyebrow Coordinates `2–3` words (`01 / WORK`), Headings `3–7` words, Descriptions max `2` concise sentences (`30ch–45ch`).
   - Render tech stacks and metadata exclusively as plain inline `Geist Mono` strings separated by middle dots or slashes (`Next.js · TypeScript · PostgreSQL`, max `4` items) — never inside bordered pills or `+N` counters.

5. **Total Ban on Decorative / Sparkling Icons & Emojis**:
   - Strictly **zero emojis** anywhere in JSX, copy, or documentation.
   - Ban decorative Lucide icons next to headings, badges, lists, cards, or inputs (`Sparkles`, `Cpu`, `Terminal`, `Cloud`, `Layers`, `Award`, `ShieldCheck`, `CheckCircle2`, `Calendar`, `Clock`, `Tag`, `BookOpen`, `Boxes`, `Activity`, `Info`, `AlertCircle`).
   - Permit only functional directional arrows (`↗`, `→`, `←`), essential nav/accordion toggles (`≡`, `×`, `+`, `−`), and primary contact/footer social links (GitHub, LinkedIn, Email).

6. **Standardized Unobstructed Covers (`16:10` & `4:5`)**:
   - Project covers (`16:10`) and editorial portraits (`4:5`) must be clean `0px` (`rounded-none`) rectangular plates with a `1px solid` hairline border and zero drop shadows.
   - Ban fake macOS 3-dot window headers, fake URL bars, background icon walls (`StudioWallPattern`), fake gold NFC chips, spinning radar cones, and floating stack stickers over imagery.

7. **Planar Elevation, Z-Axis Overlaps & Seam-Straddling Media**:
   - Achieve depth exclusively via contrasting matte plane splits (`#E63216` vs `#0A0A0B` vs `#F4F3EF`), Z-axis typographic stroke occlusion (`-webkit-text-stroke: 1.5px` layered across portrait cutouts), seam-straddling media plates, and non-blur planar overlaps (`1px`-bordered `#0A0A0B` plane overlapping `#E63216`).

8. **Fixed Nav Clearance, Honest Engineering Signals & Canonical Blueprint**:
   - Maintain top clearance (`pt-20 sm:pt-24 lg:pt-28`) below the fixed `0px` top datum nav bar.
   - Cite only verified engineering facts, verify all static image extensions on disk (`.webp` vs `.png`), and treat [DESIGN_THEORY_AND_LAYOUT_SCIENCE.md](file:///e:/Projects/portsite1/DESIGN_THEORY_AND_LAYOUT_SCIENCE.md) as the canonical visual blueprint.
<!-- END:portfolio-architectural-rules -->
