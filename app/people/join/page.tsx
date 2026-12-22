import { getSite, APPLY_ENDPOINT } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { ApplicationForm } from "@/components/site/ApplicationForm";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/people/join", "Join Our Network", blocks.people.networkText);
}

export default async function Join() {
  const { blocks } = await getSite();
  return (
    <>
      <PageHero path="/people/join" eyebrow="People" heading={blocks.people.networkHeading} intro={blocks.people.networkText} />
      <section className="section dark-band">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Who we work with</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {blocks.people.networkRoles.slice(0, -1).map((r) => (
                <li key={r} className="chip">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ApplicationForm endpoint={APPLY_ENDPOINT} fallbackEmail={blocks.settings.careersEmail || blocks.settings.email} network={{ roles: blocks.people.networkRoles }} />
          </div>
        </div>
      </section>
    </>
  );
}
