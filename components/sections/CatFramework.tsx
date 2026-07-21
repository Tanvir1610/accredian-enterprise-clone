import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import { CAT_STAGES } from "@/lib/data";

export default function CatFramework() {
  return (
    <section id="cat" className="scroll-mt-20 bg-tint py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={<>The <Hl>CAT Framework</Hl></>}
          subtitle={<>Our proven approach to <Hl>learning excellence</Hl></>}
        />

        <div className="relative mt-16">
          {/* S-curve connector (desktop only). */}
          <svg
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-40 w-full -translate-y-1/2 text-brand-300 lg:block"
            viewBox="0 0 1000 160"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M120 80 C 260 -20, 340 180, 500 80 S 740 -20, 880 80"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative grid gap-10 lg:grid-cols-3">
            {CAT_STAGES.map((s) => (
              <div key={s.id} className="flex flex-col items-center text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-brand-500 font-display text-3xl font-bold text-white shadow-lg shadow-brand-500/30">
                  {s.letter}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-slate-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
