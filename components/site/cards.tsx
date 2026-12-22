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
      <div className={`relative w-full overflow-hidden bg-char ${tall ? "aspect-[4/5]" : "aspect-[16/11]"}`}>
        <Image
          src={p.cover_url || artFor(p.slug)}
          alt={p.cover_alt || p.title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-black/10 transition-colors duration-700 group-hover:bg-black/35" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {p.is_case_study && <span className="bg-black/60 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white backdrop-blur">Case study</span>}
        </div>
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-20 w-20 scale-75 items-center justify-center rounded-full bg-white text-sm font-medium text-black opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
            View
          </span>
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">{p.title}</h3>
          <p className="mt-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/50">
            {[p.client_name, p.categories.map((c) => labels[c] ?? c).join(" · "), year(p.completed_on)].filter(Boolean).join(" — ")}
          </p>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-white/50 transition-transform duration-500 group-hover:rotate-45 group-hover:text-white" aria-hidden />
      </div>
    </Link>
  );
}

export function PersonCard({ p, dept }: { p: Person; dept: string }) {
  return (
    <Link href={`/people/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-char">
        {p.photo_url ? (
          <Image src={p.photo_url} alt={p.name} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 33vw, 50vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-6xl font-medium tracking-[-0.05em] text-white/15">
            {p.name
              .split(/\s+/)
              .map((x) => x[0])
              .slice(0, 2)
              .join("")}
          </span>
        )}
      </div>
      <p className="mt-4 text-lg font-medium tracking-[-0.02em]">{p.name}</p>
      <p className="text-sm text-white/55">{p.designation}</p>
      <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/40">{dept}</p>
    </Link>
  );
}

export function ArticleCard({ a, label, light = false }: { a: Article; label: string; light?: boolean }) {
  const date = a.published_at ? new Date(a.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  return (
    <Link href={`/insights/${a.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden bg-char">
        <Image src={a.cover_url || artFor(a.slug)} alt={a.cover_alt || ""} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
      </div>
      <p className={`mt-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] ${light ? "text-black/50" : "text-white/50"}`}>
        {label} · <time dateTime={a.published_at ?? undefined}>{date}</time>
      </p>
      <h3 className="mt-2 text-xl font-medium leading-snug tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">{a.title}</h3>
      {a.excerpt && <p className={`mt-2 line-clamp-2 ${light ? "text-black/60" : "text-white/60"}`}>{a.excerpt}</p>}
    </Link>
  );
}
