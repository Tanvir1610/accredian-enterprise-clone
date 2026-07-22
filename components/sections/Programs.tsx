"use client";

import { useCallback, useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";

type Program = {
  id: string;
  tag: string;
  format: string;
  title: string;
  description: string;
  duration: string;
};

type ProgramsResponse = {
  programs: Program[];
};

type Status = "loading" | "success" | "error";

export default function Programs() {
  const [status, setStatus] = useState<Status>("loading");
  const [programs, setPrograms] = useState<Program[]>([]);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/programs");
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      const data: ProgramsResponse = await res.json();
      setPrograms(data.programs);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section id="programs" className="scroll-mt-20 bg-ivory-soft/60 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            {...({
              eyebrow: "Programs",
              title: "Tracks your teams can start this quarter",
              intro:
                "A living catalog, tailored during onboarding. Every track is delivered with mentors, applied projects, and progress you can report on.",
            } as any)}
          />
          <p className="hidden text-sm text-pine-700/50 sm:block">
            Served live from <code className="text-pine-600">/api/programs</code>
          </p>
        </div>

        <div className="mt-12">
          {status === "loading" && <ProgramsSkeleton />}
          {status === "error" && <ProgramsError onRetry={load} />}
          {status === "success" && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {programs.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function ProgramCard({ program }: { program: Program }) {
  return (
    <Card interactive className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-pine-50 px-3 py-1 text-xs font-semibold text-pine-600">
          {program.tag}
        </span>
        <span className="text-xs font-medium text-pine-700/50">
          {program.format}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">
        {program.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-pine-700/70">
        {program.description}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-pine-100 pt-4">
        <span className="text-sm text-pine-700/60">{program.duration}</span>
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-pine-700 transition-colors hover:text-pine-900"
        >
          Discuss this track
          <Icon name="arrow-right" className="h-3.5 w-3.5" />
        </a>
      </div>
    </Card>
  );
}

function ProgramsSkeleton() {
  return (
    <div
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      aria-hidden="true"
      role="status"
      aria-label="Loading programs"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-card border border-pine-100 bg-white p-6"
        >
          <div className="h-6 w-16 animate-pulse rounded-full bg-pine-100" />
          <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-pine-100" />
          <div className="mt-3 space-y-2">
            <div className="h-3 w-full animate-pulse rounded bg-pine-50" />
            <div className="h-3 w-5/6 animate-pulse rounded bg-pine-50" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-pine-50" />
          </div>
          <div className="mt-6 h-4 w-24 animate-pulse rounded bg-pine-100" />
        </div>
      ))}
    </div>
  );
}

function ProgramsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-card border border-amber-brand/30 bg-amber-brand/5 p-8 text-center">
      <p className="font-display text-lg font-semibold text-ink">
        We couldn&apos;t load the programs.
      </p>
      <p className="mt-2 text-sm text-pine-700/70">
        Something went wrong fetching the catalog. Please try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-pine-600 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-pine-700"
      >
        Retry
      </button>
    </div>
  );
}
