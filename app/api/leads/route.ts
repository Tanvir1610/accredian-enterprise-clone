import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import type { Lead, LeadResponse } from "@/types";

// A simple, valid-enough email pattern for form validation.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// In-memory fallback store. Persists for the lifetime of the server process.
// This is a deliberate simplification for the assignment scope — see README.
const memoryStore: Lead[] = [];

// Best-effort append to a JSON file in the OS temp dir. On serverless hosts
// (e.g. Vercel) only the temp dir is writable and it is ephemeral, so this is
// a demonstration of persistence rather than a durable store.
async function persistLead(lead: Lead): Promise<void> {
  memoryStore.push(lead);

  try {
    const file = path.join(os.tmpdir(), "meridian-leads.json");
    let existing: Lead[] = [];
    try {
      const raw = await fs.readFile(file, "utf-8");
      existing = JSON.parse(raw) as Lead[];
    } catch {
      // File does not exist yet — start a fresh array.
    }
    existing.push(lead);
    await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf-8");
  } catch {
    // If the filesystem is not writable, the in-memory store still holds it.
  }
}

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

  await persistLead(lead);
  // Server-side log so submissions are visible in dev and in Vercel logs.
  console.log("[lead captured]", { ...lead, at: new Date().toISOString() });

  const res: LeadResponse = {
    ok: true,
    message: "Thanks — a member of our team will be in touch within one business day.",
  };
  return NextResponse.json(res, { status: 201 });
}
