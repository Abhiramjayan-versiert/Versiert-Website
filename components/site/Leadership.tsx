import { offsite } from "@/lib/img";
import Image from "next/image";
import Link from "next/link";
import type { Blocks, Person } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";
import { JsonLd, SectionHead } from "./ui";

type Leader = Blocks["people"]["leadership"][number];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((x) => x.length > 1)
    .map((x) => x[0])
    .slice(0, 2)
    .join("");

/** The company's directors, from the People page settings. Links to a full profile when one is published. */
export function Leadership({ leaders, heading, people = [], legalName }: { leaders: Leader[]; heading: string[]; people?: Person[]; legalName: string }) {
  const list = leaders.filter((l) => l.name.trim());
  if (!list.length) return null;
  return (
    <section className="section-tight" aria-labelledby="leadership">
      <div className="container-x">
        <SectionHead eyebrow="Leadership" id="leadership" heading={heading} />
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
          {list.map((l) => {
            const profile = people.find((p) => p.name.trim().toLowerCase() === l.name.trim().toLowerCase());
            const photo = l.photo || profile?.photo_url || "";
            const body = (
              <>
                <div className="relative aspect-[4/5] overflow-hidden bg-fg/[0.05]">
                  {photo ? (
                    <Image src={photo} unoptimized={offsite(photo)} alt={l.name} fill sizes="(min-width: 768px) 23vw, 50vw" className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0" />
                  ) : (
                    <span className="font-display absolute inset-0 flex items-center justify-center text-6xl font-semibold tracking-[-0.05em] text-fg/15">{initials(l.name)}</span>
                  )}
                </div>
                <p className="heading mt-4 text-lg">{l.name}</p>
                <p className="text-sm text-fg/55">{l.title}</p>
                <p className="meta mt-1">Director</p>
              </>
            );
            return (
              <li key={l.name}>
                {profile ? (
                  <Link href={`/people/${profile.slug}`} className="group block">
                    {body}
                  </Link>
                ) : (
                  <div className="group">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <JsonLd
        data={list.map((l) => ({
          "@context": "https://schema.org",
          "@type": "Person",
          name: l.name,
          jobTitle: l.title,
          worksFor: { "@type": "Organization", name: legalName, url: SITE_URL },
        }))}
      />
    </section>
  );
}
