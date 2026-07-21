"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import { STATS } from "@/lib/data";
import type { Stat } from "@/types";

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="stats" ref={ref} className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading title={<>Our <Hl>Track Record</Hl></>} subtitle={<>The numbers behind <Hl>our success</Hl></>} />

        <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-0">
          {STATS.map((stat, i) => (
            <div
              key={stat.id}
              className={[
                "px-4 text-center",
                i > 0 ? "sm:border-l sm:border-slate-200" : "",
              ].join(" ")}
            >
              <StatNumber stat={stat} active={inView} />
              <p className="mx-auto mt-4 max-w-[16rem] text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function StatNumber({ stat, active }: { stat: Stat; active: boolean }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(stat.value);
      return;
    }
    const duration = 1400;
    let start: number | null = null;
    let frame = 0;
    const tick = (now: number) => {
      if (start === null) start = now;
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(stat.value * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, stat.value]);

  // Display large numbers compactly (e.g. 10000 → 10K).
  const shown =
    stat.value >= 1000
      ? `${Math.round(n / 1000)}K`
      : Math.round(n).toLocaleString("en-US");

  return (
    <span className="inline-flex items-center justify-center rounded-full bg-brand-50 px-6 py-2 font-display text-3xl font-bold text-brand-500 sm:text-4xl">
      {shown}
      {stat.suffix}
    </span>
  );
}
