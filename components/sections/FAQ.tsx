"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import * as data from "@/lib/data";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS = (data as any).FAQ_ITEMS ?? (data as any).faqItems ?? (data as any).default?.FAQ_ITEMS ?? (data as any).default?.faqItems ?? [];

export default function FAQ() {
  // Track the currently open item; null means all collapsed.
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="Questions we hear from L&D and people teams" />
          <p className="max-w-2xl text-sm leading-relaxed text-pine-700/75">
            Still deciding? These are the things enterprise buyers usually want to confirm before a first conversation.
          </p>

          <div className="divide-y divide-pine-100 border-y border-pine-100">
            {FAQ_ITEMS.map((item: FAQItem) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-base font-semibold text-ink sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={[
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-pine-200 text-pine-600 transition-transform duration-200",
                          isOpen ? "rotate-180 bg-pine-50" : "",
                        ].join(" ")}
                      >
                        <Icon name="chevron-down" className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    className={[
                      "grid overflow-hidden transition-all duration-300 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    ].join(" ")}
                  >
                    <div className="min-h-0">
                      <p className="pb-5 text-sm leading-relaxed text-pine-700/75">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
