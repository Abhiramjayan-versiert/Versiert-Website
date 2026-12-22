import { offsite } from "@/lib/img";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { artFor } from "@/components/site/cards";
import { CtaBand, EmptyState, PageHero } from "@/components/site/ui";

export async function generateMetadata() {
  return pageMeta("/work/case-studies", "Case Studies", "In-depth case studies: the challenge, the strategy, the execution and the results.");
}

export default async function CaseStudies() {
  const list = (await getProjects()).filter((p) => p.is_case_study);
  return (
    <>
      <PageHero path="/work/case-studies" eyebrow="Work" heading={["Case", "studies."]} intro="The full story behind the work: the challenge, the thinking, the execution and what changed." />
      <section className="section-tight">
        <div className="container-x space-y-24">
          {list.length === 0 ? (
            <EmptyState title="Case studies are on their way." text="We publish full case studies once our clients approve them. Ask us for relevant examples." action={<Link href="/contact" className="btn btn-light">Ask us</Link>} />
          ) : (
            list.map((p, i) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="group grid gap-8 md:grid-cols-12 md:items-center">
                <div className={`relative aspect-[16/10] overflow-hidden bg-fg/[0.05] md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}>
                  <Image src={p.cover_url || artFor(p.slug)} unoptimized={offsite(p.cover_url || artFor(p.slug))} alt={p.cover_alt || p.title} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]" />
                </div>
                <div className={`md:col-span-4 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                  <p className="font-mono text-xs tracking-[0.2em] text-fg/45">Case study {String(i + 1).padStart(2, "0")}</p>
                  <p className="font-display mt-4 text-[clamp(1.8rem,3.2vw,2.8rem)] font-medium leading-tight tracking-[-0.035em]">{p.title}</p>
                  {p.client_name && <p className="mt-2 text-fg/60">{p.client_name}</p>}
                  {p.summary && <p className="mt-4 text-fg/70">{p.summary}</p>}
                  <span className="mt-6 inline-flex items-center gap-2 text-sm">
                    Read the case study <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
      <CtaBand heading={["Let's write", "the next one."]} href="/contact?type=project" label="Start a project" />
    </>
  );
}
