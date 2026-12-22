/** The site map. Header, mobile menu, footer, breadcrumbs and search all read from here. */
export type NavLink = { href: string; label: string; text?: string };
export type NavGroup = { href: string; label: string; children?: NavLink[] };

export const MAIN_NAV: NavGroup[] = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about/story", label: "Our Story", text: "Who we are and why we exist" },
      { href: "/about/mission-vision", label: "Mission & Vision", text: "What we believe and where we're going" },
      { href: "/about/approach", label: "Our Approach", text: "Four services, one system" },
      { href: "/about/culture", label: "Our Culture", text: "The place we're building" },
    ],
  },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services/branding", label: "Branding", text: "Strategy, identity and guidelines" },
      { href: "/services/marketing", label: "Marketing", text: "Content, campaigns and video" },
      { href: "/services/automations", label: "Automations", text: "Workflows, CRM and WhatsApp" },
      { href: "/services/custom-ai", label: "Custom AI Services", text: "Assistants, agents and AI apps" },
      { href: "/pricing", label: "Pricing & Engagement", text: "How we price and how to start" },
    ],
  },
  {
    href: "/work",
    label: "Work",
    children: [
      { href: "/work", label: "Portfolio", text: "Selected work, real execution" },
      { href: "/work/projects", label: "Projects", text: "Every published project" },
      { href: "/work/case-studies", label: "Case Studies", text: "The full story behind the work" },
      { href: "/work/industries", label: "Industries", text: "Sectors we're equipped to serve" },
      { href: "/clients", label: "Clients", text: "Built on collaboration" },
    ],
  },
  {
    href: "/people",
    label: "People",
    children: [
      { href: "/people", label: "Our Team", text: "The people behind VERSIERT" },
      { href: "/people/directory", label: "Employee Directory", text: "Find someone by name or department" },
      { href: "/people/join", label: "Join Our Network", text: "Freelancers and collaborators" },
    ],
  },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/about/mission-vision", label: "Mission & Vision" },
      { href: "/people", label: "People" },
      { href: "/careers", label: "Careers" },
      { href: "/insights", label: "News & Insights" },
    ],
  },
  {
    title: "What we do",
    links: [
      { href: "/services", label: "Services" },
      { href: "/work", label: "Work" },
      { href: "/clients", label: "Clients" },
      { href: "/partners", label: "Partners" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/contact?type=project", label: "Start a project" },
      { href: "/pricing#sales", label: "Talk to sales" },
      { href: "/people/join", label: "Join our network" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/legal", label: "Legal Information" },
      { href: "/sitemap.xml", label: "Sitemap" },
    ],
  },
];

/** Readable names for breadcrumb segments. */
export const CRUMB_LABELS: Record<string, string> = {
  about: "About",
  story: "Our Story",
  "mission-vision": "Mission & Vision",
  approach: "Our Approach",
  culture: "Our Culture",
  services: "Services",
  work: "Work",
  projects: "Projects",
  "case-studies": "Case Studies",
  industries: "Industries",
  people: "People",
  directory: "Employee Directory",
  join: "Join Our Network",
  careers: "Careers",
  apply: "Apply",
  clients: "Clients",
  partners: "Partners",
  insights: "News & Insights",
  pricing: "Pricing",
  contact: "Contact",
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
  legal: "Legal Information",
  search: "Search",
};
