# Muhammad Hamza Ahmad — Engineering Portfolio

Personal portfolio, architectural case study archive, and interactive services platform for **Muhammad Hamza Ahmad** (`Hamza-Codez`), Full-Stack Engineer & AI Systems Architect.

- **Live Site**: [hamzaahmad.dev](https://hamzaahmad.dev)
- **GitHub**: [@Hamza-Codez](https://github.com/Hamza-Codez)
- **LinkedIn**: [Muhammad Hamza Ahmad](https://www.linkedin.com/in/m-hamza-ahmad-0030452b4/)
- **Direct Contact**: `dev.hamzaahmad@gmail.com`

---

## Architecture & Route Map

| Route | Purpose |
| --- | --- |
| `/` | 7-scene interactive portfolio theater (Hero, Manifesto, Selected Works, Capabilities, Trajectory, Credentials, Contact & Help Desk Bot) |
| `/projects` | Single-viewport Mac Studio Display & Mac Mini swimlane exhibition across 10 verified builds |
| `/projects/[slug]` | Architectural case studies with interactive Three.js / R3F 3D system diagrams |
| `/services` | 3D overhead projector slides briefing room, interactive desktop scope estimator, gallery-rail engagement standards, and dark metallic FAQ console |
| `/api/contact` | Rate-limited contact relay supporting Resend API, custom webhook, or graceful `mailto:` fallback |
| `/api/og` | Dynamic `1200×630` Edge OpenGraph social share card generator |
| `/llms.txt` | Structured Markdown dossier for AI agents and generative search engines (GEO) |
| `/sitemap.xml` & `/robots.txt` | Static XML sitemap and crawler directives (SEO / AEO) |

---

## Tech Stack & Design System

- **Framework**: Next.js 16 (App Router + Turbopack), React 19, TypeScript
- **Styling**: Tailwind CSS v4 with a strict 3-token Swiss architectural palette (`#0A0A0B` Obsidian, `#FFFFFF` Pure Paper, `#E63216` Vermilion) and brushed `.metallic-black-surface` / `.metallic-red-surface` textures
- **Typography**: `Space Grotesk` (Display), `Geist` (Prose), `Geist Mono` (Coordinates & Tabular Numerals)
- **Motion & 3D**: GSAP, Framer Motion, Lenis Smooth Scroll, Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`)

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Verification checks
npm run lint
npx tsc --noEmit
npm run build
```

---

## Production Environment Variables

Configure these in `.env.local` (or Vercel Project Settings → Environment Variables):

```bash
NEXT_PUBLIC_SITE_URL=https://hamzaahmad.dev

# Option A: Resend Email Relay (Recommended)
RESEND_API_KEY=
CONTACT_FROM_EMAIL=Portfolio Inquiry <onboarding@resend.dev>
CONTACT_TO_EMAIL=dev.hamzaahmad@gmail.com

# Option B: Webhook / Formspree Fallback
CONTACT_WEBHOOK_URL=
```
