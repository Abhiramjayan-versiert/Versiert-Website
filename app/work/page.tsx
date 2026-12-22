import Link from "next/link";
import { getProjects, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, EmptyState, PageHero } from "@/components/site/ui";
import { PortfolioGrid } from "@/components/site/Grids";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/work", "Work & Portfolio", blocks.work.intro);
}

export default async function Work({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [{ blocks }, projects, { category }] = await Promise.all([getSite(), getProjects(), searchParams]);
  const cats = blocks.work.categories;
  return (
    <>
      <PageHero path="/work" eyebrow="Portfolio" heading={blocks.work.heading} intro={blocks.work.intro} size="xl">
        <nav aria-label="Work" className="mt-10 flex flex-wrap gap-2">
          <Link href="/work/projects" className="chip">
            Project index
          </Link>
          <Link href="/work/case-studies" className="chip">
            Case studies
          </Link>
          <Link href="/work/industries" className="chip">
            Industries
          </Link>
          <Link href="/clients" className="chip">
            Clients
          </Link>
        </nav>
      </PageHero>
      <section className="section-tight">
        <div className="container-x">
          {projects.length ? (
            <PortfolioGrid projects={projects} categories={cats} initial={cats.some((c) => c.id === category) ? category : "all"} />
          ) : (
            <EmptyState
              title="Our portfolio is being curated."
              text="Projects are published here as they're approved by our clients. In the meantime, we're happy to walk you through relevant work on a call."
              action={
                <Link href="/contact?type=project" className="btn btn-light">
                  Ask about our work
                </Link>
              }
            />
          )}
        </div>
      </section>
      <CtaBand heading={["Your project", "could be next."]} href="/contact?type=project" label="Start a project" />
    </>
  );
}
