import Link from "next/link";
import { APPLY_ENDPOINT, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { ApplicationForm } from "@/components/site/ApplicationForm";

export async function generateMetadata() {
  return pageMeta("/careers/apply", "Apply", "Send a general application, apply for an internship or tell us about freelance and contract work.");
}

export default async function Apply({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const [{ blocks }, { type }] = await Promise.all([getSite(), searchParams]);
  const t = ["full_time", "part_time", "internship", "freelance", "contract", "general"].includes(type ?? "") ? type! : "general";
  return (
    <>
      <PageHero path="/careers/apply" eyebrow="Careers" heading={t === "internship" ? ["Apply for an", "internship."] : ["Send a general", "application."]} intro={t === "internship" ? blocks.careers.internships : blocks.careers.general} />
      <section className="section dark-band">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-fg/65">
              Looking for a specific role?{" "}
              <Link href="/careers#openings" className="underline underline-offset-4">
                See current openings
              </Link>
              . Freelancers can also{" "}
              <Link href="/people/join" className="underline underline-offset-4">
                join our network
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ApplicationForm endpoint={APPLY_ENDPOINT} fallbackEmail={blocks.settings.careersEmail || blocks.settings.email} defaultType={t} />
          </div>
        </div>
      </section>
    </>
  );
}
