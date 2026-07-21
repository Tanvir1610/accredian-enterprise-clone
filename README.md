# Accredian Enterprise — Partial Clone

A partial, **structural clone** of the Accredian Enterprise landing page
(reference: https://enterprise.accredian.com/), built with Next.js. It
reproduces the reference site's **section flow, layout patterns, and UX** —
but every line of copy is original, all imagery is placeholder/illustrated, and
partner "logos" are text placeholders. No marketing text, brand photography, or
template code is copied from the reference.

## Live Demo

> Add your Vercel URL here after deploying: `https://<your-project>.vercel.app`

## Setup Instructions

```bash
git clone https://github.com/<you>/accredian-enterprise-clone.git
cd accredian-enterprise-clone
npm install
npm run dev          # http://localhost:3000
```

Production check before deploying:

```bash
npm run build && npm start
```

No environment variables are required. See `.env.local.example` for placeholders
reserved for future integrations.

## Approach

**Faithful structure, original execution.** I studied the reference site section
by section and rebuilt the same flow, keeping the same nav and section order so
it reads clearly as a clone of *that* page:

Hero → Stats (Track Record) → Clients (Partnerships) → The Accredian Edge →
Domain Expertise → Course Segmentation → Who Should Join → CAT Framework →
How It Works → FAQs → Testimonials → CTA banner → Contact → Footer.

Within that structure, the copy, colours, type, icons, illustrations, and every
component are my own. The reference's two-tone headings (a black title with a
blue-highlighted phrase) are reproduced as a *layout pattern* via a small `Hl`
helper, not by copying their words.

**Component breakdown.** Reusable primitives live in `components/ui/`
(`Button`, `Card`, `Container`, `SectionHeading` + `Hl`, `Icon`). Layout chrome
(`Navbar`, `Footer`, `Logo`) is in `components/layout/`, and each page section is
its own file in `components/sections/`. Data is centralised in `lib/data.ts`.

**Server vs client split is deliberate.** Static sections render on the server;
only genuinely interactive pieces are client components (`Navbar`, `Stats`
counters, `DomainExpertise` fetch, `Faqs` tabs/accordion, `Testimonials`
carousel, `LeadCaptureForm`). This keeps First Load JS at ~95 kB.

**Notable decisions.**
- The reference's decorative curved/dashed timelines (the Edge and the CAT
  framework) are re-implemented as a clean connected timeline and an SVG S-curve
  — simpler, fully responsive, and accessible, in the spirit of "clarity over
  pixel-perfect".
- Hero and course-segmentation imagery are lightweight SVG/gradient placeholders
  rather than stock photos, to stay self-contained and avoid using the
  reference's photography.
- Partner logos are text wordmarks for placeholder companies, so no real brand
  marks (IBM, Bayer, etc.) are reproduced.

## Tech Stack

- **Next.js 14 (App Router)** + TypeScript
- **Tailwind CSS** with a custom blue theme in `tailwind.config.ts`
- **next/font/google** — Poppins (display) + Manrope (body)
- API via **Next.js Route Handlers** (`app/api/*/route.ts`)
- Deployed on **Vercel**

## Key Requirements — Where They Live

| Requirement | Implementation |
| --- | --- |
| App Router + TypeScript | `app/`, typed props/data in `types/index.ts` |
| Tailwind custom theme | `tailwind.config.ts` (`brand` blue scale, fonts, keyframes) |
| API route (GET) | `app/api/programs/route.ts`, consumed by `DomainExpertise.tsx` |
| API route (POST, bonus) | `app/api/leads/route.ts` with server-side validation |
| Loading + error states | Skeleton + retry in `DomainExpertise.tsx` |
| Form states + validation | `LeadCaptureForm.tsx` (idle -> submitting -> success/error) |
| Smooth scroll + active nav | `scroll-behavior` + `lib/hooks/useActiveSection.ts` (IntersectionObserver) |
| Mobile menu | `Navbar.tsx` (useState, outside-click + Escape close) |
| Animated counters | `Stats.tsx` (rAF count-up, triggers on scroll) |
| Tabbed accordion | `Faqs.tsx` (category tabs + ARIA-expanded accordion) |
| Carousel (no library) | `Testimonials.tsx` (hooks + CSS transform, auto-advance) |
| Accessibility | Semantic landmarks, one `h1`, ARIA, reduced-motion, visible focus |

