import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { EMPLOYMENT_TYPES, getJobs, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, SectionHead } from "@/components/site/ui";
import { Faq } from "@/components/site/Faq";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/careers", "Careers", blocks.careers.supporting);
}

export default async function Careers() {
  const [{ blocks }, jobs] = await Promise.all([getSite(), getJobs()]);
  const c = blocks.careers;
  return (
    <>
      <PageHero path="/careers" eyebrow="Careers" heading={c.heading} intro={c.supporting} size="xl">
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#openings" className="btn btn-light">
            {jobs.length ? `See ${jobs.length} open ${jobs.length === 1 ? "role" : "roles"}` : "Current openings"}
          </a>
          <Link href="/careers/apply" className="btn btn-ghost">
            General application
          </Link>
        </div>
      </PageHero>

      {/* 1. Why work with us */}
      <section className="section dark-band" aria-labelledby="why">
        <div className="container-x">
          <SectionHead light id="why" eyebrow="Why work with us?" heading={["Do the best work", "of your career."]} />
          <ul className="mt-14 grid gap-px overflow-hidden bg-fg/10 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.map((w, i) => (
              <li key={w.title} className="bg-bg p-8">
                <Reveal delay={i * 0.05}>
                  <span className="font-mono text-xs text-fg/45">0{i + 1}</span>
                  <p className="mt-12 text-2xl font-semibold tracking-[-0.03em] font-display">{w.title}</p>
                  <p className="mt-3 text-fg/65">{w.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2-4. Life, culture, values */}
      <section className="section" aria-labelledby="life">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="relative aspect-[4/5] overflow-hidden bg-fg/[0.05] lg:col-span-5">
            <Image src="/images/about/about-2.webp" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">Life at VERSIERT</p>
            <h2 id="life" className="heading mt-5 text-[clamp(2rem,4vw,3.5rem)]">
              {c.life}
            </h2>
            <p className="eyebrow mt-14">Our culture & what we value</p>
            <ul className="mt-6 divide-y divide-fg/12 border-y border-fg/12">
              {blocks.mission.values.map((v) => (
                <li key={v.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                  <span className="w-48 shrink-0 font-medium">{v.title}</span>
                  <span className="text-fg/60">{v.text}</span>
                </li>
              ))}
            </ul>
            <Link href="/about/culture" className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-4">
              More about our culture <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Teams */}
      <section className="section-tight border-y border-fg/10" aria-labelledby="teams">
        <div className="container-x">
          <h2 id="teams" className="eyebrow">
            Teams & departments we hire for
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {c.departments.map((d) => (
              <li key={d} className="chip">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Current openings */}
      <section id="openings" className="section scroll-mt-24" aria-labelledby="open">
        <div className="container-x">
          <SectionHead id="open" eyebrow="Current openings" heading={jobs.length ? ["Open", "positions."] : ["No open roles", "right now."]} />
          {jobs.length ? (
            <ul className="mt-14 border-t border-fg/12">
              {jobs.map((j) => (
                <li key={j.id} className="border-b border-fg/12">
                  <Link href={`/careers/${j.id}`} className="group grid gap-3 py-8 md:grid-cols-12 md:items-center">
                    <span className="font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-semibold tracking-[-0.03em] font-display md:col-span-6">{j.title}</span>
                    <span className="text-fg/60 md:col-span-2">{j.department}</span>
                    <span className="text-fg/60 md:col-span-2">{[EMPLOYMENT_TYPES[j.employment_type] ?? j.employment_type, j.work_arrangement || j.location].filter(Boolean).join(" · ")}</span>
                    <span className="flex items-center gap-2 md:col-span-2 md:justify-end">
                      View role <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 max-w-xl text-lg text-fg/65">We don&apos;t have an open position at the moment, but we&apos;re always happy to meet good people. Send a general application and we&apos;ll keep you in mind.</p>
          )}
        </div>
      </section>

      {/* 7-9. Internships, freelance, general */}
      <section className="section dark-band" aria-label="Other ways to join">
        <div className="container-x grid gap-px overflow-hidden bg-fg/10 md:grid-cols-3">
          {[
            { t: "Internships", d: c.internships, href: "/careers/apply?type=internship", l: "Apply for an internship" },
            { t: "Freelance opportunities", d: c.freelance, href: "/people/join", l: "Join our network" },
            { t: "General applications", d: c.general, href: "/careers/apply", l: "Send a general application" },
          ].map((x) => (
            <div key={x.t} className="flex flex-col bg-bg p-8 md:p-10">
              <h2 className="text-2xl font-semibold tracking-[-0.03em] font-display">{x.t}</h2>
              <p className="mt-3 flex-1 text-fg/65">{x.d}</p>
              <Link href={x.href} className="btn btn-dark mt-8 self-start">
                {x.l} <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section" aria-labelledby="faq">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 id="faq" className="heading text-[clamp(2rem,4vw,3.5rem)] lg:col-span-4">
            Questions, answered.
          </h2>
          <div className="lg:col-span-8">
            <Faq items={c.faq} />
          </div>
        </div>
      </section>
      <CtaBand heading={["Your next chapter", "starts here."]} href={jobs.length ? "#openings" : "/careers/apply"} label={jobs.length ? "See open roles" : "Apply now"} />
    </>
  );
}
