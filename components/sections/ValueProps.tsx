import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import * as data from "@/lib/data";

export default function ValueProps() {
  return (
    <section id="value" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading title="Learning that behaves like the rest of your business" />
        <p className="mt-4 max-w-2xl text-sm text-pine-700/70">
          Most training is bought by the seat and forgotten by the quarter. Meridian is built to close capability gaps and prove it.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(data as any).VALUE_PROPS?.map((prop: any) => (
            <Card key={prop.id} interactive>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pine-50 text-pine-600">
                <Icon name={prop.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {prop.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pine-700/70">
                {prop.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
