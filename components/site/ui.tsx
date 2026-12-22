import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
      <nav aria-label="Breadcrumb" className="meta">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((it, i) => (
            <li key={it.href} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden className="opacity-50">/</span>}
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-fg">
                  {it.label}
                </span>
              ) : (
                <Link href={it.href} className="hover:text-fg">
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

/** Standard inner-page opening: corner metadata, a large Outfit heading and an intro line. */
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
    <section className="relative border-b border-fg/12 pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="container-x">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <Breadcrumbs path={path} last={last} />
          <p className="eyebrow flex items-center gap-2">
            <span className="perf" aria-hidden />
            {eyebrow}
          </p>
        </div>
        <h1 className={`${size === "xl" ? "display text-[clamp(3rem,9vw,8.5rem)]" : "display text-[clamp(2.75rem,7vw,6.5rem)]"} mt-14 max-w-[16ch] md:mt-20`}>
          <MaskLines lines={heading} animateOnMount />
        </h1>
        {intro && (
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg/65 md:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, heading, intro, id }: { eyebrow: string; heading: string[]; intro?: string; light?: boolean; id?: string }) {
  return (
    <div className="grid gap-8 border-t border-fg/12 pt-6 md:grid-cols-12">
      <Reveal className="md:col-span-3">
        <p className="eyebrow flex items-center gap-2">
          <span className="perf" aria-hidden />
          {eyebrow}
        </p>
      </Reveal>
      <div className="md:col-span-9">
        <h2 id={id} className="display text-[clamp(2.25rem,5vw,4.5rem)]">
          <MaskLines lines={heading} />
        </h2>
        {intro && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-fg/65">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

/** What an empty list shows. Never fake content: say plainly what will appear here. */
export function EmptyState({ title, text, action }: { title: string; text: string; action?: React.ReactNode; light?: boolean }) {
  return (
    <div className="border border-dashed border-fg/25 px-6 py-16 text-center">
      <p className="heading text-xl">{title}</p>
      <p className="mx-auto mt-3 max-w-md text-fg/60">{text}</p>
      {action && <div className="mt-8 flex justify-center">{action}</div>}
    </div>
  );
}

export function CtaBand({ heading, text, href, label, secondary }: { heading: string[]; text?: string; href: string; label: string; secondary?: { href: string; label: string } }) {
  return (
    <section className="dark-band section">
      <div className="container-x">
        <p className="eyebrow flex items-center gap-2">
          <span className="perf perf-red" aria-hidden />
          Next step
        </p>
        <h2 className="display mt-10 max-w-[14ch] text-[clamp(2.75rem,8vw,7.5rem)]">
          <MaskLines lines={heading} />
        </h2>
        <div className="mt-12 flex flex-col gap-8 border-t border-fg/12 pt-8 md:flex-row md:items-center md:justify-between">
          {text && <p className="max-w-xl text-lg text-fg/65">{text}</p>}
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
