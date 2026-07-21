import Container from "@/components/ui/Container";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";

const SOCIALS = ["Facebook", "LinkedIn", "Twitter", "Instagram", "YouTube"];

const ABOUT_LINKS = ["About", "Blog", "Why Accredian"];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-12">
        {/* Top row: logo + socials on the left, CTA on the right. */}
        <div className="flex flex-col gap-8 border-b border-slate-200 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s}
                  href="#home"
                  aria-label={s}
                  className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-500 transition-colors hover:bg-brand-500 hover:text-white"
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start gap-1 md:items-end">
            <Button as="a" href="#contact">Enquire Now</Button>
            <span className="text-sm text-slate-500">Speak with our advisor</span>
          </div>
        </div>

        {/* Link + contact columns. */}
        <div className="grid gap-8 py-8 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-base font-bold text-ink">Accredian</h3>
            <ul className="mt-4 space-y-2.5">
              {ABOUT_LINKS.map((l) => (
                <li key={l}>
                  <a href="#home" className="text-sm text-slate-500 transition-colors hover:text-brand-500">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-ink">Contact us</h3>
            <p className="mt-4 text-sm text-slate-500">
              Email us:{" "}
              <a href="mailto:enterprise@example.com" className="text-brand-500 hover:underline">
                enterprise@example.com
              </a>
            </p>
            <p className="mt-2 max-w-sm text-sm text-slate-500">
              Office: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
            </p>
          </div>
        </div>

        <p className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {year} Accredian — a structural clone built for a portfolio assignment. Not affiliated
          with Accredian / FullStack Education Pvt Ltd.
        </p>
      </Container>
    </footer>
  );
}
