import type { MetadataRoute } from "next";
import { getSitemap } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";
import { MAIN_NAV, FOOTER_NAV } from "@/lib/nav";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getSitemap();
  const now = new Date();
  const statics = [
    ...new Set([
      ...MAIN_NAV.flatMap((g) => [g.href, ...(g.children ?? []).map((c) => c.href)]),
      ...FOOTER_NAV.flatMap((c) => c.links.map((l) => l.href)),
      "/services/branding",
      "/services/marketing",
      "/services/automations",
      "/services/custom-ai",
      "/careers/apply",
    ]),
  ].filter((h) => !h.includes("?") && !h.includes("#") && !h.endsWith(".xml"));
  return [
    ...statics.map((h) => ({ url: `${SITE_URL}${h === "/" ? "" : h}`, lastModified: now, changeFrequency: "monthly" as const, priority: h === "/" ? 1 : 0.7 })),
    ...data.projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, lastModified: new Date(p.updated_at), priority: 0.8 })),
    ...data.people.map((p) => ({ url: `${SITE_URL}/people/${p.slug}`, lastModified: new Date(p.updated_at), priority: 0.5 })),
    ...data.articles.map((a) => ({ url: `${SITE_URL}/insights/${a.slug}`, lastModified: new Date(a.updated_at), priority: 0.6 })),
    ...data.jobs.map((j) => ({ url: `${SITE_URL}/careers/${j.id}`, lastModified: new Date(j.updated_at), priority: 0.7 })),
  ];
}
