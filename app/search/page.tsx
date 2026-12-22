import Link from "next/link";
import { ArrowUpRight, Search as SearchIcon } from "lucide-react";
import { getArticles, getJobs, getPeople, getProjects, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { MAIN_NAV, FOOTER_NAV } from "@/lib/nav";
import { PageHero } from "@/components/site/ui";

export async function generateMetadata() {
  return pageMeta("/search", "Search", "Search the VERSIERT website: services, work, people, careers and articles.", { noindex: true });
}

type Hit = { href: string; title: string; kind: string; text?: string };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim().slice(0, 100);
  let hits: Hit[] = [];
  if (q.length >= 2) {
    const [{ blocks }, projects, people, articles, jobs] = await Promise.all([getSite(), getProjects(), getPeople(), getArticles(), getJobs()]);
    const pages: Hit[] = [
      ...MAIN_NAV.flatMap((g) => [{ href: g.href, title: g.label, kind: "Page" }, ...(g.children ?? []).map((c) => ({ href: c.href, title: c.label, kind: "Page", text: c.text }))]),
      ...FOOTER_NAV.flatMap((c) => c.links.map((l) => ({ href: l.href, title: l.label, kind: "Page" }))),
    ];
    const all: Hit[] = [
      ...blocks.services.map((s) => ({ href: `/services/${s.slug}`, title: s.title, kind: "Service", text: `${s.tagline} ${s.description} ${s.offerings.join(" ")}` })),
      ...projects.map((p) => ({ href: `/work/${p.slug}`, title: p.title, kind: "Work", text: [p.summary, p.client_name, p.industry, ...p.services].filter(Boolean).join(" ") })),
      ...people.map((p) => ({ href: `/people/${p.slug}`, title: p.name, kind: "Person", text: [p.designation, ...p.skills].filter(Boolean).join(" ") })),
      ...articles.map((a) => ({ href: `/insights/${a.slug}`, title: a.title, kind: "Article", text: [a.excerpt, ...a.tags].filter(Boolean).join(" ") })),
      ...jobs.map((j) => ({ href: `/careers/${j.id}`, title: j.title, kind: "Job", text: [j.department, j.about].filter(Boolean).join(" ") })),
      ...blocks.mission.values.map((v) => ({ href: "/about/mission-vision", title: `Value: ${v.title}`, kind: "About", text: v.text })),
      ...blocks.industries.items.map((i) => ({ href: "/work/industries", title: i.name, kind: "Industry", text: i.text })),
      ...pages,
    ];
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const seen = new Set<string>();
    hits = all
      .map((h) => {
        const t = h.title.toLowerCase();
        const body = (h.text ?? "").toLowerCase();
        const score = words.reduce((s, w) => s + (t.includes(w) ? 3 : 0) + (body.includes(w) ? 1 : 0), 0);
        return { h, score };
      })
      .filter((x) => x.score > 0 && words.every((w) => `${x.h.title} ${x.h.text ?? ""}`.toLowerCase().includes(w)))
      .sort((a, b) => b.score - a.score)
      .map((x) => x.h)
      .filter((h) => (seen.has(h.href + h.title) ? false : (seen.add(h.href + h.title), true)))
      .slice(0, 40);
  }
  return (
    <>
      <PageHero path="/search" eyebrow="Search" heading={["Search."]}>
        <form action="/search" role="search" className="mt-10 flex max-w-2xl items-center gap-3 border-b border-white/30 pb-3">
          <SearchIcon className="h-5 w-5 text-white/50" aria-hidden />
          <label htmlFor="q" className="sr-only">
            Search the site
          </label>
          <input id="q" name="q" defaultValue={q} autoFocus placeholder="Services, work, people, roles…" className="w-full bg-transparent text-2xl outline-none placeholder:text-white/30" />
          <button className="btn btn-light btn-sm">Search</button>
        </form>
      </PageHero>
      <section className="section-tight">
        <div className="container-x max-w-4xl">
          {q.length >= 2 && (
            <p className="eyebrow" aria-live="polite">
              {hits.length} {hits.length === 1 ? "result" : "results"} for “{q}”
            </p>
          )}
          <ul className="mt-6 divide-y divide-white/12 border-y border-white/12">
            {hits.map((h) => (
              <li key={h.href + h.title}>
                <Link href={h.href} className="group flex items-start justify-between gap-6 py-5">
                  <span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/45">{h.kind}</span>
                    <span className="mt-1 block text-xl font-medium tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">{h.title}</span>
                    {h.text && <span className="mt-1 line-clamp-1 block text-sm text-white/55">{h.text}</span>}
                  </span>
                  <ArrowUpRight className="mt-6 h-4 w-4 shrink-0 text-white/40" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          {q.length >= 2 && hits.length === 0 && <p className="mt-8 text-white/60">Nothing found. Try another word, or <Link href="/contact" className="underline underline-offset-4">ask us directly</Link>.</p>}
        </div>
      </section>
    </>
  );
}
