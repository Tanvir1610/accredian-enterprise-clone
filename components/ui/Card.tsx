import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

/** Base surface used across sections. */
export default function Card({
  children,
  className = "",
  interactive = false,
}: CardProps) {
  return (
    <div
      className={[
        "rounded-card border border-slate-200/70 bg-white p-6",
        interactive
          ? "transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
          : "",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
