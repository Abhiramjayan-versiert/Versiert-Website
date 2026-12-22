import { offsite } from "@/lib/img";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article, Person, Project } from "@/lib/cms";

const year = (d: string | null) => (d ? new Date(d).getFullYear() : null);

/** Abstract placeholder art (no stock photos) for items without a cover yet. */
const FALLBACK_ART = ["/images/work/sample-01.webp", "/images/work/sample-03.webp", "/images/work/sample-05.webp", "/images/work/sample-06.webp", "/images/work/sample-08.webp"];
export const artFor = (key: string) => FALLBACK_ART[[...key].reduce((a, c) => a + c.charCodeAt(0), 0) % FALLBACK_ART.length]!;

export function ProjectCard({ p, labels, tall = false, priority = false }: { p: Project; labels: Record<string, string>; tall?: boolean; priority?: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} className="group block">
      <div className={`relative w-full overflow-hidden bg-fg/[0.05] ${tall ? "aspect-[4/5]" : "aspect-[16/11]"}`}>
        <Image
          src={p.cover_url || artFor(p.slug)}
          unoptimized={offsite(p.cover_url || artFor(p.slug))}
          alt={p.cover_alt || p.title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.03]"
        />
        {p.is_case_study && <span className="absolute left-3 top-3 bg-paper px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-film">Case study</span>}
      </div>
      <div className="mt-4 flex items-start justify-between gap-6 border-t border-fg/12 pt-4">
        <div className="min-w-0">
          <h3 className="heading text-xl md:text-2xl">{p.title}</h3>
          <p className="meta mt-2">
            {[p.client_name, p.categories.map((c) => labels[c] ?? c).join(" · "), year(p.completed_on)].filter(Boolean).join(" — ")}
          </p>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-fg/40 transition-colors group-hover:text-fg" aria-hidden />
      </div>
    </Link>
  );
}

export function PersonCard({ p, dept }: { p: Person; dept: string }) {
  return (
    <Link href={`/people/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-fg/[0.05]">
        {p.photo_url ? (
          <Image src={p.photo_url} unoptimized={offsite(p.photo_url)} alt={p.name} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 33vw, 50vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
        ) : (
          <span className="font-display absolute inset-0 flex items-center justify-center text-6xl font-semibold tracking-[-0.05em] text-fg/15">
            {p.name
              .split(/\s+/)
              .map((x) => x[0])
              .slice(0, 2)
              .join("")}
          </span>
        )}
      </div>
      <p className="heading mt-4 text-lg">{p.name}</p>
      <p className="text-sm text-fg/55">{p.designation}</p>
      <p className="meta mt-1">{dept}</p>
    </Link>
  );
}

export function ArticleCard({ a, label, light = false }: { a: Article; label: string; light?: boolean }) {
  const date = a.published_at ? new Date(a.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  return (
    <Link href={`/insights/${a.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden bg-fg/[0.05]">
        <Image src={a.cover_url || artFor(a.slug)} unoptimized={offsite(a.cover_url || artFor(a.slug))} alt={a.cover_alt || ""} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
      </div>
      <p className={`mt-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] ${light ? "text-fg/50" : "text-fg/50"}`}>
        {label} · <time dateTime={a.published_at ?? undefined}>{date}</time>
      </p>
      <h3 className="heading mt-2 text-xl leading-snug group-hover:underline group-hover:underline-offset-4">{a.title}</h3>
      {a.excerpt && <p className={`mt-2 line-clamp-2 ${light ? "text-fg/60" : "text-fg/60"}`}>{a.excerpt}</p>}
    </Link>
  );
}
