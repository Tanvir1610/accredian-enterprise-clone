import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import LeadCaptureForm from "@/components/sections/LeadCaptureForm";

const POINTS = [
  "A tailored curriculum mapped to your roadmap",
  "A dedicated success partner from kickoff to review",
  "Dashboards that report capability lift, not seat time",
];

export default function CTASection() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: reiterated value proposition. */}
          <div className="lg:pt-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-pine-500">
              <span className="h-px w-6 bg-amber-brand" aria-hidden="true" />
              Talk to us
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Let&apos;s scope a program around your teams.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-pine-700/80">
              Tell us where you&apos;re headed and the gaps you&apos;re facing.
              We&apos;ll come back with a tailored plan — no obligation, no
              generic pitch.
            </p>

            <ul className="mt-8 space-y-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pine-600 text-ivory">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  <span className="text-sm text-pine-700/80">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: the lead capture form (bonus requirement). */}
          <LeadCaptureForm />
        </div>
      </Container>
    </section>
  );
}
