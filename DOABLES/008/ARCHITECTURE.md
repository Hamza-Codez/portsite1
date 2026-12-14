# Technical Architecture Specification — Phase 008: Interactive Transmission Console & Rich Editorial Reader

**Document ID**: `DOABLES/008/ARCHITECTURE.md`  
**Phase**: 008  
**Reference PRD**: [DOABLES/008/PRD.md](file:///e:/Projects/portsite1/DOABLES/008/PRD.md)  
**Status**: APPROVED FOR EXECUTION  

---

## 1. System Components & Data Flow

```mermaid
flowchart TD
    subgraph SceneVII["Scene VII: Connect & Transmit"]
        Form["Interactive Transmission Console"] --> Validation["Zod/Type Validation"]
        Validation -->|Valid| Send["Transmit Action / State Machine"]
        Send -->|Success| SuccessState["Verified Transmission Card (24h SLA)"]
        Send -->|Fallback| MailtoFallback["Pre-Populated Mailto Trigger"]
    end

    subgraph Editorial["Editorial Reader (/writing/[slug])"]
        ScrollTracker["Scroll Progress Monitor"] --> TopBar["Sticky Micro Progress Indicator"]
        ArticleData["Enriched Article Schema"] --> Header["Pill Header & Time-to-Read"]
        ArticleData --> Takeaways["Key Architectural Takeaways"]
        ArticleData --> Content["Formatted Paragraphs + Callout Banners"]
        ArticleData --> CodeBlock["Syntax Highlighted Architecture Snippets"]
        ArticleData --> NavRail["Adjacent Article Rail (Prev / Next)"]
    end

    subgraph EdgeOG["Edge Social Engine (/api/og)"]
        Request["GET /api/og?title=...&track=..."] --> ImageResponse["next/og ImageResponse"]
        ImageResponse --> PNG["1200x630 High-DPI Social Card"]
    end
```

---

## 2. Component Design Specifications

### 2.1 Transmission Console (`Connect.tsx`)
- Container: `rounded-2xl` obsidian card with `border-white/14` and diffused 3D elevation (`0 20px 48px -10px rgba(0,0,0,0.5)`).
- Fields:
  - `name`: string, min 2 chars.
  - `email`: valid email regex.
  - `category`: pill-selector (`AI Systems`, `Full-Stack Architecture`, `UI/UX Craft`, `Systems Consulting`).
  - `message`: string, min 10 chars.
- Action Button: Tactile `rounded-xl` with 3D gradient, active press translation (`active:translate-y-0.5`), and loading state with kinetic spinner.
- Success confirmation: Displays "Transmission Received • Expected response within 24 hours".

### 2.2 Rich Editorial Reader (`app/writing/[slug]/page.tsx`)
- Sticky Reading Progress Bar: Smooth `framer-motion` `scaleX` indicator fixed at the top of the viewport (`h-[2.5px] bg-emerald-400 z-50`).
- Architecture Callouts: Highlighted insight boxes with subtle left border accent (`border-l-2 border-emerald-400/80 bg-zinc-900/60`).
- Adjacent Navigation: Floating or bottom rail connecting adjacent articles with titles, reading times, and arrow pills.

### 2.3 Dynamic Edge OpenGraph (`app/api/og/route.tsx`)
- Runtime: `edge`.
- Dimensions: `1200 x 630`.
- Styling: Deep obsidian `#0B0C0E` backdrop, glowing emerald/sky node accents, `Space Grotesk` title typography, and verified author watermark.
