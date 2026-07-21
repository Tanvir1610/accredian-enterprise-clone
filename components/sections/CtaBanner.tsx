import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function CtaBanner() {
  return (
    <section className="py-6">
      <Container>
        <div className="relative overflow-hidden rounded-[24px] bg-brand-500 px-6 py-10 sm:px-12">
          {/* concentric ring accents */}
          <div className="pointer-events-none absolute -right-16 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-white/10 sm:block" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-4 top-1/2 hidden h-44 w-44 -translate-y-1/2 rounded-full border border-white/10 sm:block" aria-hidden="true" />
          <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-500">
                <Icon name="headset" className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Want to learn more about our training solutions?
                </h2>
                <p className="mt-1 text-brand-100">Get expert guidance for your team&apos;s success.</p>
              </div>
            </div>
            <Button as="a" href="#contact" variant="white" size="lg" className="shrink-0">
              Contact Us
              <Icon name="arrow-right" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
