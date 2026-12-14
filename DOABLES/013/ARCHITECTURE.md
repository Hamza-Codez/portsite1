# Architecture Specification — Phase 013: Scene V Timeline, Scene VI Credentials & `/about`

**Document ID**: `DOABLES/013/ARCHITECTURE.md`  
**Phase**: 013  
**Reference PRD**: [DOABLES/013/PRD.md](file:///e:/Projects/portsite1/DOABLES/013/PRD.md)  

---

## 1. Layout Composition Flow

```mermaid
flowchart TB
    subgraph HomeV["Scene V: Journey.tsx (bg-[#121316])"]
        VAxis["lg:col-span-2 (.vertical-axis-label CHRONOLOGY 2017-2026)"] --> Rows["lg:col-span-10: 5-Row 1px Hairline Table"]
    end

    subgraph HomeVI["Scene VI: Credentials.tsx (bg-[#F4F3EF])"]
        Ledger["lg:col-span-7: 11 Interactive 0px Rows (01-11)"] -->|selects activeIdx| Plate["lg:col-span-5 Sticky bg-[#0A0A0B] Specimen Plate"]
    end

    subgraph AboutRoute["/about Route"]
        Hdr["app/about/page.tsx: Space Grotesk H1 + 0px Anchor Strip"] --> Philosophy["About.tsx: #F4F3EF 3-Col 1px Ledger"]
        Philosophy --> Degree["Education.tsx: #0A0A0B Degree & 3x3 1px Grid + #121316 Timeline"]
        Degree --> Creds["Reuses Credentials.tsx"]
    end
```

---

## 2. Structural Grid Blueprints

### 2.1 Scene V — Reference 3 Vertical-Axis Chronology (`Journey.tsx` on `#121316`)
```
+=================================================================================+ bg-[#121316]
| C | 05 / TRAJECTORY                                                2017 — 2026  | 11px Geist Mono
| H |                                                                             |
| R | Evolution & Foundations.                                                    | Space Grotesk H2
| O |-----------------------------------------------------------------------------| border-t 1px
| N | 2022–2026     B.S. Computer Science         University of Agriculture, Fsd  |
| O |               Empirical CS theory, distributed services & agentic workflows.| 42ch Geist Sans
| L |-----------------------------------------------------------------------------| border-t 1px
| O | 2024–2025     Full-Stack & Hackathons       Independent Production Systems  |
| G |               Shipped 10+ production applications across AI & Commerce.     |
+=================================================================================+ border-b 1px
```

### 2.2 Scene VI — Dual-Column Credential Ledger (`Credentials.tsx` on `#F4F3EF`)
```
+=================================================================================+ bg-[#F4F3EF]
| 06 / CREDENTIALS                              Audited Accreditations.           |
+----------------------------------------+----------------------------------------+
| [01] Gen AI App Development   Nov 2025 | +------------------------------------+ | Active row
|----------------------------------------| | 02 / GOOGLE · OCT 2025             | | bg-[#0A0A0B]
| [02] Google Prompting         Oct 2025 | | [BADGE] Google Prompting           | | sticky plate
|----------------------------------------| |         Essentials                 | | 0px corners
| [03] Google UX Design         Oct 2025 | | Structured prompt engineering...   | |
| ...                                    | | Prompt Engineering · Evals · LLM   | |
| [11] Tech Entrepreneurship    Nov 2025 | +------------------------------------+ |
+----------------------------------------+----------------------------------------+
  GOOGLE · META · GOVT. OF PUNJAB · UETIANS · UAF COMPUTING                         Inline 11px mono
```

---

## 3. Data Sources & Zero-Regression Alignment

- Preserves direct bindings to `profile.ts` exports: `journey`, `credentials`, `issuers`, `education`, and `coursework`.
- Notice that replacing `<DecorativeNode>` in `Education.tsx` and 5 `<Canvas>` imports in `Journey.tsx` eliminates WebGL runtime errors and reduces client bundle weight on both `/` and `/about` without breaking any shared routes.
- All image assets (`activeCred.badge`) continue loading directly from `public/assets/` with crisp `object-contain` rendering inside a clean `bg-[#121316] border border-[rgba(244,243,239,0.14)]` frame.
