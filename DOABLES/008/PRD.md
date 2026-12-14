# Product Requirements Document (PRD) — Phase 008: Interactive Transmission Console, Rich Editorial Reader & Dynamic OpenGraph

**Document ID**: `DOABLES/008/PRD.md`  
**Phase**: 008 (Blueprint Track 2: Systems Transmission & Editorial Depth)  
**Target Milestone**: Interactive Inquiry Console, Rich Technical Article Reader & Edge OpenGraph  
**Status**: APPROVED FOR IMPLEMENTATION  
**Author**: Systems Architecture Core  

---

## 1. Problem Statement & Background

Following the successful visual, geometric, and motion unification completed in Doables 004–007, the portfolio has achieved 100% aesthetic cohesion. However, two critical functional and presentation capabilities from the master blueprint ([PORTFOLIO_MASTER_BLUEPRINT.md](file:///e:/Projects/portsite1/PORTFOLIO_MASTER_BLUEPRINT.md)) remain unbuilt:

1. **Passive Contact Section (`components/sections/Connect.tsx`)**:
   - The current Epilogue/Connect section only provides external links (`mailto:`, `wa.me`, GitHub, LinkedIn) and a copy button.
   - Recruiters, CTOs, and founders cannot directly compose or transmit an inquiry from within the interface, leading to friction and drop-off.
   - It needs a high-tactile, interactive transmission console with category selection, form validation, animated sending state, and zero-failure delivery fallback.

2. **Basic Text Rendering in Writing Hub Reader (`app/writing/[slug]/page.tsx`)**:
   - The writing reader currently iterates through raw string paragraphs without technical callouts, structured takeaways, code snippet representations, or reading progress indicators.
   - Readers cannot easily navigate between adjacent essays without navigating back to `/writing`.

3. **Missing Dynamic Edge OpenGraph (`app/api/og/route.tsx`)**:
   - Social cards shared on LinkedIn, X, and Slack currently lack dynamic brand cards showcasing Hamza Ahmad's title, verified credentials, and article titles.

---

## 2. Goals & Success Metrics

1. **Interactive Transmission Console**:
   - Provide a functional, validated inquiry form directly inside Scene VII (`Connect.tsx`).
   - Fields: Name, Email, Service Scope (`AI Systems`, `Full-Stack`, `UI/UX Craft`, `Systems Consulting`), and Project Brief.
   - Clear visual feedback for idle, typing, transmitting, success, and error states.
   - Guaranteed delivery fallback: generates formatted `mailto:` link if offline or without custom SMTP backend.

2. **Rich Technical Reading Experience**:
   - Sticky top reading progress indicator.
   - Callout blocks (`Architecture Note`, `Production Insight`, `Empirical Finding`).
   - Key Takeaways executive checklist.
   - Adjacent Article Rail (`← Previous Essay`, `Next Essay →`) with `rounded-2xl` morphic cards.

3. **Dynamic OpenGraph Route**:
   - Next.js edge route `app/api/og/route.tsx` using `next/og` `ImageResponse` rendering high-DPI social preview cards.

4. **Zero Regressions**:
   - Strict TypeScript compilation (`npx tsc --noEmit` exits 0).
   - Clean production build (`npm run build` exits 0 with all 23+ routes prerendered).

---

## 3. Scope of Work

- **File 1**: `components/sections/Connect.tsx` — Add interactive `TransmissionConsole` component with live validation and tactile controls.
- **File 2**: `app/writing/[slug]/page.tsx` — Add reading progress bar, styled callouts, takeaways, and adjacent article rail.
- **File 3**: `lib/articles.ts` — Enrich article metadata with takeaways, code snippets, and callouts.
- **File 4**: `app/api/og/route.tsx` — Implement Next.js edge image generation.
