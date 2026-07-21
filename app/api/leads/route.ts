import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { makeFunctionReference } from "convex/server";
import type { Lead, LeadResponse } from "@/types";

// A simple, valid-enough email pattern for form validation.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reference the Convex mutation by name so this route compiles without the
// generated client. After you run `npx convex dev`, you can switch to the fully
// type-safe generated reference instead:
//
//   import { api } from "@/convex/_generated/api";
//   await convex.mutation(api.leads.createLead, lead);
//
const createLead = makeFunctionReference<"mutation">("leads:createLead");

function validate(input: Partial<Lead>): {
  ok: boolean;
  errors: Partial<Record<keyof Lead, string>>;
} {
  const errors: Partial<Record<keyof Lead, string>> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!input.email || !EMAIL_RE.test(input.email.trim())) {
    errors.email = "Please enter a valid work email.";
  }
  if (!input.company || input.company.trim().length < 2) {
    errors.company = "Please tell us your company.";
  }
  if (!input.message || input.message.trim().length < 10) {
    errors.message = "Please add a short message (at least 10 characters).";
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

// POST /api/leads
// Validates the payload, then persists it to Convex (the `leads` table) via the
// `createLead` mutation. Convex is the source of truth; this route stays as a
// thin, validated boundary in front of it.
export async function POST(request: Request) {
  let payload: Partial<Lead>;

  try {
    payload = (await request.json()) as Partial<Lead>;
  } catch {
    const res: LeadResponse = {
      ok: false,
      message: "Request body must be valid JSON.",
    };
    return NextResponse.json(res, { status: 400 });
  }

  const { ok, errors } = validate(payload);
  if (!ok) {
    const res: LeadResponse = {
      ok: false,
      message: "Some fields need attention.",
      errors,
    };
    return NextResponse.json(res, { status: 422 });
  }

  const lead: Lead = {
    name: payload.name!.trim(),
    email: payload.email!.trim(),
    company: payload.company!.trim(),
    message: payload.message!.trim(),
  };

  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL ?? process.env.CONVEX_URL;

  if (convexUrl) {
    try {
      const convex = new ConvexHttpClient(convexUrl);
      await convex.mutation(createLead, lead);
    } catch (err) {
      console.error("[convex] failed to store lead", err);
      const res: LeadResponse = {
        ok: false,
        message: "We couldn't save your request just now. Please try again shortly.",
      };
      return NextResponse.json(res, { status: 502 });
    }
  } else {
    // Lets the app run in a bare checkout before Convex is configured.
    console.warn(
      "[leads] NEXT_PUBLIC_CONVEX_URL is not set — lead was validated but not persisted. Run `npx convex dev`."
    );
  }

  console.log("[lead captured]", { ...lead, at: new Date().toISOString() });

  const res: LeadResponse = {
    ok: true,
    message: "Thanks — a member of our team will be in touch within one business day.",
  };
  return NextResponse.json(res, { status: 201 });
}
