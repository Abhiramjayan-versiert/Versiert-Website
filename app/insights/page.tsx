import { offsite } from "@/lib/img";
import Image from "next/image";
import Link from "next/link";
import { getArticles, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { artFor } from "@/components/site/cards";
import { EmptyState, PageHero } from "@/components/site/ui";
import { InsightsList } from "@/components/site/InsightsList";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/insights", "News & Insights", blocks.insights.intro);
}

export default async function Insights() {
  const [{ blocks }, articles] = await Promise.all([getSite(), getArticles()]);
  const cats = blocks.insights.categories;
  const lead = articles.find((a) => a.featured);
  return (
    <>
      <PageHero path="/insights" eyebrow="News & insights" heading={blocks.insights.heading} intro={blocks.insights.intro} />
      {lead && (
        <section className="section-tight border-b border-fg/10" aria-label="Featured article">
          <div className="container-x">
            <Link href={`/insights/${lead.slug}`} className="group grid gap-8 md:grid-cols-12 md:items-center">
              <div className="relative aspect-[16/10] overflow-hidden bg-fg/[0.05] md:col-span-7">
                <Image src={lead.cover_url || artFor(lead.slug)} unoptimized={offsite(lead.cover_url || artFor(lead.slug))} alt={lead.cover_alt || ""} fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <p className="eyebrow">Featured · {cats.find((c) => c.id === lead.category)?.label}</p>
                <p className="font-display mt-4 text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-tight tracking-[-0.035em] group-hover:underline group-hover:underline-offset-4">{lead.title}</p>
                {lead.excerpt && <p className="mt-4 text-fg/65">{lead.excerpt}</p>}
              </div>
            </Link>
          </div>
        </section>
      )}
      <section className="section-tight">
        <div className="container-x">
          {articles.length ? (
            <InsightsList articles={articles} categories={cats} />
          ) : (
            <EmptyState title="Our first articles are being written." text="Company updates and perspectives on branding, marketing, automation and AI will be published here." />
          )}
        </div>
      </section>
    </>
  );
}
