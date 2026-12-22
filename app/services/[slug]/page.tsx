import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProjects, getSite } from "@/lib/cms";
import { abs, pageMeta } from "@/lib/seo";
import { CtaBand, JsonLd, PageHero, SectionHead } from "@/components/site/ui";
import { ProjectCard } from "@/components/site/cards";
import { Reveal } from "@/components/Reveal";

/** Which portfolio categories belong to each service line. */
const WORK_FOR: Record<string, string[]> = {
  branding: ["branding", "creative-direction"],
  marketing: ["campaigns", "social", "video", "photography"],
  automations: ["automation", "web"],
  "custom-ai": ["ai"],
};

export async function generateStaticParams() {
  return [{ slug: "branding" }, { slug: "marketing" }, { slug: "automations" }, { slug: "custom-ai" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = (await getSite()).blocks.services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta(`/services/${slug}`, `${s.title} Services`, `${s.tagline} ${s.description}`.slice(0, 160));
}

export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [{ blocks }, projects] = await Promise.all([getSite(), getProjects()]);
  const s = blocks.services.find((x) => x.slug === slug);
  if (!s) notFound();
  const labels = Object.fromEntries(blocks.work.categories.map((c) => [c.id, c.label]));
  const related = projects.filter((p) => p.categories.some((c) => WORK_FOR[slug]?.includes(c))).slice(0, 4);
  const others = blocks.services.filter((x) => x.slug !== slug);
  return (
    <>
      <PageHero path={`/services/${slug}`} eyebrow="Services" heading={[s.title]} intro={s.tagline} size="xl" last={s.title}>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`/pricing?service=${slug}#sales`} className="btn btn-light">
            Connect with our sales team <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href={`/pricing#${slug}`} className="btn btn-ghost">
            Pricing
          </Link>
        </div>
      </PageHero>
      <section className="section light">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <p className="text-[clamp(1.5rem,2.8vw,2.3rem)] font-medium leading-[1.2] tracking-[-0.03em] lg:col-span-7">{s.description}</p>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">What you get</p>
            <ul className="mt-5 space-y-3">
              {s.outcomes.map((o) => (
                <li key={o} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="offer">
        <div className="container-x">
          <SectionHead id="offer" eyebrow="What we offer" heading={["Capabilities"]} />
          <ol className="mt-14 border-t border-white/12">
            {s.offerings.map((o, i) => (
              <li key={o} className="border-b border-white/12">
                <Reveal y={14}>
                  <div className="flex items-baseline gap-6 py-7">
                    <span className="w-10 font-mono text-xs text-white/45">0{i + 1}</span>
                    <span className="text-[clamp(1.5rem,3vw,2.4rem)] font-medium tracking-[-0.035em]">{o}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section border-t border-white/10" aria-labelledby="related">
          <div className="container-x">
            <SectionHead id="related" eyebrow="Related work" heading={[`${s.title} in practice`]} />
            <div className="mt-14 grid gap-14 md:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} p={p} labels={labels} />
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section-tight border-t border-white/10">
        <div className="container-x">
          <p className="eyebrow">Other services</p>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex items-center justify-between rounded-xl border border-white/12 p-6 hover:border-white/40">
                  <span className="text-xl font-medium tracking-[-0.02em]">{o.title}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand heading={["Let's talk", s.title.toLowerCase() + "."]} href={`/pricing?service=${slug}#sales`} label="Connect with our sales team" secondary={{ href: "/contact?type=project", label: "Start a project" }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.description,
          serviceType: s.offerings,
          provider: { "@type": "Organization", name: blocks.settings.brand, url: abs("/") },
          areaServed: "IN",
          url: abs(`/services/${slug}`),
        }}
      />
    </>
  );
}
