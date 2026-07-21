"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import type { Lead, LeadResponse } from "@/types";

type SubmitState = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<keyof Lead, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY: Lead = { name: "", email: "", company: "", message: "" };

export default function LeadCaptureForm() {
  const [values, setValues] = useState<Lead>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<SubmitState>("idle");
  const [serverMessage, setServerMessage] = useState("");

  // Mirror the server-side rules for instant client feedback.
  function validate(v: Lead): FieldErrors {
    const e: FieldErrors = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid work email.";
    if (v.company.trim().length < 2) e.company = "Tell us your company.";
    if (v.message.trim().length < 10) e.message = "Add a short message (10+ characters).";
    return e;
  }

  function update(field: keyof Lead, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }
    setState("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: LeadResponse = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setState("error");
        setServerMessage(data.message || "Something went wrong. Please try again.");
        return;
      }
      setState("success");
      setServerMessage(data.message);
      setValues(EMPTY);
    } catch {
      setState("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-card border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-500">
          <Icon name="check" className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-ink">Request received</h3>
        <p className="mt-2 text-sm text-slate-600">{serverMessage}</p>
        <button type="button" onClick={() => setState("idle")} className="mt-5 text-sm font-medium text-brand-500 underline underline-offset-4 hover:text-brand-600">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-card border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Full name" value={values.name} error={errors.name} onChange={(v) => update("name", v)} placeholder="Alex Morgan" />
        <Field id="email" label="Work email" type="email" value={values.email} error={errors.email} onChange={(v) => update("email", v)} placeholder="alex@company.com" />
      </div>
      <div className="mt-4">
        <Field id="company" label="Company" value={values.company} error={errors.company} onChange={(v) => update("company", v)} placeholder="Company name" />
      </div>
      <div className="mt-4">
        <label htmlFor="message" className="block text-sm font-medium text-ink">What are you hoping to solve?</label>
        <textarea
          id="message"
          rows={4}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Tell us about your teams and the capability gaps you're facing."
          aria-invalid={!!errors.message}
          className={fieldClasses(!!errors.message)}
        />
        {errors.message && <ErrorText>{errors.message}</ErrorText>}
      </div>
      {state === "error" && serverMessage && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{serverMessage}</p>
      )}
      <div className="mt-6 flex items-center gap-4">
        <Button as="button" type="submit" size="lg" disabled={state === "submitting"}>
          {state === "submitting" ? "Sending…" : "Enquire Now"}
          {state !== "submitting" && <Icon name="arrow-right" className="h-4 w-4" />}
        </Button>
        <p className="text-xs text-slate-400">No spam. We reply within one business day.</p>
      </div>
    </form>
  );
}

function fieldClasses(hasError: boolean): string {
  return [
    "mt-1.5 w-full rounded-xl border bg-slate-50/60 px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors",
    hasError ? "border-red-300 focus:ring-red-200" : "border-slate-200 focus:border-brand-400 focus:ring-brand-200",
  ].join(" ");
}

interface FieldProps {
  id: string; label: string; value: string; onChange: (v: string) => void;
  error?: string; type?: string; placeholder?: string;
}

function Field({ id, label, value, onChange, error, type = "text", placeholder }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">{label}</label>
      <input id={id} type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} className={fieldClasses(!!error)} />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <p className="mt-1.5 text-xs text-red-500">{children}</p>;
}
