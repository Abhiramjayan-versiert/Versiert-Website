import { offsite } from "@/lib/img";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getClients, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, EmptyState, PageHero } from "@/components/site/ui";
import { ClientFilter } from "@/components/site/ClientFilter";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/clients", "Clients", blocks.clients.intro);
}

export default async function Clients() {
  const [{ blocks }, clients] = await Promise.all([getSite(), getClients()]);
  const featured = clients.filter((c) => c.featured);
  const quotes = clients.filter((c) => c.testimonial_quote && c.testimonial_name);
  return (
    <>
      <PageHero path="/clients" eyebrow="Clients" heading={blocks.clients.heading} intro={blocks.clients.intro} size="xl" />
      {clients.length === 0 ? (
        <section className="section-tight">
          <div className="container-x">
            <EmptyState title="Client stories are being added." text="We only list clients who've agreed to be shown. Ask us about the work most relevant to you." action={<Link href="/contact" className="btn btn-light">Talk to us</Link>} />
          </div>
        </section>
      ) : (
        <>
          {featured.length > 0 && (
            <section className="section-tight border-b border-fg/10" aria-labelledby="featured">
              <div className="container-x">
                <h2 id="featured" className="eyebrow">
                  Featured clients
                </h2>
                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  {featured.map((c) => (
                    <article key={c.slug} className=" border border-fg/12 p-8">
                      <div className="flex h-16 items-center">
                        {c.logo_url ? <Image src={c.logo_url} unoptimized={offsite(c.logo_url)} alt={c.name} width={180} height={64} className="max-h-14 w-auto object-contain invert grayscale" /> : <p className="text-2xl font-medium">{c.name}</p>}
                      </div>
                      <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg/50">{[c.industry, blocks.clients.categories.find((x) => x.id === c.category)?.label].filter(Boolean).join(" · ")}</p>
                      {c.description && <p className="mt-4 text-fg/70">{c.description}</p>}
                      {c.projects.length > 0 && (
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {c.projects.map((p) => (
                            <li key={p.slug}>
                              <Link href={`/work/${p.slug}`} className="chip">
                                {p.title} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}
          <section className="section-tight">
            <div className="container-x">
              <ClientFilter clients={clients} categories={blocks.clients.categories} />
            </div>
          </section>
          {quotes.length > 0 && (
            <section className="section dark-band" aria-labelledby="words">
              <div className="container-x">
                <h2 id="words" className="eyebrow">
                  In their words
                </h2>
                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  {quotes.map((c) => (
                    <figure key={c.slug} className="border-t border-fg/15 pt-8">
                      <blockquote className="font-display text-[clamp(1.3rem,2.3vw,1.9rem)] font-medium leading-snug tracking-[-0.02em]">“{c.testimonial_quote}”</blockquote>
                      <figcaption className="mt-6 text-fg/60">
                        <span className="text-fg">{c.testimonial_name}</span>
                        {c.testimonial_role ? `, ${c.testimonial_role}` : ""}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
      <CtaBand heading={["Let's build", "together."]} href="/contact?type=project" label="Start a project" />
    </>
  );
}
