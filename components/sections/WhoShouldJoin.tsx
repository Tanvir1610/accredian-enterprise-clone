import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { WHO_SHOULD_JOIN } from "@/lib/data";

export default function WhoShouldJoin() {
  const { fit, notFit } = WHO_SHOULD_JOIN;
  return (
    <section className="py-6">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-brand-600 px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-100">Who should join?</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Strategic skill enhancement</h2>
            <p className="mt-3 text-brand-100">
              Built for teams that want applied capability — and honest about who it isn&apos;t for.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Panel title={fit.title} points={fit.points} positive />
            <Panel title={notFit.title} points={notFit.points} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Panel({ title, points, positive = false }: { title: string; points: string[]; positive?: boolean }) {
  return (
    <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <ul className="mt-4 space-y-3">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-sm text-white/90">
            <span className={["mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full", positive ? "bg-white text-brand-600" : "bg-white/20 text-white"].join(" ")}>
              <Icon name={positive ? "check" : "x"} className="h-3 w-3" />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
