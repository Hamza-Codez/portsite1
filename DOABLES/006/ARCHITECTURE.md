# Technical Architecture Specification — Phase 006: Practical Executive Copy & Mature Pill-Tag Typography

**Document ID**: `DOABLES/006/ARCHITECTURE.md`  
**Phase**: 006 (Audit 002 — Phase 3)  
**Status**: APPROVED FOR IMPLEMENTATION  

---

## 1. Architectural Changes Overview

```mermaid
flowchart TD
    subgraph Copy_Sweep["1. Practical Executive Copy Normalization"]
        Jargon["Sci-Fi / Terminal / Museum / Latin Jargon<br/>('SOLUTIONS_MATRIX', 'DISPATCH_DECK', '00 YD', 'Origines & Necessitas')"]
        Executive["Mature Engineering Terminology<br/>('Engineering Services', 'Architecture Preview', 'Stage 01', 'Problem & Context')"]
        Jargon -->|Normalized to| Executive
    end

    subgraph Tag_System["2. Unified Pill-Tag Typography System"]
        MicroTags["6.5px - 8.5px text in sharp rounded / rounded-md boxes"]
        PillTags["10px - 11px text in rounded-full pills<br/>(Single-row budget + '+N' counter preserved per Rule 3)"]
        MicroTags -->|Upgraded to| PillTags
    end
```

---

## 2. File-by-File Copy & Tag Transformation Matrix

### 2.1 Homepage Sections (`components/sections/*`)

#### A. `components/sections/Hero.tsx`
- **Line 86**: Replace `Verified Shipments` with `Production-Tested Delivery`
- **Line 102**: Replace `Examine Project Exhibits` with `View Selected Work`
- **Line 114**: Replace `Schedule Scope` with `Start a Conversation`

#### B. `components/sections/Manifesto.tsx`
- **Line 115**: Replace `Scene II • The Manifesto` with `Engineering Philosophy`
- **Line 125**: Replace `The Philosophical Triptych` with `How I Architect & Ship Systems`
- **Line 219**: Upgrade `focusTag` badge from `text-[9px] ... rounded` to `text-[10px] ... rounded-full px-2.5 py-0.5`.

#### C. `components/sections/Projects.tsx`
- **Line 153**: Replace `Scene III • Gallery` with `Selected Works`
- **Line 229**: Replace `EXHIBIT` counter prefix with `PROJECT`
- **Line 303**: Replace `HORIZONTAL EXHIBITION` with `SELECTED CASE STUDIES`
- **Lines 497–516 (Tech Stack Chips)**:
  - Upgrade from `px-2 py-0.5 rounded-md text-[7.5px]` to:
    `px-2.5 py-0.5 rounded-full text-[9.5px] sm:text-[10px] font-mono font-semibold text-zinc-200 shrink-0 whitespace-nowrap`
  - Upgrade `+N` overflow badge from `rounded-md text-[7.5px]` to `rounded-full text-[9.5px] px-2 py-0.5`.
- **Line 534 (Case Study CTA Button)**:
  - Upgrade from `rounded-md` to `rounded-xl`.

#### D. `components/sections/Capabilities.tsx`
- **Lines 631, 645, 659, 673**: Replace roman indices `"IV.A"`, `"IV.B"`, `"IV.C"`, `"IV.D"` with `"01"`, `"02"`, `"03"`, `"04"`.
- **Line 740**: Replace `Scene IV • Disciplines & Technical Depth` with `Core Capabilities & Stack`
- **Lines 860–885 (Tool Chips)**:
  - Upgrade tool chips from `px-2 py-0.5 rounded-md font-mono text-[8px]` to:
    `px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold text-zinc-200 shrink-0 whitespace-nowrap`
  - Upgrade `+N` overflow badge from `rounded-md font-mono text-[8px]` to `rounded-full font-mono text-[10px] px-2 py-0.5`.

#### E. `components/sections/Journey.tsx`
- **Lines 72–76 (`MILESTONE_ACCENTS`)**:
  - Replace `yardLabel` values:
    - `"00 YD • FOUNDATION"` → `"Stage 01 • Foundations"`
    - `"25 YD • EMPIRICAL"` → `"Stage 02 • Scientific Inquiry"`
    - `"50 YD • SYSTEMS CORE"` → `"Stage 03 • Computer Science"`
    - `"75 YD • CLOUD & HACKATHONS"` → `"Stage 04 • Cloud & Full-Stack"`
    - `"100 YD • AGENTIC ARCHITECT"` → `"Stage 05 • AI Systems"`
- **Line 148**: Replace `Scene V • The Trajectory` with `Career & Academic Timeline`
- **Lines 252, 267, 275**:
  - Upgrade period pill to `text-[10px]`, tag to `text-[9.5px]`, and stage label from `rounded font-mono text-[7.5px]` to `rounded-full px-2.5 py-0.5 font-mono text-[9.5px]`.
- **Lines 304–320**:
  - Replace `PROVENANCE • PHASE 0{index + 1}` with `Milestone 0{index + 1}` and bump font size from `text-[8px]` to `text-[9.5px]`.

#### F. `components/sections/Credentials.tsx`
- **Line 110**: Replace `Scene VI • The Credential Chamber` with `Certifications & Accreditations`
- **Line 169**: Replace `COLLECTIVE CREDENTIAL MATRIX • 11 TILES` with `Verified Certifications • 11 Credentials`
- **Line 238**: Bump miniature issuer label from `text-[6.5px]` to `text-[8.5px]`
- **Line 248**: Replace `11 / 11 VALIDATED ON DISK` with `11 Verified Institutional Certificates`
- **Lines 350–363 (Skill Chips)**:
  - Upgrade from `px-2 py-0.5 rounded-md text-[8px]` to `px-2.5 py-0.5 rounded-full text-[9.5px] sm:text-[10px]`.
