import { offsite } from "@/lib/img";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getArticle, getSite } from "@/lib/cms";
import { abs, pageMeta } from "@/lib/seo";
import { ArticleCard } from "@/components/site/cards";
import { Breadcrumbs, JsonLd } from "@/components/site/ui";
import { Markdown } from "@/components/site/Markdown";
import { ShareLinks } from "@/components/site/ClientBits";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArticle((await params).slug);
  if (!a) return { title: "Article not found", robots: { index: false } };
  return pageMeta(`/insights/${a.slug}`, a.seo_title || a.title, a.seo_description || a.excerpt || a.title, { image: a.cover_url, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [a, { blocks }] = await Promise.all([getArticle(slug), getSite()]);
  if (!a) notFound();
  const label = (id: string) => blocks.insights.categories.find((c) => c.id === id)?.label ?? id;
  const date = a.published_at ? new Date(a.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "";
  const words = (a.body ?? "").split(/\s+/).length;
  return (
    <article>
      <header className="pt-32 md:pt-44">
        <div className="container-x max-w-5xl">
          <Breadcrumbs path={`/insights/${a.slug}`} last={a.title} />
          <p className="eyebrow mt-10">
            {label(a.category)} · <time dateTime={a.published_at ?? undefined}>{date}</time> · {Math.max(1, Math.round(words / 220))} min read
          </p>
          <h1 className="heading mt-5 text-[clamp(2.5rem,6vw,5.5rem)]">{a.title}</h1>
          {a.excerpt && <p className="mt-6 text-xl leading-relaxed text-fg/70">{a.excerpt}</p>}
          {a.author_name && <p className="mt-6 text-fg/55">By {a.author_name}</p>}
        </div>
      </header>
      {a.cover_url && (
        <div className="container-x mt-12">
          <div className="relative aspect-[16/8] overflow-hidden bg-fg/[0.05]">
            <Image src={a.cover_url} unoptimized={offsite(a.cover_url)} alt={a.cover_alt || ""} fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      )}
      <div className="container-x max-w-5xl py-16">
        <Markdown text={a.body} />
        {a.tags.length > 0 && (
          <ul className="mt-12 flex flex-wrap gap-2" aria-label="Tags">
            {a.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-12 border-t border-fg/12 pt-8">
          <ShareLinks title={a.title} url={abs(`/insights/${a.slug}`)} />
        </div>
      </div>
      {a.related.length > 0 && (
        <section className="section border-t border-fg/10" aria-labelledby="related">
          <div className="container-x">
            <h2 id="related" className="heading text-[clamp(2rem,4vw,3.5rem)]">
              Keep reading
            </h2>
            <div className="mt-12 grid gap-12 md:grid-cols-3">
              {a.related.map((r) => (
                <ArticleCard key={r.slug} a={r} label={label(r.category)} />
              ))}
            </div>
          </div>
        </section>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.excerpt ?? undefined,
          image: a.cover_url ?? undefined,
          datePublished: a.published_at ?? undefined,
          dateModified: a.updated_at,
          author: a.author_name ? { "@type": "Person", name: a.author_name } : { "@type": "Organization", name: blocks.settings.brand },
          publisher: { "@type": "Organization", name: blocks.settings.brand, logo: { "@type": "ImageObject", url: abs("/icon.svg") } },
          mainEntityOfPage: abs(`/insights/${a.slug}`),
        }}
      />
    </article>
  );
}
