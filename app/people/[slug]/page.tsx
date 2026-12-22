import { offsite } from "@/lib/img";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { getPerson, getSite } from "@/lib/cms";
import { abs, pageMeta } from "@/lib/seo";
import { Breadcrumbs, JsonLd, Paras } from "@/components/site/ui";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPerson((await params).slug);
  if (!p) return { title: "Profile not found", robots: { index: false } };
  return pageMeta(`/people/${p.slug}`, `${p.name}${p.designation ? `, ${p.designation}` : ""}`, p.intro || `${p.name} at VERSIERT.`, { image: p.photo_url });
}

export default async function PersonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, { blocks }] = await Promise.all([getPerson(slug), getSite()]);
  if (!p) notFound();
  const dept = blocks.people.departments.find((d) => d.id === p.department)?.label;
  return (
    <>
      <section className="pb-20 pt-32 md:pt-44">
        <div className="container-x">
          <Breadcrumbs path={`/people/${p.slug}`} last={p.name} />
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="relative aspect-[4/5] overflow-hidden bg-fg/[0.05] lg:col-span-5">
              {p.photo_url ? (
                <Image src={p.photo_url} unoptimized={offsite(p.photo_url)} alt={p.name} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-8xl font-medium text-fg/15" aria-hidden>
                  {p.name
                    .split(/\s+/)
                    .map((x) => x[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              )}
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow">{dept}</p>
              <h1 className="heading mt-4 text-[clamp(2.75rem,6vw,5.5rem)]">{p.name}</h1>
              {p.designation && <p className="mt-3 text-xl text-fg/70">{p.designation}</p>}
              {p.intro && <p className="mt-8 text-xl leading-relaxed text-fg/85">{p.intro}</p>}
              {p.bio && <Paras text={p.bio} className="mt-6 text-lg leading-relaxed text-fg/65" />}
              {p.skills.length > 0 && (
                <div className="mt-10">
                  <p className="eyebrow">Skills & expertise</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.skills.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-10 flex flex-wrap gap-3">
                {p.linkedin && (
                  <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                    LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                )}
                {p.website && (
                  <a href={p.website} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                    Portfolio <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                )}
                {p.email && (
                  <a href={`mailto:${p.email}`} className="btn btn-ghost btn-sm">
                    <Mail className="h-4 w-4" aria-hidden /> Email
                  </a>
                )}
              </div>
              <Link href="/people" className="mt-12 inline-block text-sm text-fg/60 underline underline-offset-4 hover:text-fg">
                Back to the team
              </Link>
            </div>
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: p.name,
          jobTitle: p.designation ?? undefined,
          image: p.photo_url ?? undefined,
          worksFor: { "@type": "Organization", name: blocks.settings.brand, url: abs("/") },
          sameAs: [p.linkedin, p.website].filter(Boolean),
          url: abs(`/people/${p.slug}`),
        }}
      />
    </>
  );
}
