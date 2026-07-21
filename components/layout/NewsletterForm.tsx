"use client";

import { useState } from "react";

// Lightweight footer newsletter. Kept as its own client component so the
// Footer itself can stay a server component.
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    // Demo-only: no backend wired for the newsletter in this assignment.
    setDone(true);
    setEmail("");
  }

  if (done) {
    return (
      <p className="mt-6 max-w-sm rounded-full bg-ivory/5 px-4 py-3 text-sm text-ivory/70">
        Thanks — you&apos;re on the list.
      </p>
    );
  }

  return (
    <form
      className="mt-6 flex max-w-sm items-center gap-2"
      onSubmit={handleSubmit}
      aria-label="Newsletter signup"
    >
      <label htmlFor="newsletter" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Work email"
        className="h-11 flex-1 rounded-full border border-ivory/15 bg-ivory/5 px-4 text-sm text-ivory placeholder:text-ivory/40 focus:border-amber-brand focus:outline-none"
      />
      <button
        type="submit"
        className="h-11 shrink-0 rounded-full bg-amber-brand px-5 text-sm font-medium text-pine-900 transition-colors hover:bg-amber-soft"
      >
        Subscribe
      </button>
    </form>
  );
}
