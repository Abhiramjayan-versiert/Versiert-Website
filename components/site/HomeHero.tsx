import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Svc = { slug: string; title: string; tagline: string };

/** Landing hero: corner metadata, a two-line Outfit headline and the four services as an index. */
export function HomeHero({
  headline,
  supporting,
  primary,
  secondary,
  services,
  legalName,
  place,
  eyebrow,
}: {
  headline: string[];
  supporting: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  services: Svc[];
  legalName: string;
  place: string;
  eyebrow: string;
}) {
  // The CMS stores the headline word by word; set it as two lines.
  const half = Math.ceil(headline.length / 2);
  const lines = headline.length > 2 ? [headline.slice(0, half).join(" "), headline.slice(half).join(" ")] : headline;
  return (
    <section aria-labelledby="hero-title" className="flex min-h-[100svh] flex-col pt-[4.5rem]">
      <div className="container-x flex flex-1 flex-col">
        <div className="hero-fade grid grid-cols-2 gap-4 border-b border-fg/12 py-5 md:grid-cols-3" style={{ "--d": "0.05s" } as React.CSSProperties}>
          <p className="meta hidden sm:block">{legalName}</p>
          <p className="meta hidden text-center md:block">{eyebrow}</p>
          <p className="meta col-span-2 flex items-center gap-2 sm:col-span-1 sm:justify-end sm:text-right">
            <span className="perf perf-red" aria-hidden />
            {place}
          </p>
        </div>

        <div className="flex flex-1 flex-col justify-center py-16 md:py-20">
          <h1 id="hero-title" className="display text-[clamp(3.25rem,10.5vw,10.5rem)]">
            {lines.map((l, i) => (
              <span key={i} className={`hero-fade block ${i === 1 ? "text-silver" : ""}`} style={{ "--d": `${0.12 + i * 0.1}s` } as React.CSSProperties}>
                {l}
              </span>
            ))}
          </h1>
          <div className="hero-fade mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end" style={{ "--d": "0.4s" } as React.CSSProperties}>
            <p className="max-w-md text-lg leading-relaxed text-fg/70 md:col-span-5">{supporting}</p>
            <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
              <Link href={primary.href} className="btn btn-light">
                {primary.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href={secondary.href} className="btn btn-ghost">
                {secondary.label}
              </Link>
            </div>
          </div>
        </div>

        <nav aria-label="Services" className="hero-fade" style={{ "--d": "0.55s" } as React.CSSProperties}>
          <ol className="grid border-t border-fg/12 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-fg/12 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-6">
                <Link href={`/services/${s.slug}`} className="group flex h-full items-start justify-between gap-4 py-5 pr-4">
                  <span>
                    <span className="meta">0{i + 1}</span>
                    <span className="heading mt-2 block text-lg">{s.title}</span>
                    <span className="mt-1 block text-sm text-fg/55">{s.tagline}</span>
                  </span>
                  <ArrowUpRight className="mt-6 h-4 w-4 shrink-0 text-fg/30 transition-colors group-hover:text-fg" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
