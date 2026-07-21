import { NextResponse } from "next/server";
import { DOMAINS } from "@/lib/data";
import type { DomainsResponse } from "@/types";

// GET /api/programs
// Serves the Domain Expertise catalog ("Specialized Programs"). In a real app
// this would query a database or CMS; here it returns typed, hardcoded data.
export async function GET() {
  const body: DomainsResponse = { domains: DOMAINS };

  return NextResponse.json(body, {
    status: 200,
    headers: {
      "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
