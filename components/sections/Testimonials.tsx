"use client";

import { useCallback, useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { TESTIMONIALS } from "@/lib/data";

const AUTO_MS = 6000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  const goTo = useCallback((i: number) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTO_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  return (
    <section id="testimonials" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={<>Testimonials from <Hl>Our Partners</Hl></>}
          subtitle={<>What <Hl>our clients</Hl> are saying</>}
        />

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white" aria-roledescription="carousel" aria-label="Client testimonials">
            <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
              {TESTIMONIALS.map((t, i) => (
                <figure key={t.id} className="w-full shrink-0 px-6 py-10 sm:px-14 sm:py-14" aria-hidden={i !== index}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-500 font-display text-sm font-bold text-white">
                      {t.company.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="font-display text-lg font-bold text-ink">{t.company}</span>
                  </div>
                  <blockquote className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700 sm:text-xl">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-slate-500">
                    <span className="font-semibold text-ink">{t.person}</span> — {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={["h-2 rounded-full transition-all", i === index ? "w-6 bg-brand-500" : "w-2 bg-slate-300 hover:bg-slate-400"].join(" ")}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous testimonial" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-500">
                <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
              </button>
              <button type="button" onClick={() => goTo(index + 1)} aria-label="Next testimonial" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-500">
                <Icon name="arrow-right" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
