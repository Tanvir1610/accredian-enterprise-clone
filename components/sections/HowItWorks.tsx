import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { PROCESS_STEPS } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={<>How We <Hl>Deliver Results</Hl> That Matter</>}
          subtitle={<>A structured <Hl>three-step approach</Hl> to skill development</>}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <div key={step.id} className="relative rounded-card border border-brand-100 bg-brand-50/50 p-8 text-center">
              <span className="absolute left-5 top-5 flex h-7 w-7 items-center justify-center rounded-full border border-brand-200 bg-white text-sm font-bold text-brand-500">
                {step.step}
              </span>
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-white shadow-md shadow-brand-500/30">
                <Icon name={step.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
