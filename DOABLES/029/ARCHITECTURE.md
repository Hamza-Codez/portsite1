# Architecture Specification — Phase 029: SEO & Technical Discoverability

**Document ID**: `DOABLES/029/ARCHITECTURE.md`  
**Phase**: 029  
**Reference PRD**: [DOABLES/029/PRD.md](file:///e:/Projects/portsite1/DOABLES/029/PRD.md)  
**Status**: COMPLETED (Verified)  

---

## 1. Metadata & Crawler Architecture

```mermaid
flowchart TD
    SiteCfg["lib/site.ts (SITE_URL)"] --> Layout["app/layout.tsx (metadataBase · canonical · /api/og · JSON-LD @graph)"]
    SiteCfg --> Sitemap["app/sitemap.ts (19 Indexed Routes -> /sitemap.xml)"]
    SiteCfg --> Robots["app/robots.ts (Allow / · Disallow /api/ -> /robots.txt)"]
    CaseStudies["lib/case-studies.ts (10 slugs)"] --> Sitemap
    Articles["lib/articles.ts (4 slugs)"] --> Sitemap
    Profile["lib/profile.ts (identity & socials)"] --> Layout
```

---

## 2. Route Priority Matrix (`app/sitemap.ts`)

| Route Pattern | Count | `changeFrequency` | `priority` |
| :--- | :---: | :---: | :---: |
| `/` | 1 | `weekly` | `1.0` |
| `/projects`, `/services` | 2 | `monthly` | `0.9` |
| `/writing`, `/about` | 2 | `monthly` | `0.85` |
| `/projects/[slug]` | 10 | `monthly` | `0.8` |
| `/writing/[slug]` | 4 | `monthly` | `0.75` |

---

## 3. Verification Plan

1. `npx tsc --noEmit` — zero TypeScript errors.
2. `$env:NODE_OPTIONS="--max-old-space-size=4096"; npm run build` — verify `/sitemap.xml` and `/robots.txt` appear cleanly in the Next.js static route manifest alongside all 23 existing routes.
3. Inspect JSON-LD output validity (valid JSON, no `undefined` fields, real verified `sameAs` links from `lib/profile.ts`).
