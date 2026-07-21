import type { SVGProps } from "react";

export type IconName =
  // domain
  | "bulb" | "brain" | "leaders" | "chart" | "gears" | "globe" | "wallet"
  // edge
  | "target" | "mentor" | "framework" | "tech" | "layers" | "trophy" | "delivery"
  // process
  | "gap" | "plan" | "deliver"
  // ui
  | "arrow-right" | "check" | "x" | "chevron-down" | "menu" | "close" | "headset";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
}

const PATHS: Record<IconName, JSX.Element> = {
  bulb: (<><path d="M9 18h6" /><path d="M10 21h4" /><path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z" /></>),
  brain: (<><path d="M9 4a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 5 11a2.5 2.5 0 0 0 1.5 4.5A2.5 2.5 0 0 0 9 20a2 2 0 0 0 2-2V5a2 2 0 0 0-2-1z" /><path d="M15 4a2.5 2.5 0 0 1 2.5 2.5A2.5 2.5 0 0 1 19 11a2.5 2.5 0 0 1-1.5 4.5A2.5 2.5 0 0 1 15 20a2 2 0 0 1-2-2V5a2 2 0 0 1 2-1z" /></>),
  leaders: (<><circle cx="9" cy="8" r="3" /><path d="M4 20a5 5 0 0 1 10 0" /><path d="M16 6a3 3 0 0 1 0 6" /><path d="M18 20a5 5 0 0 0-3-4.6" /></>),
  chart: (<><path d="M4 20V4" /><path d="M4 20h16" /><path d="M8 20v-6" /><path d="M13 20V9" /><path d="M18 20v-9" /></>),
  gears: (<><circle cx="12" cy="12" r="3" /><path d="M12 5v-2M12 21v-2M5 12H3M21 12h-2M7 7 5.5 5.5M18.5 18.5 17 17M7 17l-1.5 1.5M18.5 5.5 17 7" /></>),
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z" /></>),
  wallet: (<><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><circle cx="16.5" cy="14" r="1" /></>),
  target: (<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></>),
  mentor: (<><circle cx="12" cy="7" r="3.5" /><path d="M5 21a7 7 0 0 1 14 0" /></>),
  framework: (<><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>),
  tech: (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>),
  layers: (<><path d="m12 3 8 4.5-8 4.5-8-4.5z" /><path d="m4 12 8 4.5 8-4.5" /><path d="m4 16.5 8 4.5 8-4.5" /></>),
  trophy: (<><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" /><path d="M10 15h4M9 20h6M12 15v5" /></>),
  delivery: (<><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5 12 12l8-4.5M12 12v9" /></>),
  gap: (<><path d="M4 19V5" /><path d="M4 19h16" /><path d="m7 15 3-3 3 2 5-6" /></>),
  plan: (<><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6M9 13h6M9 17h3" /></>),
  deliver: (<><path d="m5 12 4.5 4.5L19 7" /><circle cx="12" cy="12" r="9" opacity="0.35" /></>),
  "arrow-right": (<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>),
  check: <path d="m5 12 4.5 4.5L19 7" />,
  x: (<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>),
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  menu: (<><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>),
  close: (<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>),
  headset: (<><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /><path d="M20 19a4 4 0 0 1-4 3h-2" /></>),
};

export default function Icon({ name, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
