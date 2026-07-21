import Container from "@/components/ui/Container";
import { PARTNER_LOGOS } from "@/lib/data";

// Placeholder wordmarks (not real brand marks) to avoid any IP concerns.
export default function TrustedBy() {
  return (
    <section aria-label="Trusted by" className="border-y border-pine-100 bg-ivory-soft/60">
      <Container className="py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-pine-700/50">
          Learning teams at fast-moving companies build with Meridian
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {PARTNER_LOGOS.map((logo) => (
            <li
              key={logo.id}
              className="font-display text-lg font-semibold tracking-tight text-pine-700/40 grayscale transition-colors hover:text-pine-700/70"
            >
              {logo.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
