import { offsite } from "@/lib/img";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, getSite } from "@/lib/cms";
import { abs, pageMeta } from "@/lib/seo";
import { parseVideoUrl } from "@/lib/video";
import { artFor, ProjectCard } from "@/components/site/cards";
import { Breadcrumbs, CtaBand, JsonLd, Paras } from "@/components/site/ui";
import { ShareLinks } from "@/components/site/ClientBits";
import { MaskLines, Reveal } from "@/components/Reveal";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProject((await params).slug);
  if (!p) return { title: "Project not found", robots: { index: false } };
  return pageMeta(`/work/${p.slug}`, p.seo_title || p.title, p.seo_description || p.summary || `${p.title}, a project by VERSIERT.`, { image: p.cover_url, type: "article" });
}

function Video({ url, title }: { url: string; title: string }) {
  const v = parseVideoUrl(url);
  if (!v) return null;
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-fg/[0.05]">
      {v.kind === "file" ? (
        <video src={v.src} controls playsInline preload="metadata" className="absolute inset-0 h-full w-full bg-bg" />
      ) : (
        <iframe src={v.embed.replace("autoplay=1", "autoplay=0")} title={title} loading="lazy" className="absolute inset-0 h-full w-full" allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
      )}
    </div>
  );
}

const Block = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
  <div className="grid gap-6 border-t border-fg/12 py-14 md:grid-cols-12">
    <div className="md:col-span-4">
      <p className="font-mono text-xs tracking-[0.2em] text-fg/45">{n}</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] font-display md:text-3xl">{title}</h2>
    </div>
    <div className="text-lg leading-relaxed text-fg/75 md:col-span-7 md:col-start-6">{children}</div>
  </div>
);

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, { blocks }] = await Promise.all([getProject(slug), getSite()]);
  if (!p) notFound();
  const labels = Object.fromEntries(blocks.work.categories.map((c) => [c.id, c.label]));
  let n = 0;
  const num = () => String(++n).padStart(2, "0");
  const facts = [
    p.client_name && ["Client", p.client_name],
    p.industry && ["Industry", p.industry],
    p.categories.length && ["Category", p.categories.map((c) => labels[c] ?? c).join(", ")],
    p.completed_on && ["Completed", new Date(p.completed_on).toLocaleDateString("en-IN", { month: "long", year: "numeric" })],
  ].filter(Boolean) as [string, string][];
  return (
    <>
      <section className="pt-32 md:pt-44">
        <div className="container-x">
          <Breadcrumbs path={`/work/${p.slug}`} last={p.title} />
          <p className="eyebrow mt-10">{p.is_case_study ? "Case study" : "Project"}</p>
          <h1 className="heading mt-5 text-[clamp(2.75rem,8vw,7.5rem)]">
            <MaskLines lines={[p.title]} animateOnMount />
          </h1>
          {p.summary && <p className="mt-8 max-w-2xl text-xl leading-relaxed text-fg/70">{p.summary}</p>}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-fg/12 pt-6 md:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div className="container-x mt-14">
        {p.video_url ? (
          <Video url={p.video_url} title={p.title} />
        ) : (
          <div className="relative aspect-[16/9] overflow-hidden bg-fg/[0.05]">
            <Image src={p.cover_url || artFor(p.slug)} unoptimized={offsite(p.cover_url || artFor(p.slug))} alt={p.cover_alt || p.title} fill priority sizes="100vw" className="object-cover" />
          </div>
        )}
      </div>
      <section className="section-tight">
        <div className="container-x">
          {p.background && (
            <Block n={num()} title="Client background">
              <Paras text={p.background} />
            </Block>
          )}
          {p.challenge && (
            <Block n={num()} title="The challenge">
              <Paras text={p.challenge} />
            </Block>
          )}
          {p.objectives && (
            <Block n={num()} title="Objectives">
              <Paras text={p.objectives} />
            </Block>
          )}
          {p.strategy && (
            <Block n={num()} title="Our strategy">
              <Paras text={p.strategy} />
            </Block>
          )}
          {p.execution && (
            <Block n={num()} title="Creative execution">
              <Paras text={p.execution} />
            </Block>
          )}
          {(p.deliverables.length > 0 || p.services.length > 0) && (
            <Block n={num()} title="Deliverables">
              <div className="grid gap-8 sm:grid-cols-2">
                {p.deliverables.length > 0 && (
                  <ul className="space-y-2">
                    {p.deliverables.map((d) => (
                      <li key={d}>— {d}</li>
                    ))}
                  </ul>
                )}
                {p.services.length > 0 && (
                  <div>
                    <p className="eyebrow">Services delivered</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {p.services.map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Block>
          )}
          {p.results && (
            <Block n={num()} title="Final results">
              <Paras text={p.results} className="text-fg" />
            </Block>
          )}
          {p.external_url && (
            <div className="border-t border-fg/12 py-10">
              <a href={p.external_url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                View the live project <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          )}
        </div>
      </section>
      {p.gallery.length > 0 && (
        <section className="section-tight" aria-label="Gallery">
          <div className="container-x grid gap-6 md:grid-cols-2">
            {p.gallery.map((g, i) =>
              g.kind === "video" ? (
                <div key={i} className="md:col-span-2">
                  <Video url={g.url} title={g.caption || p.title} />
                </div>
              ) : (
                <figure key={i} className={i % 3 === 0 ? "md:col-span-2" : ""}>
                  <Reveal>
                    <div className={`relative overflow-hidden bg-fg/[0.05] ${i % 3 === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                      <Image src={g.url} unoptimized={offsite(g.url)} alt={g.alt || `${p.title}, image ${i + 1}`} fill sizes={i % 3 === 0 ? "100vw" : "50vw"} className="object-cover" />
                    </div>
                  </Reveal>
                  {g.caption && <figcaption className="mt-3 text-sm text-fg/55">{g.caption}</figcaption>}
                </figure>
              )
            )}
          </div>
        </section>
      )}
      <div className="container-x py-10">
        <ShareLinks title={p.title} url={abs(`/work/${p.slug}`)} />
      </div>
      {p.related.length > 0 && (
        <section className="section border-t border-fg/10" aria-labelledby="related">
          <div className="container-x">
            <h2 id="related" className="heading text-[clamp(2rem,4vw,3.5rem)]">
              Related projects
            </h2>
            <div className="mt-12 grid gap-12 md:grid-cols-3">
              {p.related.map((r) => (
                <ProjectCard key={r.slug} p={r} labels={labels} />
              ))}
            </div>
            <Link href="/work" className="btn btn-ghost mt-12">
              All work
            </Link>
          </div>
        </section>
      )}
      <CtaBand heading={["Want results", "like these?"]} href="/contact?type=project" label="Start a project" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary ?? undefined,
          image: p.cover_url ?? undefined,
          dateCreated: p.completed_on ?? undefined,
          creator: { "@type": "Organization", name: blocks.settings.brand, url: abs("/") },
          url: abs(`/work/${p.slug}`),
        }}
      />
    </>
  );
}
