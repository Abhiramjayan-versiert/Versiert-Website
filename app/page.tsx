import { offsite } from "@/lib/img";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getArticles, getClients, getProjects, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { HomeHero } from "@/components/site/HomeHero";
import { ArticleCard, ProjectCard } from "@/components/site/cards";
import { CtaBand, SectionHead } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/", `${blocks.settings.brand} | Branding, Marketing, Automations & Custom AI`, blocks.settings.description);
}

/** From the Versiert Solutions brand identity guidelines (01.1). */
const PRINCIPLES = [
  { label: "Premium", text: "Precision, not ornament." },
  { label: "Reliable", text: "One accountable team." },
  { label: "Innovative", text: "Technology applied with judgement." },
  { label: "Credible", text: "Corporate clarity in every document." },
];

export default async function Home() {
  const [{ blocks, counts }, projects, clients, articles] = await Promise.all([getSite(), getProjects(), getClients(), getArticles()]);
  const h = blocks.home;
  const s = blocks.settings;
  const labels = Object.fromEntries(blocks.work.categories.map((c) => [c.id, c.label]));
  const featured = (projects.filter((p) => p.featured).length ? projects.filter((p) => p.featured) : projects).slice(0, 4);
  const insightLabel = (id: string) => blocks.insights.categories.find((c) => c.id === id)?.label ?? id;
  let n = 0;
  const no = () => String(++n).padStart(2, "0");

  return (
    <>
      <HomeHero
        eyebrow={h.eyebrow}
        headline={h.headline}
        supporting={h.supporting}
        primary={h.primaryCta}
        secondary={h.secondaryCta}
        services={blocks.services}
        legalName={s.legalName}
        place={[s.city, "India"].filter(Boolean).join(", ")}
      />

      {/* Statement */}
      <section id="statement" className="section">
        <div className="container-x grid gap-10 border-t border-fg/12 pt-6 lg:grid-cols-12">
          <p className="eyebrow flex h-fit items-center gap-2 lg:col-span-3">
            <span className="perf" aria-hidden />
            {no()} — Who we are
          </p>
          <div className="lg:col-span-9">
            <Reveal>
              <p className="font-display text-[clamp(1.75rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.035em]">{h.statement}</p>
            </Reveal>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
              <Link href="/about" className="link-line">
                About {s.brand}
              </Link>
              <Link href="/about/mission-vision" className="link-line">
                Mission & vision
              </Link>
              <Link href="/about/approach" className="link-line">
                How we work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="pb-[clamp(5rem,11vw,10rem)]">
        <div className="container-x">
          <SectionHead eyebrow={`${no()} — What we do`} id="services-title" heading={["Four disciplines.", "One direction."]} intro={blocks.approach.intro} />
          <ul className="mt-16 border-t border-fg/12 md:ml-[25%]">
            {blocks.services.map((sv, i) => (
              <li key={sv.slug} className="border-b border-fg/12">
                <Link href={`/services/${sv.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10">
                  <span className="meta md:col-span-1">0{i + 1}</span>
                  <span className="display text-[clamp(2rem,4.2vw,3.75rem)] transition-colors group-hover:text-fg/60 md:col-span-6">{sv.title}</span>
                  <span className="text-fg/60 md:col-span-4">
                    <span className="block text-fg">{sv.tagline}</span>
                    <span className="mt-1 block text-sm">{sv.offerings.slice(0, 4).join(" · ")}</span>
                  </span>
                  <ArrowUpRight className="hidden h-5 w-5 justify-self-end text-fg/30 transition-colors group-hover:text-fg md:col-span-1 md:block" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principles, from the brand guidelines */}
      <section aria-labelledby="principles-title" className="dark-band section">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-2">
              <span className="perf" aria-hidden />
              {no()} — Our standard
            </p>
            <h2 id="principles-title" className="display mt-10 text-[clamp(2.5rem,5vw,4.75rem)]">
              One standard,
              <br />
              many disciplines.
            </h2>
            <p className="mt-8 max-w-md leading-relaxed text-fg/60">
              Versiert is German for versed, adept, accomplished. It is the identity shared by every company in the group, under one accountable organisation.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {PRINCIPLES.map((p) => (
              <li key={p.label} className="border-t border-fg/15 py-7 last:border-b">
                <p className="meta">{p.label}</p>
                <p className="heading mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)]">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured work */}
      {featured.length > 0 && (
        <section aria-labelledby="work-title" className="section">
          <div className="container-x">
            <SectionHead eyebrow={`${no()} — Selected work`} id="work-title" heading={blocks.work.heading} intro={blocks.work.intro} />
            <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
              {featured.map((p) => (
                <ProjectCard key={p.slug} p={p} labels={labels} />
              ))}
            </div>
            <Link href="/work" className="btn btn-ghost mt-16">
              All work ({counts.projects}) <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      )}

      {/* Approach */}
      <section aria-labelledby="approach-title" className={featured.length ? "pb-[clamp(5rem,11vw,10rem)]" : "section"}>
        <div className="container-x">
          <SectionHead eyebrow={`${no()} — Our approach`} id="approach-title" heading={["Brand. Story.", "Systems. Intelligence."]} />
          <ol className="mt-16 grid gap-px border border-fg/12 bg-fg/12 md:grid-cols-2 lg:grid-cols-4">
            {blocks.approach.pillars.map((p, i) => (
              <li key={p.slug} className="bg-bg p-7 md:p-8">
                <p className="meta">0{i + 1}</p>
                <p className="heading mt-14 text-2xl">{blocks.services.find((x) => x.slug === p.slug)?.title}</p>
                <p className="mt-1 text-sm text-fg/55">{p.role}</p>
                <p className="mt-6 text-sm leading-relaxed text-fg/70">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Clients (only those with permission to be shown) */}
      {clients.length > 0 && (
        <section aria-labelledby="clients-title" className="pb-[clamp(5rem,11vw,10rem)]">
          <div className="container-x">
            <p id="clients-title" className="eyebrow flex items-center gap-2 border-t border-fg/12 pt-6">
              <span className="perf" aria-hidden />
              {no()} — Trusted by
            </p>
            <ul className="mt-10 grid grid-cols-2 border-l border-t border-fg/12 sm:grid-cols-3 lg:grid-cols-6">
              {clients.slice(0, 12).map((c) => (
                <li key={c.slug} className="flex aspect-[3/2] items-center justify-center border-b border-r border-fg/12 p-6">
                  {c.logo_url ? (
                    <Image src={c.logo_url} unoptimized={offsite(c.logo_url)} alt={c.name} width={160} height={80} className="max-h-12 w-auto object-contain opacity-80 grayscale" />
                  ) : (
                    <span className="text-center text-sm text-fg/60">{c.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Insights */}
      {articles.length > 0 && (
        <section aria-labelledby="insights-title" className="pb-[clamp(5rem,11vw,10rem)]">
          <div className="container-x">
            <SectionHead eyebrow={`${no()} — News & insights`} id="insights-title" heading={["Latest thinking."]} />
            <div className="mt-14 grid gap-12 md:grid-cols-3">
              {articles.slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} a={a} label={insightLabel(a.category)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Careers */}
      <section aria-labelledby="careers-title" className="pb-[clamp(5rem,11vw,10rem)]">
        <div className="container-x">
          <Link href="/careers" className="group grid gap-6 border-y border-fg/12 py-10 md:grid-cols-12 md:items-center">
            <p className="eyebrow flex items-center gap-2 md:col-span-3">
              <span className="perf" aria-hidden />
              {no()} — Careers
            </p>
            <h2 id="careers-title" className="display text-[clamp(2rem,4vw,3.5rem)] md:col-span-6">
              Curious minds wanted.
            </h2>
            <span className="flex items-center gap-2 text-[0.9375rem] md:col-span-3 md:justify-end">
              {counts.jobs ? `${counts.jobs} open ${counts.jobs === 1 ? "role" : "roles"}` : "Careers at Versiert"}
              <ArrowUpRight className="h-4 w-4 text-fg/40 transition-colors group-hover:text-fg" aria-hidden />
            </span>
          </Link>
        </div>
      </section>

      <CtaBand heading={h.closingHeading} text={h.closingText} href="/contact?type=project" label="Start a project" secondary={{ href: "/pricing", label: "Pricing & engagement" }} />
    </>
  );
}
