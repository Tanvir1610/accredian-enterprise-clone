"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { FAQ_CATEGORIES } from "@/lib/data";

export default function Faqs() {
  const [activeCat, setActiveCat] = useState(FAQ_CATEGORIES[0].id);
  const [openItem, setOpenItem] = useState<string | null>(FAQ_CATEGORIES[0].items[0]?.id ?? null);

  const category = FAQ_CATEGORIES.find((c) => c.id === activeCat)!;

  function selectCat(id: string) {
    setActiveCat(id);
    const first = FAQ_CATEGORIES.find((c) => c.id === id)?.items[0]?.id ?? null;
    setOpenItem(first);
  }

  return (
    <section id="faqs" className="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading align="left" title={<>Frequently Asked <Hl>Questions</Hl></>} />

        <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Category tabs */}
          <div className="flex flex-row gap-3 overflow-x-auto lg:flex-col">
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCat;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCat(cat.id)}
                  aria-pressed={isActive}
                  className={[
                    "shrink-0 rounded-xl border px-5 py-4 text-left text-sm font-semibold transition-colors",
                    isActive
                      ? "border-brand-300 bg-white text-brand-500 shadow-sm"
                      : "border-slate-200 bg-white/60 text-slate-500 hover:text-brand-500",
                  ].join(" ")}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Accordion */}
          <div className="divide-y divide-slate-200 rounded-card border border-slate-200 bg-white px-6">
            {category.items.map((item) => {
              const isOpen = openItem === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenItem(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-base font-semibold text-ink">{item.question}</span>
                      <Icon
                        name="chevron-down"
                        className={["h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200", isOpen ? "rotate-180" : ""].join(" ")}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-${item.id}`}
                    className={["grid overflow-hidden transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"].join(" ")}
                  >
                    <div className="min-h-0">
                      <p className="pb-5 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button as="a" href="#contact" size="lg">Enquire Now</Button>
        </div>
      </Container>
    </section>
  );
}
