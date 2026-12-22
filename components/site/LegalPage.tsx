import { getSite } from "@/lib/cms";
import { Markdown } from "./Markdown";
import { PageHero } from "./ui";

export async function LegalPage({ path, title, k }: { path: string; title: string; k: "privacy" | "terms" | "legalInfo" }) {
  const { blocks } = await getSite();
  const l = blocks.legal;
  return (
    <>
      <PageHero path={path} eyebrow="Legal" heading={[title]} intro={`Last updated ${new Date(l.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.`} />
      <section className="section-tight">
        <div className="container-x max-w-4xl">
          {l.reviewNote && <p className="placeholder-note mb-10">{l.reviewNote}</p>}
          <Markdown text={l[k]} />
        </div>
      </section>
    </>
  );
}
