import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { HERO_HIGHLIGHTS } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-20 py-10 sm:py-14">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-tint">
          <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:gap-6 lg:p-16">
            {/* Left: copy */}
            <div className="animate-fade-up">
              <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl">
                Next-Gen <span className="text-brand-500">Expertise</span>
                <br className="hidden sm:block" /> For Your{" "}
                <span className="text-brand-500">Enterprise</span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-slate-600">
                Cultivate high-performance teams through applied, expert-led learning.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {HERO_HIGHLIGHTS.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button as="a" href="#contact" size="lg">
                  Enquire Now
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Button>
                <Button as="a" href="#edge" variant="ghost" size="lg">
                  Explore the Edge
                </Button>
              </div>
            </div>

            {/* Right: abstract product illustration (placeholder for hero imagery). */}
            <div className="relative hidden lg:block">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Lightweight SVG "learning dashboard" — stands in for hero photography. */
function HeroIllustration() {
  return (
    <svg viewBox="0 0 460 360" className="mx-auto w-full max-w-md" role="img" aria-label="Illustration of a learning dashboard">
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6bff" />
          <stop offset="1" stopColor="#1847b8" />
        </linearGradient>
      </defs>
      <rect x="40" y="40" width="380" height="280" rx="18" fill="#fff" stroke="#dbe7ff" />
      <rect x="40" y="40" width="380" height="52" rx="18" fill="url(#hg)" />
      <circle cx="66" cy="66" r="6" fill="#fff" opacity="0.9" />
      <circle cx="86" cy="66" r="6" fill="#fff" opacity="0.6" />
      <circle cx="106" cy="66" r="6" fill="#fff" opacity="0.4" />
      {/* bars */}
      <g>
        <rect x="70" y="230" width="34" height="60" rx="6" fill="#bcd2ff" />
        <rect x="120" y="200" width="34" height="90" rx="6" fill="#8fb3ff" />
        <rect x="170" y="170" width="34" height="120" rx="6" fill="#5a8bff" />
        <rect x="220" y="140" width="34" height="150" rx="6" fill="#2f6bff" />
      </g>
      {/* rising line */}
      <path d="M70 200 L140 170 L210 150 L300 110" fill="none" stroke="#1847b8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="300" cy="110" r="7" fill="#1847b8" />
      {/* side cards */}
      <rect x="300" y="150" width="90" height="30" rx="8" fill="#eaf2ff" />
      <rect x="300" y="190" width="90" height="30" rx="8" fill="#eaf2ff" />
      <rect x="300" y="230" width="90" height="30" rx="8" fill="#eaf2ff" />
    </svg>
  );
}
