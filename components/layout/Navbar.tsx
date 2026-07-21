"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/layout/Logo";
import { NAV_LINKS } from "@/lib/data";
import { useActiveSection } from "@/lib/hooks/useActiveSection";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const sectionIds = useMemo(() => NAV_LINKS.map((l) => l.sectionId), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <Container>
        <nav ref={panelRef} className="flex h-[68px] items-center justify-between" aria-label="Primary">
          <a href="#home" aria-label="Accredian home" className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
            <Logo />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.sectionId;
              return (
                <li key={link.sectionId}>
                  <a
                    href={link.href}
                    className={[
                      "relative rounded-full px-3 py-2 text-sm font-medium transition-colors",
                      isActive ? "text-brand-500" : "text-slate-600 hover:text-brand-500",
                    ].join(" ")}
                  >
                    {link.label}
                    {isActive && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand-500" />}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden xl:block">
            <Button as="a" href="#contact">Enquire Now</Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink ring-1 ring-inset ring-slate-200 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </nav>
      </Container>

      {open && (
        <div id="mobile-menu" className="animate-slide-down border-t border-slate-200 bg-white xl:hidden">
          <Container>
            <ul className="flex flex-col py-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.sectionId;
                return (
                  <li key={link.sectionId}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={[
                        "block rounded-lg px-3 py-3 text-base font-medium transition-colors",
                        isActive ? "bg-brand-50 text-brand-500" : "text-slate-700 hover:bg-brand-50",
                      ].join(" ")}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
              <li className="mt-2 px-3 pb-2">
                <Button as="a" href="#contact" size="lg" className="w-full" onClick={() => setOpen(false)}>
                  Enquire Now
                </Button>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
