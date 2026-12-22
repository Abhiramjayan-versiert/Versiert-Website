import { getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { CtaBand, PageHero, PlaceholderNote } from "@/components/site/ui";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/about/story", "Our Story", blocks.story.intro);
}

type Milestone = { year?: string; title?: string; text?: string };

export default async function Story() {
  const { blocks } = await getSite();
  const st = blocks.story;
  const timeline = (st.timeline as unknown as Milestone[]).filter((m) => m && (m.title || m.text));
  return (
    <>
      <PageHero path="/about/story" eyebrow="Our story" heading={st.heading} intro={st.intro} size="xl" />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Why we exist</p>
          <div className="font-display space-y-8 text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.45] tracking-[-0.015em] text-fg/85 lg:col-span-8">
            {st.body.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Milestones</p>
          <div className="lg:col-span-8">
            {timeline.length ? (
              <ol className="border-l border-fg/20">
                {timeline.map((m, i) => (
                  <li key={i} className="relative pb-12 pl-8 last:pb-0">
                    <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 bg-bg" aria-hidden />
                    {m.year && <p className="font-mono text-sm tracking-[0.15em] text-fg/55">{m.year}</p>}
                    {m.title && <p className="mt-2 text-2xl font-semibold tracking-[-0.02em] font-display">{m.title}</p>}
                    {m.text && <p className="mt-2 text-fg/65">{m.text}</p>}
                  </li>
                ))}
              </ol>
            ) : (
              <PlaceholderNote>{st.placeholderNote}</PlaceholderNote>
            )}
          </div>
        </div>
      </section>
      <CtaBand heading={["The next chapter", "is yours too."]} href="/contact" label="Work with us" secondary={{ href: "/careers", label: "Join the team" }} />
    </>
  );
}
