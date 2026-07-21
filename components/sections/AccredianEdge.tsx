import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { EDGE_ASPECTS } from "@/lib/data";

export default function AccredianEdge() {
  return (
    <section id="edge" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={<>The <Hl>Accredian Edge</Hl></>}
          subtitle={<>Key aspects of <Hl>our strategic training</Hl></>}
        />

        {/* Desktop: connected horizontal timeline with alternating labels. */}
        <div className="mt-16 hidden lg:block">
          <div className="relative flex justify-between">
            {/* connecting line through the node row */}
            <span className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-brand-100" aria-hidden="true" />
            {EDGE_ASPECTS.map((a, i) => {
              const above = i % 2 === 0;
              return (
                <div key={a.id} className="relative flex w-full flex-col items-center">
                  {above && <EdgeCard aspect={a} className="mb-5" />}
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-brand-500 text-white shadow-md shadow-brand-500/30">
                    <Icon name={a.icon} className="h-6 w-6" />
                  </span>
                  {!above && <EdgeCard aspect={a} className="mt-5" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / tablet: vertical timeline. */}
        <ol className="mt-12 space-y-6 lg:hidden">
          {EDGE_ASPECTS.map((a) => (
            <li key={a.id} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-ink">{a.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{a.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function EdgeCard({
  aspect,
  className = "",
}: {
  aspect: (typeof EDGE_ASPECTS)[number];
  className?: string;
}) {
  return (
    <div className={`w-[92%] text-center ${className}`}>
      <h3 className="font-display text-sm font-bold text-ink">{aspect.title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{aspect.description}</p>
    </div>
  );
}
