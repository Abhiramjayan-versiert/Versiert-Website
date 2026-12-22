import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPeople, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, EmptyState, PageHero } from "@/components/site/ui";
import { TeamGrid } from "@/components/site/Grids";
import { PersonCard } from "@/components/site/cards";
import { Leadership } from "@/components/site/Leadership";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/people", "Our Team", `The people behind ${blocks.settings.brand}. ${blocks.people.intro}`);
}

export default async function People() {
  const [{ blocks }, people] = await Promise.all([getSite(), getPeople()]);
  const depts = blocks.people.departments;
  const featured = people.filter((p) => p.featured).slice(0, 3);
  return (
    <>
      <PageHero path="/people" eyebrow="People" heading={blocks.people.heading} intro={blocks.people.intro} size="xl">
        <nav aria-label="People" className="mt-10 flex flex-wrap gap-2">
          <Link href="/people/directory" className="chip">
            Employee directory
          </Link>
          <Link href="/people/join" className="chip">
            Join our network
          </Link>
          <Link href="/careers" className="chip">
            Careers
          </Link>
        </nav>
      </PageHero>
      <Leadership leaders={blocks.people.leadership} heading={blocks.people.leadershipHeading} people={people} legalName={blocks.settings.legalName} />
      {featured.length > 0 && (
        <section className="section-tight border-b border-fg/10" aria-label="Featured">
          <div className="container-x grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3">
            {featured.map((p) => (
              <PersonCard key={p.slug} p={p} dept={depts.find((d) => d.id === p.department)?.label ?? ""} />
            ))}
          </div>
        </section>
      )}
      <section className="section-tight">
        <div className="container-x">
          {people.length ? (
            <TeamGrid people={people} departments={depts} />
          ) : (
            <EmptyState
              title="Team profiles are on their way."
              text="We're photographing the team and writing their profiles. They'll appear here soon."
              action={
                <Link href="/careers" className="btn btn-light">
                  Join the team <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              }
            />
          )}
        </div>
      </section>
      <section className="section dark-band" aria-labelledby="depts">
        <div className="container-x">
          <h2 id="depts" className="eyebrow">
            How we're organised
          </h2>
          <ul className="mt-10 grid gap-px overflow-hidden bg-fg/10 sm:grid-cols-2 lg:grid-cols-3">
            {depts.map((d, i) => (
              <li key={d.id} className="bg-bg p-8">
                <span className="font-mono text-xs text-fg/45">0{i + 1}</span>
                <p className="mt-10 text-2xl font-semibold tracking-[-0.03em] font-display">{d.label}</p>
                <p className="mt-2 text-sm text-fg/55">
                  {people.filter((p) => p.department === d.id).length ? `${people.filter((p) => p.department === d.id).length} on the team page` : "Growing"}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand heading={["Want to work", "with us?"]} href="/careers" label="See careers" secondary={{ href: "/people/join", label: "Join our network" }} />
    </>
  );
}
