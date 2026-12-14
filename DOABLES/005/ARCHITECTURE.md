# Technical Architecture Specification — Phase 005: Rounded Card Geometry, Diffused Shadow Unification & Corner-Screw Removal

**Document ID**: `DOABLES/005/ARCHITECTURE.md`  
**Phase**: 005 (Audit 002 — Phase 2)  
**Status**: APPROVED FOR IMPLEMENTATION  

---

## 1. Architectural Changes Overview

```mermaid
flowchart TD
    subgraph CaseStudy_Suite["1. Case Study Suite (/projects/[slug])"]
        CSOld["rounded-sm / rounded-md + shadow-[5px_5px_0px_#18181b]<br/>bg-[#FBF9F5] / #1877F2 / font-serif"]
        CSNew["rounded-2xl / rounded-3xl + Diffused 3D Elevation<br/>Obsidian/Zinc Studio Palette + rounded-full Pills"]
        CSOld -->|Migrated to| CSNew
    end

    subgraph Writing_Suite["2. Writing Hub & Reader (/writing)"]
        WROld["Flat bg-background boxes + square 'rounded' tags"]
        WRNew["rounded-2xl Morphic Cards + rounded-full Track & Tag Pills"]
        WROld -->|Upgraded to| WRNew
    end

    subgraph System_Pages["3. System Pages (error, not-found, loading)"]
        SysOld["0px sharp borders + shadow-[8px_8px_0px_...]"]
        SysNew["rounded-2xl Studio Cards + rounded-xl Tactile Buttons"]
        SysOld -->|Refined to| SysNew
    end

    subgraph Corner_Clean["4. Card Corner De-Cluttering"]
        Screws["Absolute top-3/bottom-3 hex screw divs in ZigZagProjectCard, Education, About, EngagementStandards"]
        CleanBevel["Clean rounded-2xl double-bevel borders with soft corner luminescence"]
        Screws -->|Removed| CleanBevel
    end
```

---

## 2. File-by-File Technical Directives

### 2.1 Case Study Components (`/projects/[slug]`)

#### A. `components/projects/CaseStudyHeader.tsx`
- **Category & Priority Badge (Line 40)**:
  - Replace `rounded-sm border border-black/20 bg-black ... shadow-[2px_2px_0px_#1877F2]` with:
    `rounded-full border border-white/15 bg-zinc-900/90 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-200 shadow-sm`
- **Title (Line 57)**:
  - Replace `font-serif` with `font-bold tracking-tight text-white`.
- **Metadata 3-Column Card (Lines 78–108)**:
  - Replace `rounded-md border border-black/15 bg-[#FBF9F5] ... shadow-[4px_4px_0px_#18181b]` with:
    `rounded-2xl border border-white/12 bg-zinc-900/70 p-5 sm:p-6 shadow-[0_12px_32px_-6px_rgba(0,0,0,0.35)]`
  - Replace the 3 `rounded-sm bg-black` icon wells (Lines 81, 91, 101) with `rounded-xl bg-zinc-800/90 border border-white/10 text-zinc-200`.
- **Metric Cards (Lines 122–136)**:
  - Replace `rounded-md border border-black/15 bg-[#FBF9F5] p-5 shadow-[4px_4px_0px_#18181b]` with:
    `rounded-2xl border border-white/12 bg-zinc-900/70 p-5 shadow-[0_12px_32px_-6px_rgba(0,0,0,0.35)]`
  - Replace the top `h-[2px] w-full bg-[#1877F2]` line with subtle inset top highlight.
- **CTA Buttons (Lines 153, 164)**:
  - Primary Live button: `rounded-xl bg-white text-zinc-950 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-md hover:bg-zinc-200 transition-all`
  - Secondary GitHub button: `rounded-xl border border-white/15 bg-zinc-900/80 text-zinc-200 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-all`

#### B. `components/projects/CaseStudySection.tsx`
- **Outer Section Container (Lines 34–35)**:
  - Replace `rounded-md border border-black/20 bg-[#FBF9F5] shadow-[5px_5px_0px_#18181b] dark:border-white/20 dark:bg-[#121316] dark:shadow-[5px_5px_0px_#000000]` with:
    `rounded-2xl border border-white/12 bg-[#0d0e12] shadow-[0_16px_38px_-8px_rgba(0,0,0,0.45)]`
- **Section Header Bar (Lines 37–54)**:
  - Replace solid `bg-black` bar and `#1877F2` / `#B89A62` accents with `border-b border-zinc-800/80 bg-zinc-900/50 px-5 py-4 sm:px-8` and clean zinc/emerald/sky pill badges (`rounded-full`).

