import Link from "next/link";
import { notFound } from "next/navigation";
import { APPLY_ENDPOINT, EMPLOYMENT_TYPES, getJob, getSite } from "@/lib/cms";
import { abs, pageMeta } from "@/lib/seo";
import { Breadcrumbs, JsonLd, Paras } from "@/components/site/ui";
import { ApplicationForm } from "@/components/site/ApplicationForm";
import { ShareLinks } from "@/components/site/ClientBits";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const j = await getJob((await params).id);
  if (!j) return { title: "Role not available", robots: { index: false } };
  return pageMeta(`/careers/${j.id}`, `${j.title}${j.department ? ` (${j.department})` : ""}`, (j.about || `Join VERSIERT as ${j.title}.`).slice(0, 160));
}

const List = ({ title, items }: { title: string; items: string[] }) =>
  items.length ? (
    <div className="border-t border-fg/12 py-10">
      <h2 className="text-2xl font-semibold tracking-[-0.03em] font-display">{title}</h2>
      <ul className="mt-5 space-y-3 text-fg/75">
        {items.map((x) => (
          <li key={x} className="flex gap-3">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-fg/60" aria-hidden />
            {x}
          </li>
        ))}
      </ul>
    </div>
  ) : null;

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [j, { blocks }] = await Promise.all([getJob(id), getSite()]);
  if (!j) notFound();
  const type = EMPLOYMENT_TYPES[j.employment_type] ?? j.employment_type;
  const deadline = j.deadline ? new Date(j.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : null;
  const facts = [
    ["Department", j.department],
    ["Employment type", type],
    ["Location", j.location],
    ["Work arrangement", j.work_arrangement],
    ["Experience", j.experience],
    ["Compensation", j.pay],
    ["Apply by", deadline],
  ].filter(([, v]) => v) as [string, string][];
  return (
    <>
      <section className="pb-10 pt-32 md:pt-44">
        <div className="container-x">
          <Breadcrumbs path={`/careers/${j.id}`} last={j.title} />
          <p className="eyebrow mt-10">Careers · {j.department || "Open role"}</p>
          <h1 className="heading mt-5 text-[clamp(2.75rem,7vw,6.5rem)]">{j.title}</h1>
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-fg/12 pt-6 md:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a href="#apply" className="btn btn-light">
              Apply for this role
            </a>
            <ShareLinks title={`${j.title} at VERSIERT`} url={abs(`/careers/${j.id}`)} />
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {j.about && (
              <div className="border-t border-fg/12 py-10">
                <h2 className="text-2xl font-semibold tracking-[-0.03em] font-display">About the role</h2>
                <Paras text={j.about} className="mt-5 text-lg leading-relaxed text-fg/75" />
              </div>
            )}
            <List title="Responsibilities" items={j.responsibilities} />
            <List title="Required skills" items={j.skills} />
            {j.needs && j.skills.length === 0 && (
              <div className="border-t border-fg/12 py-10">
                <h2 className="text-2xl font-semibold tracking-[-0.03em] font-display">What you&apos;ll need</h2>
                <Paras text={j.needs} className="mt-5 text-lg leading-relaxed text-fg/75" />
              </div>
            )}
            <List title="Preferred qualifications" items={j.preferred} />
          </div>
        </div>
      </section>
      <section id="apply" className="section dark-band scroll-mt-20" aria-labelledby="apply-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="apply-title" className="heading text-[clamp(2rem,4vw,3.5rem)]">
              Apply for {j.title}
            </h2>
            <p className="mt-4 text-fg/65">Your application goes straight to our hiring team. We review every one.</p>
            <Link href="/careers" className="mt-6 inline-block text-sm underline underline-offset-4">
              All openings
            </Link>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ApplicationForm endpoint={APPLY_ENDPOINT} fallbackEmail={blocks.settings.careersEmail || blocks.settings.email} openingId={j.id} positionTitle={j.title} defaultType={j.employment_type === "intern" ? "internship" : j.employment_type === "contract" ? "contract" : j.employment_type} />
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: j.title,
          description: [j.about, j.responsibilities.length ? `Responsibilities: ${j.responsibilities.join("; ")}` : "", j.skills.length ? `Skills: ${j.skills.join("; ")}` : ""].filter(Boolean).join("\n\n") || j.title,
          datePosted: j.created_at.slice(0, 10),
          ...(j.deadline ? { validThrough: `${j.deadline}T23:59:59+05:30` } : {}),
          employmentType: { full_time: "FULL_TIME", part_time: "PART_TIME", intern: "INTERN", contract: "CONTRACTOR" }[j.employment_type] ?? "OTHER",
          hiringOrganization: { "@type": "Organization", name: blocks.settings.brand, sameAs: abs("/") },
          jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: j.location || blocks.settings.city, addressRegion: blocks.settings.region, addressCountry: "IN" } },
          ...(/remote/i.test(j.work_arrangement ?? "") ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "India" } } : {}),
          directApply: true,
          url: abs(`/careers/${j.id}`),
        }}
      />
    </>
  );
}