## API Integration Details

- `GET /api/programs` returns the typed **Domain Expertise** list and is fetched
  **client-side** from `DomainExpertise.tsx`, so the loading skeleton and
  error/retry states are real and visible.
- `POST /api/leads` accepts `{ name, email, company, message }`, **validates
  required fields server-side** (mirrored on the client for instant feedback),
  and returns `201` on success or `422` with field-level errors.

**Persistence is deliberately simplified** for this assignment: leads are held in
an in-memory array, appended to a JSON file in the OS temp dir as a
demonstration, and logged server-side (visible in `npm run dev` and in Vercel
function logs). On serverless hosts this file is ephemeral. **With more time I'd
swap this for a real database** — e.g. Supabase/Postgres via Prisma, or Vercel
Postgres — behind the same route handler, with rate limiting and spam
protection.

## AI Usage

- **Tool used:** Claude (Anthropic).
- **Where AI helped:**
  - Analysed the reference screenshots section by section and scaffolded the
    project, the Tailwind blue theme, and a first pass of each section's markup.
  - Drafted the `useActiveSection` IntersectionObserver hook, the rAF count-up in
    `Stats.tsx`, and the SVG connectors for the Edge and CAT sections.
  - Generated the data shapes and starter copy, which I then rewrote as original
    brand voice.
- **What I reviewed / changed manually:**
  - Caught a real build error during a local production build: a footer form
    passed an `onSubmit` handler while its parent was a **Server** Component,
    which fails to compile. I restructured to fix it, then aligned the footer to
    the reference layout.
  - Decided the server/client component boundary to keep First Load JS small.
  - Re-implemented the reference's decorative curved timelines as cleaner,
    responsive, accessible versions rather than copying their exact SVG.
  - Added reduced-motion handling, Escape-to-close on the mobile menu, and ARIA
    across the accordion, tabs, and carousel.
  - Wrote all final copy and chose placeholder-over-photography to avoid using
    the reference's assets.
- **Verification:** ran `npm run build` and an end-to-end smoke test of both API
  routes (GET returns 7 domains; POST valid -> `201`, invalid -> `422`) before
  finalising.

## Improvements With More Time

- Real database for lead capture (Supabase/Postgres) + email notification.
- Real photography/illustration for the hero and course cards.
- Scroll-reveal animations on section entry and a 2-up testimonial layout.
- Unit tests (Vitest) for validation + `useActiveSection`; Playwright form test.
- CMS-driven content so non-devs can edit programs and testimonials.

## Project Structure

```
accredian-enterprise-clone/
├── app/
│   ├── layout.tsx              # Root layout, fonts (next/font), metadata
│   ├── page.tsx                # Landing page — composes all sections
│   ├── globals.css             # Tailwind directives + base styles
│   ├── icon.svg                # Favicon
│   └── api/
│       ├── programs/route.ts   # GET — Domain Expertise data
│       └── leads/route.ts      # POST — validated lead capture (bonus)
├── components/
│   ├── layout/                 # Navbar, Footer, Logo
│   ├── sections/               # Hero, Stats, Clients, AccredianEdge,
│   │                           #   DomainExpertise, CourseSegmentation,
│   │                           #   WhoShouldJoin, CatFramework, HowItWorks,
│   │                           #   Faqs, Testimonials, CtaBanner, Contact,
│   │                           #   LeadCaptureForm
│   └── ui/                     # Button, Card, Container, SectionHeading, Icon
├── lib/
│   ├── data.ts                 # Mock data (single source of truth)
│   └── hooks/useActiveSection.ts
├── types/index.ts              # Shared prop + API types
└── tailwind.config.ts          # Custom blue theme
```
