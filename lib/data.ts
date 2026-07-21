import type {
  CatStage,
  CourseSegment,
  Domain,
  EdgeAspect,
  FaqCategory,
  NavLink,
  PartnerLogo,
  ProcessStep,
  Stat,
  Testimonial,
} from "@/types";

// Navigation mirrors the reference site's section flow.
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "Stats", href: "#stats", sectionId: "stats" },
  { label: "Clients", href: "#clients", sectionId: "clients" },
  { label: "Edge", href: "#edge", sectionId: "edge" },
  { label: "CAT", href: "#cat", sectionId: "cat" },
  { label: "How It Works", href: "#how", sectionId: "how" },
  { label: "FAQs", href: "#faqs", sectionId: "faqs" },
  { label: "Testimonials", href: "#testimonials", sectionId: "testimonials" },
];

export const HERO_HIGHLIGHTS = [
  "Tailored Solutions",
  "Industry Insights",
  "Expert Guidance",
];

// Stats — "Our Track Record".
export const STATS: Stat[] = [
  { id: "s1", value: 10000, suffix: "+", label: "Professionals trained for exceptional career outcomes" },
  { id: "s2", value: 200, suffix: "+", label: "Sessions delivered with consistent learning excellence" },
  { id: "s3", value: 5000, suffix: "+", label: "Active learners engaged across dynamic courses" },
];

// Placeholder partner names (not real brand marks) to avoid IP concerns.
export const PARTNER_LOGOS: PartnerLogo[] = [
  { id: "p1", name: "Northgate" },
  { id: "p2", name: "Vertex" },
  { id: "p3", name: "Lumina" },
  { id: "p4", name: "Corvus" },
  { id: "p5", name: "Meridian" },
  { id: "p6", name: "Halcyon" },
];

// "The Accredian Edge" — seven aspects of the strategic training model.
export const EDGE_ASPECTS: EdgeAspect[] = [
  { id: "e1", icon: "target", title: "Tailored Solutions", description: "Programs shaped around your organisation's goals and gaps." },
  { id: "e2", icon: "mentor", title: "Expert Guidance", description: "Learn from practitioners with real, in-field track records." },
  { id: "e3", icon: "framework", title: "Innovative Framework", description: "Methods built for applied, outcome-driven learning." },
  { id: "e4", icon: "tech", title: "Advanced Technology", description: "A modern learning platform for seamless delivery." },
  { id: "e5", icon: "layers", title: "Diverse Offerings", description: "Tracks across industries, levels, and emerging fields." },
  { id: "e6", icon: "trophy", title: "Proven Impact", description: "Trusted by leading teams for measurable return." },
  { id: "e7", icon: "delivery", title: "Flexible Delivery", description: "Online and in-person formats tailored to your teams." },
];

// Source of truth for /api/programs (Domain Expertise cards).
export const DOMAINS: Domain[] = [
  { id: "d1", icon: "bulb", title: "Product & Innovation Hub", description: "Discovery, roadmapping, and shipping products that matter." },
  { id: "d2", icon: "brain", title: "Gen-AI Mastery", description: "From prompting to production for real business problems." },
  { id: "d3", icon: "leaders", title: "Leadership Elevation", description: "Managing, coaching, and scaling high-performing teams." },
  { id: "d4", icon: "chart", title: "Tech & Data Insights", description: "Analytics and modelling that turn data into decisions." },
  { id: "d5", icon: "gears", title: "Operations Excellence", description: "Process, quality, and delivery at enterprise scale." },
  { id: "d6", icon: "globe", title: "Digital Enterprise", description: "Cloud, platforms, and modern engineering practice." },
  { id: "d7", icon: "wallet", title: "Fintech Innovation Lab", description: "Payments, risk, and financial products, hands-on." },
];

// "Tailored Course Segmentation" — four ways courses are organised.
export const COURSE_SEGMENTS: CourseSegment[] = [
  { id: "c1", title: "Program Specific", items: "Certificate, Executive, Post Graduate Certificate", gradient: "from-brand-500 to-brand-700" },
  { id: "c2", title: "Industry Specific", items: "IT, Healthcare, Retail, Finance, Education, Manufacturing", gradient: "from-indigo-500 to-brand-700" },
  { id: "c3", title: "Topic Specific", items: "Machine Learning, Design, Analytics, Cybersecurity, Cloud", gradient: "from-sky-500 to-brand-600" },
  { id: "c4", title: "Level Specific", items: "Senior Leadership, Mid-Career Professionals, Freshers", gradient: "from-cyan-500 to-brand-600" },
];

