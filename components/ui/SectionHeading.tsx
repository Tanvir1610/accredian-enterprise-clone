import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Title may include <span className="text-brand-500"> for the two-tone effect. */
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/**
 * Centered two-tone heading + subtitle, matching the reference site's pattern
 * (black title with a blue-highlighted phrase, and a lighter subtitle beneath).
 */
export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-slate-500 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

/** Small helper to render a highlighted (blue) span inside a heading. */
export function Hl({ children }: { children: ReactNode }) {
  return <span className="text-brand-500">{children}</span>;
}
