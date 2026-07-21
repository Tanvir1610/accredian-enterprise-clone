# Convex backend

This directory holds the Convex schema and functions for lead storage.

- `schema.ts` — the `leads` table.
- `leads.ts` — `createLead` mutation (used by the app) and `listLeads` query.
- `_generated/` — created by `npx convex dev`; do not edit or commit.

## First-time setup

```bash
npx convex dev          # logs in, provisions/links the deployment, generates _generated/
```

This writes `NEXT_PUBLIC_CONVEX_URL` into `.env.local`. The deployment used for
this project:

- Cloud URL:  https://kindly-reindeer-860.convex.cloud
- HTTP URL:   https://kindly-reindeer-860.convex.site

Once `npx convex dev` is running (or after `npx convex deploy`), the Next.js
route `app/api/leads/route.ts` will persist submissions into the `leads` table.
