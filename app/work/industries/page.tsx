import Link from "next/link";
import { getProjects, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/work/industries", "Industries We Serve", blocks.industries.intro);
}

export default async function Industries() {
  const [{ blocks }, projects] = await Promise.all([getSite(), getProjects()]);
  const ind = blocks.industries;
  // Count only real, published projects tagged with a matching industry.
  const workIn = (name: string) => projects.filter((p) => p.industry && name.toLowerCase().includes(p.industry.toLowerCase().split(/[ &,]/)[0]!)).length;
  return (
    <>
      <PageHero path="/work/industries" eyebrow="Industries" heading={["Industries", "we serve."]} intro={ind.intro} />
      <section className="section">
        <div className="container-x">
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {ind.items.map((it, i) => {
              const n = workIn(it.name);
              return (
                <li key={it.name} className="flex flex-col bg-black p-8">
                  <Reveal delay={(i % 4) * 0.05}>
                    <span className="font-mono text-xs tracking-[0.2em] text-white/45">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-12 text-2xl font-medium tracking-[-0.03em]">{it.name}</p>
                    <p className="mt-3 text-white/60">{it.text}</p>
                    {n > 0 && (
                      <Link href="/work/projects" className="mt-5 inline-block text-sm underline underline-offset-4">
                        {n} published {n === 1 ? "project" : "projects"}
                      </Link>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand heading={["Your industry,", "our thinking."]} href="/contact?type=project" label="Talk about your sector" />
    </>
  );
}
