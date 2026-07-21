interface LogoProps {
  className?: string;
  tone?: "dark" | "light";
}

/**
 * Wordmark for the clone: a lowercase "accredian" with a small tagline,
 * echoing the reference site's logo lockup. The mark is drawn from scratch
 * (an original "a" glyph badge), not an imported asset.
 */
export default function Logo({ className = "", tone = "dark" }: LogoProps) {
  const word = tone === "light" ? "text-white" : "text-brand-500";
  const tag = tone === "light" ? "text-white/60" : "text-slate-400";

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display text-2xl font-bold lowercase tracking-tight ${word}`}>
        accredian
      </span>
      <span className={`mt-0.5 text-[10px] font-medium tracking-wide ${tag}`}>
        credentials that matter
      </span>
    </span>
  );
}
