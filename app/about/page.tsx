import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";
import { MAIN_NAV } from "@/lib/nav";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/about", "About", `About ${blocks.settings.brand}: ${blocks.story.intro}`);
}

export default async function About() {
  const { blocks } = await getSite();
  const pages = MAIN_NAV.find((g) => g.href === "/about")!.children!;
  return (
    <>
      <PageHero path="/about" eyebrow="About" heading={["More than", "an agency."]} intro={blocks.story.intro} />
      <section className="section light">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.03em]">{blocks.mission.mission}</p>
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-black/70">
              {blocks.story.body.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-black lg:col-span-4 lg:col-start-9">
            <Image src="/images/about/about-1.webp" alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2">
            {pages.map((p, i) => (
              <li key={p.href} className="bg-black">
                <Link href={p.href} className="group flex h-full flex-col justify-between gap-16 p-8 transition-colors hover:bg-white/[0.04] md:p-12">
                  <span className="font-mono text-xs tracking-[0.2em] text-white/45">0{i + 1}</span>
                  <span>
                    <span className="flex items-center justify-between text-3xl font-medium tracking-[-0.035em] md:text-4xl">
                      {p.label}
                      <ArrowUpRight className="h-6 w-6 text-white/50 transition-transform duration-500 group-hover:rotate-45 group-hover:text-white" aria-hidden />
                    </span>
                    <span className="mt-2 block text-white/60">{p.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand heading={["Let's build", "something lasting."]} href="/contact" label="Talk to us" secondary={{ href: "/people", label: "Meet the team" }} />
    </>
  );
}
