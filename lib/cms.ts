import "server-only";
import DEFAULTS from "@/content/defaults.json";

/**
 * Everything the website shows comes from Versiert Hub (app.versiert.in → Website).
 * Responses are cached and tagged; the Hub calls /api/revalidate when something is published, and pages also
 * refresh on their own every few minutes. If the Hub can't be reached, pages fall back to the built-in text
 * (content/defaults.json) and empty lists: nothing is ever invented.
 */
export const HUB_URL = (process.env.HUB_URL || "https://app.versiert.in").replace(/\/$/, "");
const REVALIDATE = 300;

export type Blocks = typeof DEFAULTS;
export type Settings = Blocks["settings"];
export type ServiceBlock = Blocks["services"][number];

export type Project = {
  slug: string;
  title: string;
  client_name: string | null;
  categories: string[];
  industry: string | null;
  cover_url: string | null;
  cover_alt: string | null;
  preview_video_url: string | null;
  video_url: string | null;
  summary: string | null;
  services: string[];
  completed_on: string | null;
  featured: boolean;
  external_url: string | null;
  is_case_study: boolean;
};
export type ProjectDetail = Project & {
  background: string | null;
  challenge: string | null;
  objectives: string | null;
  strategy: string | null;
  execution: string | null;
  deliverables: string[];
  results: string | null;
  seo_title: string | null;
  seo_description: string | null;
  updated_at: string;
  gallery: { url: string; kind: string; alt: string | null; caption: string | null }[];
  related: Project[];
};
export type Client = {
  slug: string;
  name: string;
  logo_url: string | null;
  website: string | null;
  category: string;
  industry: string | null;
  description: string | null;
  featured: boolean;
  testimonial_quote: string | null;
  testimonial_name: string | null;
  testimonial_role: string | null;
  projects: { slug: string; title: string }[];
};
export type Person = {
  slug: string;
  name: string;
  designation: string | null;
  department: string;
  intro: string | null;
  skills: string[];
  photo_url: string | null;
  linkedin: string | null;
  website: string | null;
  email: string | null;
  team_category: string;
  featured: boolean;
  in_directory: boolean;
};
export type PersonDetail = Person & { bio: string | null; updated_at: string };
export type Article = {
  slug: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  cover_alt: string | null;
  category: string;
  tags: string[];
  author_name: string | null;
  featured: boolean;
  published_at: string | null;
};
export type ArticleDetail = Article & { body: string | null; seo_title: string | null; seo_description: string | null; updated_at: string; related: Article[] };
export type PricingOffer = {
  service: string;
  title: string;
  description: string | null;
  mode: string;
  starting_price: number | null;
  billing_note: string | null;
  deliverables: string[];
  addons: string[];
  available: boolean;
  cta_label: string | null;
};
export type Job = {
  id: string;
  title: string;
  department: string | null;
  employment_type: string;
  location: string | null;
  seats: number;
  pay: string | null;
  about: string | null;
  needs: string | null;
  created_at: string;
  experience: string | null;
  work_arrangement: string | null;
  responsibilities: string[];
  skills: string[];
  preferred: string[];
  deadline: string | null;
};

async function hub<T>(path: string, tags: string[], fallback: T): Promise<T> {
  try {
    const res = await fetch(`${HUB_URL}/api/site/v1/${path}`, {
      next: { revalidate: REVALIDATE, tags: ["site", ...tags] },
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 404) return fallback;
    if (!res.ok) throw new Error(`${res.status}`);
    return (await res.json()) as T;
  } catch (e) {
    console.error(`cms ${path}:`, (e as Error).message);
    return fallback;
  }
}

/** Stored values over the built-in defaults, so a field the Hub doesn't know yet still renders. */
function merge<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base) || Array.isArray(over) || typeof base !== "object" || typeof over !== "object" || base === null) return over as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = merge(out[k], v);
  return out as T;
}

export type Counts = { projects: number; clients: number; people: number; articles: number; jobs: number };

export async function getSite(): Promise<{ blocks: Blocks; counts: Counts }> {
  const b = await hub<{ blocks?: unknown; counts?: Counts } | null>("bundle", ["site:blocks"], null);
  return {
    blocks: merge(DEFAULTS, b?.blocks) as Blocks,
    counts: b?.counts ?? { projects: 0, clients: 0, people: 0, articles: 0, jobs: 0 },
  };
}

export const getBlocks = async () => (await getSite()).blocks;

export const getProjects = () => hub<Project[]>("projects", ["site:projects"], []);
export const getProject = (slug: string) => hub<ProjectDetail | null>(`projects/${encodeURIComponent(slug)}`, ["site:projects", `site:project:${slug}`], null);
export const getClients = () => hub<Client[]>("clients", ["site:clients"], []);
export const getPeople = () => hub<Person[]>("people", ["site:people"], []);
export const getPerson = (slug: string) => hub<PersonDetail | null>(`people/${encodeURIComponent(slug)}`, ["site:people", `site:person:${slug}`], null);
export const getArticles = () => hub<Article[]>("articles", ["site:articles"], []);
export const getArticle = (slug: string) => hub<ArticleDetail | null>(`articles/${encodeURIComponent(slug)}`, ["site:articles", `site:article:${slug}`], null);
export const getPricing = () => hub<PricingOffer[]>("pricing", ["site:pricing"], []);
export const getJobs = () => hub<Job[]>("jobs", ["site:jobs"], []);
export const getJob = (id: string) =>
  /^[0-9a-f-]{36}$/i.test(id) ? hub<Job | null>(`jobs/${id}`, ["site:jobs"], null) : Promise.resolve(null);
export const getSitemap = () =>
  hub<{ projects: { slug: string; updated_at: string }[]; people: { slug: string; updated_at: string }[]; articles: { slug: string; updated_at: string }[]; jobs: { id: string; updated_at: string }[] }>(
    "sitemap",
    ["site:projects", "site:people", "site:articles", "site:jobs"],
    { projects: [], people: [], articles: [], jobs: [] }
  );

/** Public endpoints the visitor's browser posts forms to. */
export const ENQUIRY_ENDPOINT = `${HUB_URL}/api/leads/enquiry`;
export const APPLY_ENDPOINT = `${HUB_URL}/api/site/v1/apply`;

export const labelOf = (list: { id: string; label: string }[], id: string) => list.find((x) => x.id === id)?.label ?? id;
export const EMPLOYMENT_TYPES: Record<string, string> = {
  full_time: "Full-time",
  part_time: "Part-time",
  intern: "Internship",
  contract: "Contract / freelance",
};
