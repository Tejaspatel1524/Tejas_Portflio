# Tejas Patel — Developer Portfolio

Personal developer portfolio for **Tejas Jigarkumar Patel** (B.Tech Computer Engineering Student | AI & Software Engineering), built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

## Tech Stack

- **Framework:** React 19 + TypeScript 7
- **Build Tool:** Vite 8 (with route-level code splitting via `React.lazy` / `Suspense`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS-first design tokens in `src/styles/globals.css`
- **Routing:** React Router v7 with direction-aware page transitions
- **Animation:** Framer Motion (respecting `prefers-reduced-motion`)
- **Icons:** Lucide React
- **Linting:** Oxlint

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start local dev server (http://localhost:5173)
npm run lint       # Run Oxlint
npx tsc -b --noEmit # Type-check without emitting files
npm run build      # Type-check and build production bundle to dist/
npm run preview    # Preview the production build locally
```

## Project Structure

```text
├── public/
│   ├── images/        # Portrait and project visuals (.webp)
│   ├── resume/        # Downloadable resume PDF
│   ├── favicon.svg    # Branded TP monogram favicon
│   └── robots.txt     # Basic crawler rules
├── src/
│   ├── app/           # App shell and lazy-loaded route definitions
│   ├── components/
│   │   ├── layout/    # Navbar, Footer, PageTransition
│   │   ├── portfolio/ # Section & card components (Hero, Projects, Skills, ContactForm, etc.)
│   │   └── ui/        # Reusable accessible primitives (Button, Card, Badge, Container, etc.)
│   ├── data/          # Data-driven content (profile, projects, skills, highlights, experience, about)
│   ├── lib/           # Helpers (cn, motion tokens, projectStatus, usePageMeta)
│   ├── pages/         # Home, About, Projects, ProjectDetail, Experience, Contact, NotFound
│   ├── styles/        # Tailwind v4 @import and @theme design tokens
│   └── types/         # Shared TypeScript interfaces
├── index.html
├── vercel.json        # SPA route rewrites & static image cache headers
└── vite.config.ts
```

## Routes

- `/` — Home (Hero, Featured Projects, Technical Skills, Highlights, Contact CTA)
- `/about` — About (Education, Engineering Journey, Areas of Interest, Beyond Engineering)
- `/projects` — Projects (Status filter, alternating case-study cards with expandable focus areas)
- `/projects/:slug` — Individual project case study (`ghost`, `farm-copilot`, `sentinelai`)
- `/experience` — Experience timeline and hackathon concepts
- `/contact` — Verified contact profiles, validated message form, and availability interests

## Deployment (Vercel)

`vercel.json` is configured with SPA rewrites so direct visits and refreshes on nested routes (e.g., `/projects/sentinelai`) serve `index.html` while keeping `/images/`, `/resume/`, `/assets/`, `favicon.svg`, and `robots.txt` served directly.

## Pending Configuration

- **Contact email:** Add `email` in `src/data/profile.ts` to enable the `mailto:` card on `/contact`.
- **Contact form delivery:** Form submission currently performs client-side validation only; connect a backend or email service when ready.
- **Production domain SEO:** Add `<link rel="canonical">`, `og:url`, `og:image`, and a `Sitemap:` line in `public/robots.txt` once the final production domain is confirmed.
