import Image from "next/image";
import { getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/about/culture", "Our Culture", blocks.culture.intro);
}

export default async function Culture() {
  const { blocks } = await getSite();
  const c = blocks.culture;
  return (
    <>
      <PageHero path="/about/culture" eyebrow="Our culture" heading={["How we", "work together."]} intro={c.intro} />
      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="relative hidden aspect-[3/4] overflow-hidden bg-fg/[0.05] lg:col-span-4 lg:block">
            <Image src="/images/about/about-2.webp" alt="" fill sizes="30vw" className="object-cover" />
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {c.principles.map((p, i) => (
              <li key={p.title} className="border-t border-fg/12 py-10 first:border-t-0 first:pt-0">
                <Reveal y={18}>
                  <span className="font-mono text-xs tracking-[0.2em] text-fg/45">0{i + 1}</span>
                  <p className="font-display mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold tracking-[-0.04em] font-display">{p.title}</p>
                  <p className="mt-3 max-w-xl text-lg text-fg/65">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container-x max-w-4xl">
          <p className="font-display text-[clamp(1.5rem,3vw,2.4rem)] font-medium leading-[1.25] tracking-[-0.03em]">{blocks.careers.life}</p>
        </div>
      </section>
      <CtaBand heading={["Sound like", "your kind of place?"]} href="/careers" label="See careers" secondary={{ href: "/people", label: "Meet the team" }} />
    </>
  );
}
