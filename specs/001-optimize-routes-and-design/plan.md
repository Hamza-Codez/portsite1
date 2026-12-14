# Implementation Plan: Portfolio Route Optimization & Precision Design System

**Branch**: `001-optimize-routes-and-design` | **Date**: 2026-11-10 | **Spec**: [specs/001-optimize-routes-and-design/spec.md](spec.md)

**Input**: Feature specification from `specs/001-optimize-routes-and-design/spec.md`

## Summary

Consolidate fragmented single-component pages into **5 authoritative, high-conversion destination hubs** (`/`, `/services`, `/projects`, `/about`, `/writing`), implement an interactive category curation filter across the 11-project archive, standardize the UI on a **precision semantic design token system**, and introduce robust route guards (`loading.tsx`, `not-found.tsx`, `error.tsx`) to guarantee a world-class user experience.

---

## Technical Context

**Language/Version**: TypeScript 5.x / Next.js 16.2.10 (Turbopack, App Router, React Server Components)  
**Primary Dependencies**: React 19.2.4, Tailwind CSS v4, Framer Motion 12.42.2, Three.js 0.185.1, React Three Fiber 9.7.0, Lenis 1.3.25, Lucide React, Simple Icons  
**Storage**: In-repository static typed data modules (`lib/profile.ts`, `lib/articles.ts`), LocalStorage for client theme preferences  
**Testing**: Next.js production compiler verification (`npm run build`), TypeScript type checking (`tsc --noEmit`), ESLint 9  
**Target Platform**: Modern standards-compliant web browsers (Mobile, Tablet, Desktop)  
**Project Type**: Next.js Full-Stack Web Application / Digital Portfolio Headquarters  
**Performance Goals**: 60 FPS UI transitions, <1.5s First Contentful Paint, 100% SSG/static pre-rendering across all routes, 0 CLS  
**Constraints**: WCAG AAA color contrast, full `prefers-reduced-motion` compliance, mobile-first responsive viewport support (320px to 4K)  
**Scale/Scope**: 5 Primary Destination Hubs (`/`, `/services`, `/projects`, `/about`, `/writing`), 11 Showcase Projects, 4 Published Articles, 11 Verified Credentials  

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle / Rule | Compliance Status | Notes |
| :--- | :--- | :--- |
| **Simplicity & YAGNI** | **PASSED** | No external CMS or database dependencies; typed in-memory static data modules. |
| **Type Safety** | **PASSED** | Strict TypeScript interfaces for all projects, articles, credentials, and domains. |
| **Accessibility** | **PASSED** | Full reduced-motion gating and WCAG AAA contrast ratio enforcement. |
| **Static Performance** | **PASSED** | 100% static prerendering and SSG with `generateStaticParams()`. |

---

## Project Structure

### Documentation (this feature)

```text
specs/001-optimize-routes-and-design/
├── plan.md              # Implementation Plan & Execution Gates
├── research.md          # Phase 0: Architecture & Research Decisions
├── data-model.md        # Phase 1: Entity Interfaces & Relationships
├── quickstart.md        # Phase 1: Verification & Testing Guide
├── contracts/           # Phase 1: Route & Token Schemas
│   ├── navigation-routes.json
│   └── theme-tokens.json
├── checklists/
│   └── requirements.md  # Quality validation checklist
└── spec.md              # Core feature specification
```

### Source Code (repository root)

```text
portsite1/
├── app/
│   ├── layout.tsx                # Master HTML skeleton (Fonts, ThemeProvider, Lenis, Nav, Footer)
│   ├── page.tsx                  # Master Canvas (Hero, Services, Projects, Process, TechStack, Connect)
│   ├── globals.css               # Precision design tokens & keyframes
│   ├── loading.tsx               # (Target) Global sci-fi wireframe loading skeleton
│   ├── not-found.tsx             # (Target) Custom branded 404 recovery terminal
│   ├── error.tsx                 # (Target) Error boundary with state reset
│   ├── about/page.tsx            # (Target) Consolidated biographical narrative hub
│   ├── services/page.tsx         # Multi-domain client offerings & deliverables
│   ├── projects/page.tsx         # Interactive project gallery with domain filters
│   ├── writing/page.tsx          # Editorial publication hub
│   └── writing/[slug]/page.tsx   # Dynamic static-generated article reader
│
├── components/
│   ├── Navigation.tsx            # Synchronized navigation dock & mobile drawer
│   ├── CustomCursor.tsx          # Event-delegated magnetic cursor
│   ├── SmoothScroll.tsx          # Lenis route & hash manager
│   ├── BubbleCard.tsx            # Cursor-following inverting lens
│   ├── sections/
│   │   ├── Hero.tsx              # "The Aperture" 30/40/30 layout with MotionValue parallax
│   │   ├── Services.tsx          # 4-domain interactive bento & client packages
│   │   ├── Projects.tsx          # Filterable 11-project showcase with window chrome
│   │   ├── Process.tsx           # AI-First 5-stage workflow with viewport-aware waves
│   │   ├── TechStack.tsx         # Ecosystem marquee with viewport throttling
│   │   ├── Skills.tsx            # Machined hardware capability panels
│   │   ├── Credentials.tsx       # 11 verified credentials & trust strip
│   │   ├── Education.tsx         # Coursework & academic foundation
│   │   ├── About.tsx             # Mindset & Triad Manifesto
│   │   └── Connect.tsx           # HexCardPrecise contact nexus & direct channels
│   │
│   └── ui/
│       ├── QuantumWaveBG.tsx     # 2D canvas particle entanglement with IntersectionObserver
│       └── DecorativeNode.tsx    # Procedural Three.js 3D viewport with mobile fallback
│
└── lib/
    ├── profile.ts                # Single source of truth for personal data
    ├── articles.ts               # In-memory publication engine
    └── utils.ts                  # cn() class utility
```

**Structure Decision**: A clean Next.js App Router layout with in-memory TypeScript data layers, eliminating third-party CMS runtime dependencies and ensuring 100% static prerendering.

---

## Complexity Tracking

*No constitution violations. All features adhere to clean modular boundaries and zero external database overhead.*