- **Line 396 (Authorized By Issuer Badges)**:
  - Upgrade from `rounded-md` (`text-[8px]`) to `rounded-full px-3 py-1 text-[9.5px]`.

#### G. `components/sections/Connect.tsx`
- **Line 272**: Replace `OPEN FOR COMMISSIONS` with `Available for Projects & Roles`
- **Lines 325, 328, 335, 361, 364**:
  - Bump Email/WhatsApp label from `text-[7px]` to `text-[9px]`, value from `text-[9px]` to `text-[10.5px]`, and `COPY` pill from `rounded text-[7.5px]` to `rounded-full px-2.5 py-0.5 text-[9px]`.
- **Lines 425–435 (Focus Tags)**:
  - Upgrade from `text-[7.5px] ... px-2 py-0.5 rounded` to `text-[9.5px] ... px-3 py-1 rounded-full`.

---

### 2.2 Services, Projects & About Pages

#### A. `components/services/PavilionHeader.tsx` & `EngagementStandards.tsx`
- `PavilionHeader.tsx`:
  - Line 148: Replace `DISPATCH_DECK • {domain.label}` with `ARCHITECTURE PREVIEW • {domain.label}`
  - Line 589: Replace `DISPATCH` with `SIMULATE FLOW`
  - Line 706: Replace `SOLUTIONS_MATRIX • SCROLL TO SWITCH [0{activeIdx + 1}/04]` with `Engineering Services • 0{activeIdx + 1} / 04`
  - Line 747: Upgrade engineering fact chips from `rounded-md ... text-[9px]` to `rounded-full px-3 py-1 text-[10px]`.
- `EngagementStandards.tsx`:
  - Line 45, 53: Upgrade eyebrow badge from `rounded-md` to `rounded-full` and replace `OPERATIONAL_STANDARDS • HYGIENE_AND_SLAS` with `Working Standards & Delivery Guarantees`.
  - Line 137: Upgrade SLA badge from `rounded-md` to `rounded-full px-2.5 py-0.5 text-[9.5px]`.

#### B. `components/projects/ZigZagProjectCard.tsx` & `ProjectGalleryHeader.tsx`
- `ZigZagProjectCard.tsx`:
  - Line 126, 129: Upgrade preview overlay pills from `rounded-md ... text-[9px]` to `rounded-full px-2.5 py-0.5 text-[10px]`.
  - Line 149, 157: Upgrade `rounded-md` to `rounded-full` and replace `EXHIBIT {exhibitNumber}` with `Project {exhibitNumber}`.
  - Line 160: Upgrade category badge from `rounded` to `rounded-full px-2.5 py-0.5`.
  - Lines 217, 223: Upgrade tech stack chips from `px-2 py-0.5 rounded font-mono text-[10px]` to `px-3 py-1 rounded-full font-mono text-[10.5px]`.
  - Lines 234, 251, 264: Upgrade action CTA buttons from `rounded-lg` to `rounded-xl`.
- `ProjectGalleryHeader.tsx`:
  - Line 31, 39: Upgrade top pill from `rounded-md` to `rounded-full` and replace `Curated Exhibition • 10 Production Systems` with `Project Archive • 10 Verified Systems`.
  - Line 66: Upgrade filter buttons from `rounded-lg` to `rounded-xl`.

#### C. `app/projects/[slug]/page.tsx`
- Replace all 7 `latinSubtitle` props with clear English engineering subtitles:
  - Line 76: `"Origines & Necessitas"` → `"Problem & Context"`
  - Line 95: `"Scopus & Finis"` → `"Goals & Requirements"`
  - Line 112: `"Forma & Structura"` → `"System Architecture"`
  - Line 137: `"Ars & Instrumenta"` → `"Stack & Implementation"`
  - Line 166: `"Difficultas & Solutio"` → `"Engineering Trade-offs"`
  - Line 206: `"Effectus & Veritas"` → `"Production Outcomes"`
  - Line 224: `"Testimonium & Codicis"` → `"Deployment & Source Code"`

#### D. `app/about/page.tsx`, `components/sections/About.tsx`, `components/sections/Education.tsx`
- `app/about/page.tsx`:
  - Line 36, 44: Upgrade badge from `rounded-md` to `rounded-full` and replace `DOSSIER • MUHAMMAD HAMZA AHMAD` with `About • Muhammad Hamza Ahmad`.
  - Line 110, 118: Upgrade badge from `rounded-md` to `rounded-full` and replace `VERIFIED_ENGINEERING_RECORD` with `Engineering Background & Credentials`.
- `components/sections/About.tsx`:
  - Line 57: Upgrade badge from `rounded-md` to `rounded-full`.
  - Line 131, 169: Upgrade pillar badges and token chips from `rounded-md` to `rounded-full px-3 py-1`.
- `components/sections/Education.tsx`:
  - Line 55, 63: Upgrade badge from `rounded-md` to `rounded-full` and replace `EPOCH {epochNumber}` with `Milestone {epochNumber}`.
  - Line 71: Upgrade place badge from `rounded` to `rounded-full px-2.5 py-0.5`.
  - Lines 124, 191, 268: Upgrade badges from `rounded-md` to `rounded-full`.

---

## 3. Verification Protocol
1. Run `npx tsc --noEmit` to verify zero TypeScript errors.
2. Verify all tag strips maintain single-row layout without pushing card footers down (Rule 3).
3. Document completion in `DOABLES/006/ACCOMPLISHMENT_REPORT.md`.
