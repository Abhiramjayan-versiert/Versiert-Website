import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/about/approach", "Our Approach", blocks.approach.intro);
}

export default async function Approach() {
  const { blocks } = await getSite();
  const a = blocks.approach;
  const svc = (slug: string) => blocks.services.find((s) => s.slug === slug)!;
  return (
    <>
      <PageHero path="/about/approach" eyebrow="Our approach" heading={["Branding + Marketing", "+ Automations", "+ Custom AI."]} intro={a.intro} />
      <section className="section">
        <div className="container-x">
          <ol className="relative">
            {a.pillars.map((p, i) => (
              <li key={p.slug} className="grid gap-6 border-t border-white/12 py-12 md:grid-cols-12">
                <Reveal className="md:col-span-1">
                  <span className="font-mono text-sm text-white/45">0{i + 1}</span>
                </Reveal>
                <Reveal delay={0.05} className="md:col-span-5">
                  <p className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.045em]">{svc(p.slug)?.title}</p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-white/55">{p.role}</p>
                </Reveal>
                <Reveal delay={0.1} className="md:col-span-4">
                  <p className="text-lg text-white/70">{p.text}</p>
                </Reveal>
                <Reveal delay={0.15} className="md:col-span-2 md:text-right">
                  <Link href={`/services/${p.slug}`} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
                    Explore <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section light" aria-labelledby="process">
        <div className="container-x">
          <h2 id="process" className="heading text-[clamp(2.25rem,5vw,4.5rem)]">
            The process
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-black/10 md:grid-cols-4">
            {a.steps.map((s) => (
              <li key={s.no} className="bg-bone p-8">
                <span className="font-mono text-sm text-black/45">{s.no}</span>
                <p className="mt-14 text-2xl font-medium tracking-[-0.03em]">{s.title}</p>
                <p className="mt-3 text-black/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand heading={["Bring the pieces", "together."]} href="/contact?type=project" label="Start a project" secondary={{ href: "/pricing", label: "See engagement models" }} />
    </>
  );
}