// "Who Should Join?" comparison.
export const WHO_SHOULD_JOIN = {
  fit: {
    title: "A strong fit if you're",
    points: [
      "A team investing in applied, role-specific skills",
      "An enterprise upskilling for a clear business goal",
      "Looking for measurable capability lift, not seat time",
      "Ready to learn through real, hands-on projects",
    ],
  },
  notFit: {
    title: "Probably not the right fit if you want",
    points: [
      "A generic, off-the-shelf video library",
      "Certificates with no applied assessment",
      "A one-off session with no follow-through",
      "Content that never adapts to your context",
    ],
  },
};

// "The CAT Framework" — Concept, Application, Tools.
export const CAT_STAGES: CatStage[] = [
  { id: "cat1", letter: "C", title: "Concept", description: "Foundational knowledge for deep subject understanding." },
  { id: "cat2", letter: "A", title: "Application", description: "Practical implementation through real-world scenarios." },
  { id: "cat3", letter: "T", title: "Tools", description: "Resources and techniques for effective skill mastery." },
];

// "How We Deliver Results" — three-step approach.
export const PROCESS_STEPS: ProcessStep[] = [
  { id: "h1", step: 1, icon: "gap", title: "Skill Gap Analysis", description: "Assess team skill gaps and developmental needs up front." },
  { id: "h2", step: 2, icon: "plan", title: "Customized Training Plan", description: "Build a tailored roadmap aligned to organisational goals." },
  { id: "h3", step: 3, icon: "deliver", title: "Flexible Program Delivery", description: "Deliver adaptable programs aligned to real-world needs." },
];

// FAQs — tabbed by category, matching the reference layout.
export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "course",
    label: "About the Course",
    items: [
      { id: "fc1", question: "What types of corporate training programs do you offer?", answer: "Programs span data and AI, product and leadership, cloud and engineering, and security. Each is adapted to your teams during onboarding rather than delivered off the shelf." },
      { id: "fc2", question: "What domain specialisations are available?", answer: "Seven domains, from a Product & Innovation Hub to a Fintech Innovation Lab, with tracks that can be combined to match a role or a whole function." },
      { id: "fc3", question: "Can a program be tailored to our organisation?", answer: "Yes. Every engagement begins with discovery, then curriculum and projects are built around your real workflows and goals." },
    ],
  },
  {
    id: "delivery",
    label: "About the Delivery",
    items: [
      { id: "fd1", question: "How are programs delivered?", answer: "In cohorts with live sessions and mentors, self-paced modules, or a blend. A dedicated success partner coordinates the rollout end to end." },
      { id: "fd2", question: "How quickly can we launch?", answer: "A first cohort can typically start within three to four weeks of kickoff, with discovery and design running in parallel." },
      { id: "fd3", question: "Do you integrate with our systems?", answer: "SSO, role-based access, and exports to common HRIS and LMS platforms are supported and scoped during onboarding." },
    ],
  },
  {
    id: "misc",
    label: "Miscellaneous",
    items: [
      { id: "fm1", question: "How do you measure impact?", answer: "Dashboards track completion, applied projects, and pre- and post-program capability assessments, reviewed with your team on a regular cadence." },
      { id: "fm2", question: "What team sizes do you support?", answer: "From around twenty learners to several thousand, with the same hands-on delivery model regardless of scale." },
    ],
  },
];

// Testimonials — original quotes attributed to placeholder companies.
export const TESTIMONIALS: Testimonial[] = [
  { id: "t1", company: "Northgate", person: "Priya Nair", role: "VP, Data & Insights", quote: "The team turned our roadmap into learning tracks our analysts actually use. Within a quarter we were shipping models we used to outsource." },
  { id: "t2", company: "Vertex", person: "Daniel Okoro", role: "Head of Learning", quote: "Rollout was effortless on our side. SSO worked on day one and the dashboards gave our L&D team real numbers to report on." },
  { id: "t3", company: "Lumina", person: "Sofia Marchetti", role: "Chief People Officer", quote: "What sold our leadership was measurement. We renewed for a second year because we could point to capability lift, not attendance." },
  { id: "t4", company: "Corvus", person: "Marcus Reid", role: "Director of Engineering", quote: "Practitioner-led and genuinely hands-on. Our engineers defended a production deployment by the end of the program." },
];
