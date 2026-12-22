import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { CRUMB_LABELS } from "@/lib/nav";
import { abs } from "@/lib/seo";
import { MaskLines, Reveal } from "@/components/Reveal";

/** JSON-LD structured data. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Breadcrumb trail plus its BreadcrumbList structured data. `last` overrides the final label (e.g. a project title). */
export function Breadcrumbs({ path, last, light = false }: { path: string; last?: string; light?: boolean }) {
  const parts = path.split("/").filter(Boolean);
  const items = [{ href: "/", label: "Home" }, ...parts.map((p, i) => ({ href: `/${parts.slice(0, i + 1).join("/")}`, label: i === parts.length - 1 && last ? last : (CRUMB_LABELS[p] ?? decodeURIComponent(p)) }))];
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-[0.8rem] ${light ? "text-black/55" : "text-white/55"}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((it, i) => (
            <li key={it.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden />}
              {i === items.length - 1 ? (
                <span aria-current="page" className={light ? "text-black" : "text-white"}>
                  {it.label}
                </span>
              ) : (
                <Link href={it.href} className={light ? "hover:text-black" : "hover:text-white"}>
                  {it.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, item: abs(it.href) })),
        }}
      />
    </>
  );
}

/** Standard inner-page opening: breadcrumbs, eyebrow, large masked heading and an intro line. */
export function PageHero({
  path,
  eyebrow,
  heading,
  intro,
  last,
  children,
  size = "lg",
}: {
  path: string;
  eyebrow: string;
  heading: string[];
  intro?: string;
  last?: string;
  children?: React.ReactNode;
  size?: "lg" | "xl";
}) {
  return (
    <section className="relative border-b border-white/10 pb-16 pt-32 md:pb-24 md:pt-44">
      <div className="container-x">
        <Breadcrumbs path={path} last={last} />
        <p className="eyebrow mt-10">{eyebrow}</p>
        <h1 className={`${size === "xl" ? "display text-[clamp(3rem,10vw,9.5rem)]" : "heading text-[clamp(2.75rem,7.5vw,7rem)]"} mt-5`}>
          <MaskLines lines={heading} animateOnMount />
        </h1>
        {intro && (
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, heading, intro, light = false, id }: { eyebrow: string; heading: string[]; intro?: string; light?: boolean; id?: string }) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className={`h-px w-8 ${light ? "bg-black/30" : "bg-white/30"}`} aria-hidden />
            {eyebrow}
          </p>
        </Reveal>
        <h2 id={id} className="heading mt-6 text-[clamp(2.25rem,5.5vw,5rem)]">
          <MaskLines lines={heading} />
        </h2>
      </div>
      {intro && (
        <Reveal delay={0.15} className="md:col-span-4 md:pb-2">
          <p className={light ? "text-black/65" : "text-white/60"}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

/** What an empty list shows. Never fake content: say plainly what will appear here. */
export function EmptyState({ title, text, action, light = false }: { title: string; text: string; action?: React.ReactNode; light?: boolean }) {
  return (
    <div className={`rounded-2xl border border-dashed px-6 py-16 text-center ${light ? "border-black/20" : "border-white/20"}`}>
      <p className="text-xl font-medium tracking-[-0.02em]">{title}</p>
      <p className={`mx-auto mt-3 max-w-md ${light ? "text-black/60" : "text-white/55"}`}>{text}</p>
      {action && <div className="mt-8 flex justify-center">{action}</div>}
    </div>
  );
}

export function CtaBand({ heading, text, href, label, secondary }: { heading: string[]; text?: string; href: string; label: string; secondary?: { href: string; label: string } }) {
  return (
    <section className="section border-t border-white/10">
      <div className="container-x">
        <h2 className="display text-[clamp(2.75rem,9vw,8.5rem)]">
          <MaskLines lines={heading} />
        </h2>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {text && <p className="max-w-xl text-lg text-white/70">{text}</p>}
          <div className="flex flex-wrap gap-3">
            <Link href={href} className="btn btn-light">
              {label} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn btn-ghost">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export const PlaceholderNote = ({ children }: { children: React.ReactNode }) => <p className="placeholder-note">{children}</p>;

/** Turns a plain-text paragraph block (blank-line separated) into paragraphs. */
export function Paras({ text, className = "" }: { text: string | null | undefined; className?: string }) {
  if (!text) return null;
  return (
    <div className={`space-y-4 ${className}`}>
      {text.split(/\n{2,}/).map((p, i) => (
        <p key={i} className="whitespace-pre-line">
          {p}
        </p>
      ))}
    </div>
  );
}
