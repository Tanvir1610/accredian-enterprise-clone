# Accredian Enterprise — Partial Clone

A partial, **structural clone** of the Accredian Enterprise landing page
(reference: https://enterprise.accredian.com/), built with Next.js. It
reproduces the reference site's **section flow, layout patterns, and UX** —
but every line of copy is original, all imagery is placeholder/illustrated, and
partner "logos" are text placeholders. No marketing text, brand photography, or
template code is copied from the reference.

## Live Demo

> Add your Vercel URL here after deploying: `https://accredian-enterprise-clone-ten-chi.vercel.app/`

## Setup Instructions

```bash
git clone https://github.com/Tanvir1610/accredian-enterprise-clone.git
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
- **Convex** — backend database + serverless functions (lead storage)
- Deployed on **Vercel**

## Key Requirements — Where They Live

| Requirement | Implementation |
| --- | --- |
| App Router + TypeScript | `app/`, typed props/data in `types/index.ts` |
| Tailwind custom theme | `tailwind.config.ts` (`brand` blue scale, fonts, keyframes) |
| API route (GET) | `app/api/programs/route.ts`, consumed by `DomainExpertise.tsx` |
| API route (POST, bonus) | `app/api/leads/route.ts` — validates, then persists to **Convex** |
| Database (bonus) | **Convex** `leads` table via the `createLead` mutation (`convex/`) |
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

**Leads are persisted to Convex** — a hosted database + serverless functions.
The Next.js route stays a thin, validated boundary: after validation it calls
the Convex `createLead` mutation (`convex/leads.ts`) via `ConvexHttpClient`,
which inserts a row into the `leads` table (`convex/schema.ts`). Convex validates
the argument types again at its own boundary. A `listLeads` query is included for
an (auth-gated) admin view.

If `NEXT_PUBLIC_CONVEX_URL` is not set (a bare checkout before Convex is
configured), the route still validates and returns `201`, logging a warning that
the lead was not persisted — so the UI works out of the box, and turns into real
persistence the moment Convex is configured.

## Backend & Database (Convex)

The Convex code lives in `convex/`:

- `schema.ts` — the `leads` table (with a `by_email` index).
- `leads.ts` — `createLead` mutation (used by the app) + `listLeads` query.

**Setup:**

```bash
npx convex dev     # logs in, links the deployment, generates convex/_generated/,
                   # deploys the functions, and writes NEXT_PUBLIC_CONVEX_URL to .env.local
```

Deployment used for this project:

- Cloud URL: `https://kindly-reindeer-860.convex.cloud`
- HTTP URL:  `https://kindly-reindeer-860.convex.site`

**On Vercel:** run `npx convex deploy` (or use the Convex Vercel integration) and
add `NEXT_PUBLIC_CONVEX_URL` to the project's Environment Variables so the
deployed route can reach the database.

> The route references the mutation by name (`makeFunctionReference`) so it
> compiles before codegen. After `npx convex dev`, it can be swapped for the
> fully type-safe generated `api` reference — noted inline in the route file.

## AI Usage

- **Tool used:** Claude (Anthropic).
- **Where AI helped:**
  - Analysed the reference screenshots section by section and scaffolded the
    project, the Tailwind blue theme, and a first pass of each section's markup.
  - Drafted the `useActiveSection` IntersectionObserver hook, the rAF count-up in
    `Stats.tsx`, and the SVG connectors for the Edge and CAT sections.
  - Generated the data shapes and starter copy, which I then rewrote as original
    brand voice.
  - Scaffolded the Convex schema/mutation and wired the `/api/leads` route to it.
- **What I reviewed / changed manually:**
  - Caught a real build error during a local production build: a footer form
    passed an `onSubmit` handler while its parent was a **Server** Component,
    which fails to compile. I restructured to fix it, then aligned the footer to
    the reference layout.
  - Decided the server/client component boundary to keep First Load JS small.
  - Kept the Next.js route as a validated boundary in front of Convex (rather than
    calling Convex straight from the client), and added graceful handling for
    when the database is unreachable or not yet configured.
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

- Email/Slack notification on new leads (Convex scheduled function or action).
- Rate limiting + spam protection on the lead route; dedupe by email.
- An auth-gated admin view backed by the existing `listLeads` query.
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
├── convex/
│   ├── schema.ts               # `leads` table
│   ├── leads.ts                # createLead mutation + listLeads query
│   └── _generated/             # created by `npx convex dev` (not committed)
├── lib/
│   ├── data.ts                 # Mock data (single source of truth)
│   └── hooks/useActiveSection.ts
├── types/index.ts              # Shared prop + API types
└── tailwind.config.ts          # Custom blue theme
```
