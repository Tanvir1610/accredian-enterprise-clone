import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import { PARTNER_LOGOS } from "@/lib/data";

// Placeholder wordmarks (not real brand marks) to avoid IP concerns.
export default function Clients() {
  return (
    <section id="clients" className="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={<>Our Proven <Hl>Partnerships</Hl></>}
          subtitle={<>Successful collaborations with the <Hl>industry&apos;s best</Hl></>}
        />
        <ul className="mt-12 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNER_LOGOS.map((logo) => (
            <li key={logo.id} className="flex items-center justify-center">
              <span className="font-display text-xl font-bold tracking-tight text-slate-400 transition-colors hover:text-slate-600">
                {logo.name}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
