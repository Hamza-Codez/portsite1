# Architecture Specification — Phase 009: Global CSS Matte Tokens, 3-Role Typography & `0px` Top Datum Navigation

**Document ID**: `DOABLES/009/ARCHITECTURE.md`  
**Phase**: 009  
**Reference PRD**: [DOABLES/009/PRD.md](file:///e:/Projects/portsite1/DOABLES/009/PRD.md)  

---

## 1. Architecture & Token Flow

```mermaid
flowchart TD
    Fonts["app/layout.tsx (--font-space-grotesk, --font-geist-sans, --font-geist-mono)"] --> Globals["app/globals.css"]
    Globals --> Palette["3-Token Matte Variables (--void, --slate, --paper, --muted, --signal, --hairline-*)"]
    Globals --> TypoUtils["Role Utilities (.display, .headline, .eyebrow, .stepped-title, .monumental-index, .text-stroke-mask)"]
    Palette --> DatumNav["components/Navigation.tsx (Fixed 56px Full-Width Datum Bar)"]
    TypoUtils --> DatumNav
    Profile["lib/profile.ts"] --> FooterColophon["components/Footer.tsx (Subpage Colophon Band)"]
    Palette --> FooterColophon
```

---

## 2. CSS Design Token & Utility Schema (`app/globals.css`)

### 2.1 Matte Palette & Backward-Compatible Aliasing
To ensure un-migrated scenes (Hero through Connect & subpages queued for Phases 010–016) continue rendering safely while Phase 009 locks the global foundation, `:root` and `.dark` expose clean matte tokens and route existing alias vars cleanly:

```css
:root {
  --void: #0A0A0B;
  --slate: #121316;
  --paper: #F4F3EF;
  --muted: #8A8A8E;
  --signal: #E63216;
  --hairline-dark: rgba(244, 243, 239, 0.14);
  --hairline-light: rgba(10, 10, 11, 0.14);

  /* Standardized light defaults */
  --bg-0: var(--paper);
  --bg-1: #EAE9E4;
  --ink: var(--void);
  --node: var(--slate);
  --trace: var(--hairline-light);
  --line: var(--void);

  --background: var(--paper);
  --foreground: var(--void);
  --surface: rgba(10, 10, 11, 0.03);
  --surface-hover: rgba(10, 10, 11, 0.06);
  --border: var(--hairline-light);
  --accent: var(--signal);
  --accent-foreground: var(--paper);

  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-io: cubic-bezier(0.65, 0, 0.35, 1);
}

.dark {
  --bg-0: var(--void);
  --bg-1: var(--slate);
  --ink: var(--paper);
  --node: var(--void);
  --trace: var(--hairline-dark);
  --line: var(--hairline-dark);

  --background: var(--void);
  --foreground: var(--paper);
  --surface: rgba(244, 243, 239, 0.03);
  --surface-hover: rgba(244, 243, 239, 0.06);
  --border: var(--hairline-dark);
  --accent: var(--signal);
  --accent-foreground: var(--paper);
}
```

### 2.2 Class-A Typographic & Structural Utilities
Added directly inside `app/globals.css`:

| Class | Specification | Architectural Purpose |
| :--- | :--- | :--- |
| `.display` | `font-family: var(--font-space-grotesk), sans-serif; font-weight: 800; letter-spacing: -0.035em; line-height: 0.90;` | Hero wordmarks & full-bleed titles (`clamp(4rem, 11vw, 10rem)`) |
| `.headline` | `font-family: var(--font-space-grotesk), sans-serif; font-weight: 700; letter-spacing: -0.035em; line-height: 1.02;` | Section H2 headers (`clamp(2.25rem, 5vw, 4.5rem)`) |
| `.eyebrow` | `font-family: var(--font-geist-mono), monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted);` | Strict `>= 11px` uppercase coordinates |
| `.stepped-title` | `text-indent: clamp(4rem, 18vw, 15rem);` | Asymmetric Reference 2 indented manifesto opener |
| `.monumental-index-wrap` | `overflow: hidden; display: inline-flex; align-items: flex-end;` | Clips numeral bottom flush against `1px` hairline row rules |
| `.monumental-index` | `font-family: var(--font-geist-mono), monospace; font-variant-numeric: tabular-nums; font-weight: 700; font-size: clamp(3.75rem, 6.5vw, 6.5rem); line-height: 0.72; transform: translateY(16%);` | Reference 1 oversized baseline-clipped `01–04` numerals |
| `.text-stroke-mask` | `color: transparent; -webkit-text-stroke: 1.5px rgba(244, 243, 239, 0.78);` | Foreground stroke overlay across cutouts (`z-30`) |
| `.vertical-axis-label` | `writing-mode: vertical-rl; transform: rotate(180deg);` | Reference 3 vertical section titles (`-90deg` axis) |

---

## 3. Navigation Datum Bar Component Architecture (`components/Navigation.tsx`)

### 3.1 Desktop Full-Width Datum Structure (`h-14` / `56px`)
```
+------------------------------------------------------------------------------------+
| HAMZA AHMAD             |  WORK    SERVICES    PROJECTS    WRITING    ABOUT | CONTACT -> |
+------------------------------------------------------------------------------------+
  bg-[#0A0A0B]              border-l/r hairlines optional; zero pill radius    bg-[#E63216]
  h-14 fixed top-0          11px Geist Mono uppercase tracking-[0.08em]         full-height
```

- **Outer Container**: `<header className="fixed top-0 inset-x-0 z-50 h-14 bg-[#0A0A0B] border-b border-[rgba(244,243,239,0.14)]">`
- **Inner Grid**: `<nav aria-label="Main Navigation" className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">`
- **Left Identity Mark**: `HAMZA AHMAD` (or concise `HA / PORTFOLIO`) styled in `Geist Mono` `12px` bold `tracking-[0.08em] text-[#F4F3EF]` linking to `/`.
- **Center/Right Route Links**: `Home`, `Services`, `Projects`, `Writing`, `About` styled in `Geist Mono` `11px` weight `500` uppercase `tracking-[0.08em]`:
  - Inactive: `text-[#8A8A8E] hover:text-[#F4F3EF]`
  - Active (`aria-current="page"`): `text-[#F4F3EF] relative` paired with a crisp `2px` bottom Signal indicator (`after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-[#E63216]` or full-height flex link alignment with `border-b-2 border-[#E63216]`). Zero glowing blue circles.
- **Right Contact Trigger**: Sharp `0px` rectangular block (`bg-[#E63216] text-[#F4F3EF] hover:bg-[#c82910] px-4 sm:px-5 h-full flex items-center font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none`): `Contact →`.

### 3.2 Mobile Edge-to-Edge Drawer (`md:hidden`)
- Replaces the floating `top-20 left-4 right-4 rounded-2xl backdrop-blur-xl` card.
- Flush directly under header: `fixed top-14 inset-x-0 z-40 md:hidden bg-[#0A0A0B] border-b border-[rgba(244,243,239,0.14)]`.
- Links arranged as crisp full-width `1px`-divided rows (`border-t border-[rgba(244,243,239,0.14)] py-3.5 px-6 font-mono text-[12px] uppercase tracking-[0.08em]`).
- On `/`, Home Scene jump links render as plain inline hairline cells (`11px` `Geist Mono`, active scene highlighted via `text-[#E63216]`), strictly `>= 11px` and `0px` radius.

---

## 4. Architectural Footer Colophon (`components/Footer.tsx`)

```
+------------------------------------------------------------------------------------+
| HAMZA AHMAD / SYSTEMS ARCHITECT (2026)                   GITHUB ↗  LINKEDIN ↗  EMAIL ↗ |
+------------------------------------------------------------------------------------+
```

- Preserves `if (pathname === "/") return null;` (since Scene VII renders the Home colophon).
- Renders on subpages cleanly inside `<footer className="mt-auto bg-[#0A0A0B] border-t border-[rgba(244,243,239,0.14)] text-[#8A8A8E] relative z-10">` using `11px` uppercase `Geist Mono`, `tracking-[0.08em]`, sourcing `profile.fullName`, `profile.email`, and primary social URLs directly from `lib/profile.ts` without icons.

