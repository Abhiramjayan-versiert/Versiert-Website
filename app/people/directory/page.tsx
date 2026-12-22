import { getPeople, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { EmptyState, PageHero } from "@/components/site/ui";
import { Directory } from "@/components/site/Grids";

export async function generateMetadata() {
  return pageMeta("/people/directory", "Employee Directory", "Find VERSIERT team members by name, designation or department.");
}

export default async function DirectoryPage() {
  const [{ blocks }, people] = await Promise.all([getSite(), getPeople()]);
  const listed = people.filter((p) => p.in_directory);
  return (
    <>
      <PageHero path="/people/directory" eyebrow="People" heading={["Employee", "directory."]} intro="Names, roles and departments of the team. Personal contact details are never published here." />
      <section className="section dark-band">
        <div className="container-x">
          {listed.length ? (
            <Directory people={listed} departments={blocks.people.departments} />
          ) : (
            <EmptyState light title="The directory will appear here." text="Team members are listed once their public profiles are published." />
          )}
        </div>
      </section>
    </>
  );
}
