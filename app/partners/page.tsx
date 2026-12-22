import Link from "next/link";
import { getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { EmptyState, PageHero } from "@/components/site/ui";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/partners", "Partners", blocks.partners.intro);
}

type Partner = { name?: string; text?: string; url?: string };

export default async function Partners() {
  const { blocks } = await getSite();
  const items = (blocks.partners.items as unknown as Partner[]).filter((p) => p?.name);
  return (
    <>
      <PageHero path="/partners" eyebrow="Partners" heading={["Partners."]} intro={blocks.partners.intro} />
      <section className="section-tight">
        <div className="container-x">
          {items.length ? (
            <ul className="grid gap-6 md:grid-cols-3">
              {items.map((p) => (
                <li key={p.name} className="rounded-2xl border border-white/12 p-8">
                  <p className="text-2xl font-medium tracking-[-0.03em]">{p.name}</p>
                  {p.text && <p className="mt-3 text-white/65">{p.text}</p>}
                  {p.url && /^https?:\/\//.test(p.url) && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm underline underline-offset-4">
                      Visit website
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="Partner announcements coming soon."
              text="Interested in partnering with VERSIERT? We'd like to hear from you."
              action={
                <Link href="/contact?type=partnership" className="btn btn-light">
                  Propose a partnership
                </Link>
              }
            />
          )}
        </div>
      </section>
    </>
  );
}
