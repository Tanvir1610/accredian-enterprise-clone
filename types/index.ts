// Shared type definitions for props and API payloads.

// The API-driven section: Accredian's "Domain Expertise / Specialized Programs".
export interface Domain {
  id: string;
  title: string;
  description: string;
  icon: DomainIcon;
}

export type DomainIcon =
  | "bulb"
  | "brain"
  | "leaders"
  | "chart"
  | "gears"
  | "globe"
  | "wallet";

export interface DomainsResponse {
  domains: Domain[];
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface EdgeAspect {
  id: string;
  title: string;
  description: string;
  icon: EdgeIcon;
}

export type EdgeIcon =
  | "target"
  | "mentor"
  | "framework"
  | "tech"
  | "layers"
  | "trophy"
  | "delivery";

export interface CourseSegment {
  id: string;
  title: string;
  items: string;
  gradient: string; // tailwind gradient classes for the placeholder header
}

export interface CatStage {
  id: string;
  letter: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: "gap" | "plan" | "deliver";
}

export interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  company: string;
  person: string;
  role: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
}

export interface Lead {
  name: string;
  email: string;
  company: string;
  message: string;
}

export interface LeadResponse {
  ok: boolean;
  message: string;
  errors?: Partial<Record<keyof Lead, string>>;
}

export type NavLink = {
  label: string;
  href: string;
  sectionId: string;
};
