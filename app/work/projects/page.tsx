import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { EmptyState, PageHero } from "@/components/site/ui";

export async function generateMetadata() {
  return pageMeta("/work/projects", "Projects", "An index of every published VERSIERT project: client, category, services and year.");
}

export default async function Projects() {
  const [{ blocks }, projects] = await Promise.all([getSite(), getProjects()]);
  const label = (id: string) => blocks.work.categories.find((c) => c.id === id)?.label ?? id;
  return (
    <>
      <PageHero path="/work/projects" eyebrow="Work" heading={["Project", "index."]} intro="Every published project in one list." />
      <section className="section-tight">
        <div className="container-x">
          {projects.length === 0 ? (
            <EmptyState title="No published projects yet." text="Projects appear here as they're approved for publication." />
          ) : (
            <table className="w-full text-left">
              <caption className="sr-only">Published projects</caption>
              <thead className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/45">
                <tr className="border-b border-white/15">
                  <th scope="col" className="py-4 pr-4 font-normal">Project</th>
                  <th scope="col" className="hidden py-4 pr-4 font-normal md:table-cell">Client</th>
                  <th scope="col" className="hidden py-4 pr-4 font-normal lg:table-cell">Category</th>
                  <th scope="col" className="py-4 pr-4 text-right font-normal">Year</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.slug} className="group border-b border-white/10">
                    <td className="py-5 pr-4">
                      <Link href={`/work/${p.slug}`} className="flex items-center gap-2 text-lg font-medium tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">
                        {p.title} <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                      </Link>
                    </td>
                    <td className="hidden py-5 pr-4 text-white/60 md:table-cell">{p.client_name ?? "—"}</td>
                    <td className="hidden py-5 pr-4 text-white/60 lg:table-cell">{p.categories.map(label).join(", ")}</td>
                    <td className="py-5 text-right font-mono text-sm text-white/60">{p.completed_on ? new Date(p.completed_on).getFullYear() : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </>
  );
}
