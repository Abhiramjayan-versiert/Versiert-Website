import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getArticles, getClients, getProjects, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { HomeHero } from "@/components/site/HomeHero";
import { ArticleCard, ProjectCard } from "@/components/site/cards";
import { CtaBand, SectionHead } from "@/components/site/ui";
import { MaskLines, Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/", `${blocks.settings.brand} | Branding, Marketing, Automations & Custom AI`, blocks.settings.description);
}

export default async function Home() {
  const [{ blocks, counts }, projects, clients, articles] = await Promise.all([getSite(), getProjects(), getClients(), getArticles()]);
  const h = blocks.home;
  const s = blocks.settings;
  const labels = Object.fromEntries(blocks.work.categories.map((c) => [c.id, c.label]));
  const featured = (projects.filter((p) => p.featured).length ? projects.filter((p) => p.featured) : projects).slice(0, 4);
  const insightLabel = (id: string) => blocks.insights.categories.find((c) => c.id === id)?.label ?? id;

  return (
    <>
      <HomeHero
        eyebrow={h.eyebrow}
        headline={h.headline}
        supporting={h.supporting}
        primary={h.primaryCta}
        secondary={h.secondaryCta}
        image={h.heroImage || "/images/hero/hero.webp"}
        video={h.heroVideo || undefined}
        location={`Based in ${s.city}, ${s.country}`}
      />

      {/* Statement */}
      <section id="statement" className="section light">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow">Who we are</p>
          </Reveal>
          <div className="lg:col-span-9">
            <p className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.03em]">
              <MaskLines lines={[h.statement]} />
            </p>
            <Reveal delay={0.2}>
              <div className="mt-12 flex flex-wrap gap-3">
                <Link href="/about" className="btn btn-dark">
                  About {s.brand} <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="/about/mission-vision" className="btn btn-outline-dark">
                  Mission & vision
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="section">
        <div className="container-x">
          <SectionHead eyebrow="What we do" id="services-title" heading={["Four disciplines.", "One direction."]} intro={blocks.approach.intro} />
          <ul className="mt-16 border-t border-white/12">
            {blocks.services.map((sv, i) => (
              <li key={sv.slug} className="border-b border-white/12">
                <Reveal y={20}>
                  <Link href={`/services/${sv.slug}`} className="group grid gap-4 py-10 md:grid-cols-12 md:items-baseline md:gap-6">
                    <span className="font-mono text-xs tracking-[0.2em] text-white/50 md:col-span-1">0{i + 1}</span>
                    <span className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.045em] transition-transform duration-700 ease-[var(--ease-cine)] md:col-span-6 md:group-hover:translate-x-3">
                      {sv.title}
                    </span>
                    <span className="text-white/60 md:col-span-4">
                      <span className="block text-white">{sv.tagline}</span>
                      <span className="mt-1 block">{sv.offerings.slice(0, 4).join(" · ")}</span>
                    </span>
                    <ArrowUpRight className="hidden h-6 w-6 justify-self-end text-white/50 transition-transform duration-500 group-hover:rotate-45 group-hover:text-white md:col-span-1 md:block" aria-hidden />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured work */}
      {featured.length > 0 && (
        <section aria-labelledby="work-title" className="section border-t border-white/10">
          <div className="container-x">
            <SectionHead eyebrow="Selected work" id="work-title" heading={blocks.work.heading} intro={blocks.work.intro} />
            <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-x-[clamp(1.5rem,4vw,5rem)]">
              {featured.map((p, i) => (
                <div key={p.slug} className={i % 2 === 1 ? "md:pt-24" : ""}>
                  <ProjectCard p={p} labels={labels} tall={i % 3 === 1} />
                </div>
              ))}
            </div>
            <div className="mt-16">
              <Link href="/work" className="btn btn-ghost">
                All work ({counts.projects}) <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* How it connects */}
      <section aria-labelledby="approach-title" className="section light">
        <div className="container-x">
          <SectionHead light eyebrow="Our approach" id="approach-title" heading={["Brand. Story.", "Systems. Intelligence."]} />
          <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-black/10 md:grid-cols-4">
            {blocks.approach.pillars.map((p, i) => (
              <li key={p.slug} className="bg-bone p-8">
                <Reveal delay={i * 0.06}>
                  <span className="font-mono text-xs tracking-[0.2em] text-black/45">0{i + 1}</span>
                  <p className="mt-10 text-2xl font-medium tracking-[-0.03em]">{blocks.services.find((s) => s.slug === p.slug)?.title}</p>
                  <p className="mt-1 text-black/55">{p.role}</p>
                  <p className="mt-6 text-sm leading-relaxed text-black/70">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal>
            <Link href="/about/approach" className="btn btn-outline-dark mt-12">
              How we work <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Clients */}
      {clients.length > 0 && (
        <section aria-labelledby="clients-title" className="section-tight border-b border-white/10">
          <div className="container-x">
            <p id="clients-title" className="eyebrow">
              Trusted by
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
              {clients.slice(0, 12).map((c) => (
                <li key={c.slug} className="flex aspect-[3/2] items-center justify-center bg-black p-6">
                  {c.logo_url ? (
                    <Image src={c.logo_url} alt={c.name} width={160} height={80} className="max-h-12 w-auto object-contain opacity-70 grayscale invert" />
                  ) : (
                    <span className="text-center text-sm text-white/60">{c.name}</span>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/clients" className="mt-8 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
              All clients <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      )}

      {/* Insights */}
      {articles.length > 0 && (
        <section aria-labelledby="insights-title" className="section">
          <div className="container-x">
            <SectionHead eyebrow="News & insights" id="insights-title" heading={["Latest", "thinking."]} />
            <div className="mt-14 grid gap-12 md:grid-cols-3">
              {articles.slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} a={a} label={insightLabel(a.category)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Careers teaser */}
      <section aria-labelledby="careers-title" className="section-tight border-t border-white/10">
        <div className="container-x grid items-center gap-10 md:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden bg-char md:col-span-5">
            <Image src="/images/about/about-1.webp" alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="eyebrow">Careers</p>
            <h2 id="careers-title" className="heading mt-5 text-[clamp(2rem,4vw,3.5rem)]">
              Curious minds wanted.
            </h2>
            <p className="mt-5 text-white/65">{blocks.careers.supporting}</p>
            <Link href="/careers" className="btn btn-light mt-8">
              {counts.jobs ? `See ${counts.jobs} open ${counts.jobs === 1 ? "role" : "roles"}` : "Careers at VERSIERT"} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand heading={h.closingHeading} text={h.closingText} href="/contact?type=project" label="Start a project" secondary={{ href: "/pricing", label: "Pricing & engagement" }} />
    </>
  );
}