#### C. `components/projects/ArchitectureDiagram.tsx`
- **Outer Container (Line 16)**: Upgrade `rounded-md` to `rounded-2xl border border-white/10 bg-zinc-950/60 p-5 sm:p-6 lg:p-8`.
- **Module Node Cards (Lines 40–44)**: Upgrade `rounded` and `shadow-[3px_3px_0px_#1877F2]` to `rounded-xl` with `border-sky-400/50 bg-sky-950/20 shadow-[0_8px_20px_-4px_rgba(56,189,248,0.2)]` when active, and `border-white/10 bg-zinc-900/60` at rest.
- **Icon Well (Line 51) & Tech Tag (Line 66)**: Upgrade `rounded-sm` to `rounded-lg` (icon well) and `rounded-full px-2.5 py-0.5` (tech tag).
- **Data Flow Box (Line 76)**: Upgrade `rounded` to `rounded-xl border border-white/10 bg-zinc-900/50 p-4`.

#### D. `components/projects/AdjacentProjectRail.tsx`
- **Previous / Next Project Cards (Lines 29, 47, 56, 74)**:
  - Replace `rounded-md ... bg-[#FBF9F5] ... shadow-[4px_4px_0px_#18181b] hover:shadow-[6px_6px_0px_#1877F2]` with:
    `rounded-2xl border border-white/12 bg-[#0d0e12] p-5 sm:p-6 shadow-[0_12px_30px_-6px_rgba(0,0,0,0.4)] hover:-translate-y-1 hover:border-white/25 transition-all`
  - Remove the sharp `<div className="h-[2px] w-full bg-[#1877F2] absolute top-0 left-0" />`.
- **Consultation Banner (Lines 81, 98)**:
  - Upgrade container from `rounded-md ... shadow-[6px_6px_0px_#1877F2]` to `rounded-2xl border border-white/14 bg-gradient-to-br from-zinc-900 via-zinc-950 to-[#08080a] p-6 sm:p-8 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.5)]`.
  - Upgrade CTA button from `rounded-sm` to `rounded-xl`.

#### E. `app/projects/[slug]/page.tsx` & `app/projects/[slug]/not-found.tsx`
- **Tech Stack Chips (Line 144)**: Upgrade `rounded-sm` to `rounded-full border border-white/12 bg-zinc-900/80 px-3 py-1 font-mono text-xs font-semibold text-zinc-200`.
- **Challenge Callouts (Lines 169, 190)**: Upgrade `rounded` and `rounded-sm` to `rounded-xl`.
- **Preview Image Wrapper (Line 228)**: Upgrade `rounded` to `rounded-2xl`.
- **Evidence CTA Buttons (Lines 245, 256)**: Upgrade `rounded-sm` and `shadow-[4px_4px_0px_...]` to `rounded-xl` with diffused elevation.
- **`not-found.tsx` (Lines 10, 29)**: Remove `shadow-[4px_4px_0px_#1877F2]` and upgrade `rounded-sm` button to `rounded-xl`.

---

### 2.2 Writing Hub & Article Reader (`/writing` & `/writing/[slug]`)
- **`components/WritingHub.tsx`**:
  - Upgrade article `<Link>` card (Line 71) to `rounded-2xl border border-white/12 bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-[#08080a] p-6 sm:p-8 shadow-[0_14px_34px_-6px_rgba(0,0,0,0.4)] hover:-translate-y-1 hover:border-white/25 transition-all duration-300`.
  - Upgrade track badge (Line 75) from `rounded` to `rounded-full px-3 py-0.5`.
  - Upgrade tag pills (Line 106) to `rounded-full bg-zinc-900/90 border border-white/10 px-2.5 py-0.5 text-[10px]`.
- **`app/writing/[slug]/page.tsx`**:
  - Upgrade track badge (Line 71) and tag badges (Line 94) from `rounded` to `rounded-full`.
  - Upgrade author footer card (Line 111) to `rounded-2xl` and CTA link (Line 123) from `rounded-md` to `rounded-xl`.

---

### 2.3 System Boundary Pages (`app/error.tsx`, `app/not-found.tsx`, `app/loading.tsx`)
- Replace `border-2 border-foreground/80 ... shadow-[8px_8px_0px_...]` with `rounded-2xl border border-white/14 bg-zinc-900/80 p-8 sm:p-10 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md`.
- Upgrade action buttons to `rounded-xl`.
- Remove corner screws in `not-found.tsx` (Lines 21–32) and corner crosshairs in `loading.tsx` (Lines 19–22).

---

### 2.4 Remove Decorative Corner Screws from Content Cards
- **`components/projects/ZigZagProjectCard.tsx`**: Remove lines 45–57 (4 corner screws).
- **`components/sections/Education.tsx`**: Remove lines 37–49 (`MilestoneCard` 4 corner screws), lines 158–164 (`B.S. Computer Science` 2 corner screws), and lines 215–221 (`Coursework` 2 corner screws).
- **`components/sections/About.tsx`**: Remove lines 113–125 (4 corner screws on Manifesto cards).
- **`components/services/EngagementStandards.tsx`**: Remove lines 115–118 (top-left corner screw) and remove `pl-3` offset on line 122.

---

## 3. Verification Protocol
1. Run AST search for `shadow-\[[0-9]px_[0-9]px_0px` across `app/` and `components/` — must return **0 matches** in active components.
2. Run `npx tsc --noEmit` to verify zero TypeScript errors.
3. Document completion in `DOABLES/005/ACCOMPLISHMENT_REPORT.md`.
