import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/services", "Services: Branding, Marketing, Automations & Custom AI", blocks.approach.intro);
}

export default async function Services() {
  const { blocks } = await getSite();
  return (
    <>
      <PageHero path="/services" eyebrow="Services" heading={["Everything a brand", "needs to grow."]} intro={blocks.approach.intro} />
      {blocks.services.map((s, i) => (
        <section key={s.slug} className={`section ${i % 2 ? "light" : ""}`} aria-labelledby={`svc-${s.slug}`}>
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-sm opacity-50">0{i + 1}</p>
              <h2 id={`svc-${s.slug}`} className="heading mt-6 text-[clamp(2.75rem,6vw,5.5rem)]">
                {s.title}
              </h2>
              <p className="mt-4 text-xl opacity-80">{s.tagline}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="text-lg leading-relaxed opacity-75">{s.description}</p>
              </Reveal>
              <ul className={`mt-10 grid gap-px overflow-hidden rounded-xl sm:grid-cols-2 ${i % 2 ? "bg-black/10" : "bg-white/10"}`}>
                {s.offerings.map((o) => (
                  <li key={o} className={`px-5 py-4 ${i % 2 ? "bg-bone" : "bg-black"}`}>
                    {o}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href={`/services/${s.slug}`} className={i % 2 ? "btn btn-dark" : "btn btn-light"}>
                  Explore {s.title} <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href={`/pricing?service=${s.slug}#${s.slug}`} className={i % 2 ? "btn btn-outline-dark" : "btn btn-ghost"}>
                  Pricing
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
      <CtaBand heading={["Not sure where", "to start?"]} text="Tell us the goal. We'll recommend the right combination." href="/contact?type=project" label="Talk to us" />
    </>
  );
}
