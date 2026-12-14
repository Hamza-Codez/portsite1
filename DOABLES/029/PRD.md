# Product Requirements Document (PRD) — Phase 029: SEO & Technical Discoverability (`sitemap.ts`, `robots.ts`, JSON-LD & OG Defaults)

**Document ID**: `DOABLES/029/PRD.md`  
**Phase**: 029  
**Target Milestone**: Full Search-Engine Indexing, Machine-Readable Identity (`Person` + `WebSite` JSON-LD), Dynamic Sitemap, Robots Policy & Default OpenGraph Card  
**Status**: COMPLETED (Verified)  
**Author**: Antigravity Assistant  
**Date**: November 30, 2026  

---

## 1. Executive Summary

Phase 029 establishes complete production SEO and technical discoverability across all 23 routes of the portfolio. It introduces a centralized `SITE_URL` config (`process.env.NEXT_PUBLIC_SITE_URL || "https://hamzaahmad.dev"`), dynamic Next.js 16 `app/sitemap.ts` and `app/robots.ts` metadata routes, structured `Person` + `WebSite` JSON-LD schema injected in `app/layout.tsx`, default `/api/og` OpenGraph/Twitter image cards, canonical `alternates`, and an `AGENTS.md` compliance cleanup on the skip-link in `app/layout.tsx`.

---

## 2. Functional Requirements

| ID | Requirement | Acceptance Criteria |
| :--- | :--- | :--- |
| **FR-01** | **Canonical `SITE_URL` Helper (`lib/site.ts`)** | Export `SITE_URL` derived from `process.env.NEXT_PUBLIC_SITE_URL` with fallback `"https://hamzaahmad.dev"` (trailing slash stripped) so `layout.tsx`, `sitemap.ts`, `robots.ts`, and JSON-LD never drift. |
| **FR-02** | **Dynamic XML Sitemap (`app/sitemap.ts`)** | Generate a Next.js `MetadataRoute.Sitemap` covering all 5 core static routes (`/`, `/services`, `/projects`, `/writing`, `/about`), all 10 `/projects/[slug]` case studies (`getAllCaseStudySlugs()`), and all 4 `/writing/[slug]` essays (`articles`) with appropriate `priority` and `changeFrequency`. |
| **FR-03** | **Crawler Policy (`app/robots.ts`)** | Generate a Next.js `MetadataRoute.Robots` allowing `/` indexing, disallowing `/api/`, and referencing `${SITE_URL}/sitemap.xml` and `host: SITE_URL`. |
| **FR-04** | **Structured Data (`Person` + `WebSite` JSON-LD)** | Inject a valid Schema.org `@graph` (`Person` + `WebSite`) `<script type="application/ld+json">` in `app/layout.tsx` sourced directly from `lib/profile.ts` (`fullName`, `title`, `email`, `location`, `socials` `sameAs` URLs, `knowsAbout` core disciplines). |
| **FR-05** | **Default OpenGraph / Twitter Card & Skip-Link Cleanup** | Add `alternates.canonical` and default `openGraph.images` / `twitter.images` pointing to `/api/og` in `app/layout.tsx`, and fix the skip-link's `rounded-xl` + `ring-sky-400` to `rounded-none` + `ring-[#E63216]` per `AGENTS.md`. |

---

## 3. In-Scope & Out-of-Scope

- **In Scope**:
  - `lib/site.ts` (new)
  - `app/sitemap.ts` (new)
  - `app/robots.ts` (new)
  - `app/layout.tsx` (modify)
- **Out of Scope**:
  - Visual layout changes to page sections, `/api/og` route logic, or contact form backend delivery (tracked separately).
