"use client";

import { useCallback, useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import type { Domain, DomainsResponse } from "@/types";

type Status = "loading" | "success" | "error";

export default function DomainExpertise() {
  const [status, setStatus] = useState<Status>("loading");
  const [domains, setDomains] = useState<Domain[]>([]);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/programs");
      if (!res.ok) throw new Error(String(res.status));
      const data: DomainsResponse = await res.json();
      setDomains(data.domains);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section id="domains" className="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={<>Our <Hl>Domain Expertise</Hl></>}
          subtitle={<><Hl>Specialized programs</Hl> designed to fuel innovation</>}
        />
        <p className="mt-3 text-center text-xs text-slate-400">
          Loaded from <code className="text-slate-500">/api/programs</code>
        </p>

        <div className="mt-12">
          {status === "loading" && <DomainsSkeleton />}
          {status === "error" && <DomainsError onRetry={load} />}
          {status === "success" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {domains.map((d) => (
                <DomainCard key={d.id} domain={d} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function DomainCard({ domain }: { domain: Domain }) {
  return (
    <div className="group flex items-start gap-4 rounded-card border border-slate-200/70 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 transition-colors group-hover:bg-brand-500 group-hover:text-white">
        <Icon name={domain.icon} className="h-6 w-6" />
      </span>
      <div>
        <h3 className="font-display text-base font-bold text-ink">{domain.title}</h3>
        <p className="mt-1 text-sm text-slate-500">{domain.description}</p>
      </div>
    </div>
  );
}

function DomainsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading domains">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-start gap-4 rounded-card border border-slate-200/70 bg-white p-5">
          <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-slate-100" />
          <div className="flex-1">
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
            <div className="mt-2 h-3 w-full animate-pulse rounded bg-slate-50" />
            <div className="mt-1.5 h-3 w-5/6 animate-pulse rounded bg-slate-50" />
          </div>
        </div>
      ))}
    </div>
  );
}

function DomainsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mx-auto max-w-md rounded-card border border-brand-200 bg-brand-50 p-8 text-center">
      <p className="font-display text-lg font-bold text-ink">We couldn&apos;t load the domains.</p>
      <p className="mt-2 text-sm text-slate-600">Something went wrong fetching the list. Please try again.</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
      >
        Retry
      </button>
    </div>
  );
}
