import { getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand } from "@/components/site/ui";
import { MaskLines, Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/about/mission-vision", "Mission & Vision", `${blocks.mission.mission} ${blocks.mission.vision}`.slice(0, 160));
}

export default async function MissionVision() {
  const { blocks } = await getSite();
  const m = blocks.mission;
  return (
    <>
      {/* Mission & vision as two large statements */}
      <section className="relative pt-32 md:pt-44">
        <div className="container-x">
          <Breadcrumbs path="/about/mission-vision" />
          <h1 className="sr-only">Mission & Vision</h1>
          <div className="mt-16 grid gap-10 border-t border-fg/15 pt-10 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">01 — Our mission</p>
            <p className="font-display text-[clamp(2rem,4.6vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.04em] md:col-span-9">
              <MaskLines lines={[m.mission]} animateOnMount />
            </p>
          </div>
          <div className="mt-24 grid gap-10 border-t border-fg/15 pt-10 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">02 — Our vision</p>
            <p className="font-display text-[clamp(2rem,4.6vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.04em] text-fg/70 md:col-span-9">
              <MaskLines lines={[m.vision]} />
            </p>
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section className="section mt-24 dark-band" aria-labelledby="believe">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 id="believe" className="eyebrow lg:col-span-3">
            03 — What we believe
          </h2>
          <ol className="divide-y divide-black/15 border-y border-fg/15 lg:col-span-9">
            {m.beliefs.map((b, i) => (
              <li key={i}>
                <Reveal y={18}>
                  <div className="grid gap-3 py-9 md:grid-cols-12">
                    <p className="font-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.035em] md:col-span-7">{b.title}</p>
                    <p className="text-fg/65 md:col-span-5 md:pt-2">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section" aria-labelledby="philosophy">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 id="philosophy" className="eyebrow lg:col-span-3">
            04 — Our philosophy
          </h2>
          <div className="lg:col-span-9">
            <p className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.35] tracking-[-0.02em] text-fg/85">{m.philosophy}</p>
            <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden bg-fg/10 md:grid-cols-4" aria-hidden>
              {["Brand", "Marketing", "Automation", "AI"].map((x, i) => (
                <div key={x} className="flex aspect-square flex-col justify-between bg-bg p-5">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-fg/40">0{i + 1}</span>
                  <span className="text-xl font-semibold tracking-[-0.03em] font-display">{x}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section border-t border-fg/10" aria-labelledby="values">
        <div className="container-x">
          <h2 id="values" className="eyebrow">
            05 — Our core values
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden bg-fg/10 sm:grid-cols-2 lg:grid-cols-3">
            {m.values.map((v, i) => (
              <li key={v.title} className="group bg-bg p-8 transition-colors duration-500 hover:bg-fg hover:text-fg md:p-10">
                <span className="font-mono text-xs tracking-[0.2em] opacity-50">0{i + 1}</span>
                <p className="font-display mt-16 text-[clamp(1.9rem,3vw,2.6rem)] font-semibold tracking-[-0.04em] font-display">{v.title}</p>
                <p className="mt-3 opacity-65">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commitment + how we work */}
      <section className="section dark-band" aria-labelledby="commitment">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 id="commitment" className="eyebrow">
              06 — Our commitment
            </h2>
            <ul className="mt-8 space-y-6">
              {m.commitment.map((c, i) => (
                <li key={i} className="flex gap-5 text-xl leading-snug tracking-[-0.015em]">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-bg" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">07 — How we work</h2>
            <ol className="mt-8 divide-y divide-black/15 border-y border-fg/15">
              {m.howWeWork.map((w, i) => (
                <li key={w.title} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                  <span className="font-mono text-sm text-fg/45">0{i + 1}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-[-0.02em] font-display">{w.title}</span>
                    <span className="mt-1 block text-fg/65">{w.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand heading={[m.ctaHeading]} text={m.ctaText} href="/contact" label="Start a conversation" secondary={{ href: "/careers", label: "Join us" }} />
    </>
  );
}
