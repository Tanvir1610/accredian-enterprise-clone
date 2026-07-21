import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import LeadCaptureForm from "@/components/sections/LeadCaptureForm";

const POINTS = [
  "A curriculum tailored to your roadmap",
  "A dedicated success partner from day one",
  "Dashboards that report capability lift",
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:pt-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-500">Talk to us</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              Let&apos;s scope a program around your teams
            </h2>
            <p className="mt-4 max-w-md text-slate-600">
              Tell us where you&apos;re headed and the gaps you&apos;re facing. We&apos;ll come back
              with a tailored plan — no obligation, no generic pitch.
            </p>
            <ul className="mt-8 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  <span className="text-sm text-slate-700">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <LeadCaptureForm />
        </div>
      </Container>
    </section>
  );
}
