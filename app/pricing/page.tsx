import { ArrowUpRight, Check } from "lucide-react";
import { ENQUIRY_ENDPOINT, getPricing, getSite } from "@/lib/cms";
import { abs, pageMeta } from "@/lib/seo";
import { JsonLd, PageHero } from "@/components/site/ui";
import { EnquiryForm, type SalesKind } from "@/components/site/EnquiryForm";
import { Faq } from "@/components/site/Faq";
import { TrackLink } from "@/components/site/TrackLink";
import { MaskLines, Reveal } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/pricing", "Pricing & Engagement", blocks.pricing.supporting);
}

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const KINDS: SalesKind[] = ["quote", "discuss", "consultation", "sales"];

export default async function Pricing({ searchParams }: { searchParams: Promise<{ service?: string; kind?: string }> }) {
  const [{ blocks }, offers, sp] = await Promise.all([getSite(), getPricing(), searchParams]);
  const pr = blocks.pricing;
  const services = blocks.services;
  const service = services.some((s) => s.slug === sp.service) ? sp.service! : "";
  const kind = (KINDS.includes(sp.kind as SalesKind) ? sp.kind : "quote") as SalesKind;
  const modeLabel = (m: string) => (pr.modes as Record<string, string>)[m] ?? m;

  return (
    <>
      <PageHero path="/pricing" eyebrow="Pricing & engagement" heading={pr.heading} intro={pr.supporting}>
        <nav aria-label="Services" className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="chip">
              {s.title}
            </a>
          ))}
          <a href="#sales" className="chip">
            Talk to sales
          </a>
        </nav>
      </PageHero>

      {services.map((s, i) => {
        const list = offers.filter((o) => o.service === s.slug);
        const light = i % 2 === 1;
        return (
          <section key={s.slug} id={s.slug} className={`section scroll-mt-16 ${light ? "dark-band" : ""}`} aria-labelledby={`p-${s.slug}`}>
            <div className="container-x">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-sm opacity-50">{String.fromCharCode(65 + i)}</p>
                  <h2 id={`p-${s.slug}`} className="heading mt-5 text-[clamp(2.5rem,5.5vw,5rem)]">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-lg opacity-75">{s.description}</p>
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                  {list.length === 0 ? (
                    <div className={` border p-8 ${light ? "border-fg/15" : "border-fg/15"}`}>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] opacity-60">{modeLabel("quote")}</p>
                      <p className="mt-3 text-3xl font-semibold tracking-[-0.03em] font-display">Request a Custom Quote</p>
                      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                        {s.offerings.map((o) => (
                          <li key={o} className="flex gap-2 opacity-80">
                            <Check className="mt-1 h-4 w-4 shrink-0" aria-hidden /> {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {list.map((o) => (
                        <li key={o.title} className={` border p-8 ${light ? "border-fg/15" : "border-fg/15"} ${o.available ? "" : "opacity-60"}`}>
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] opacity-60">{modeLabel(o.mode)}</p>
                              <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] font-display">{o.title}</p>
                            </div>
                            <p className="text-right">
                              {o.starting_price !== null ? (
                                <>
                                  <span className="block text-xs opacity-60">Starting from</span>
                                  <span className="text-3xl font-semibold tracking-[-0.03em] font-display">{inr(o.starting_price)}</span>
                                  {o.billing_note && <span className="block text-sm opacity-60">{o.billing_note}</span>}
                                </>
                              ) : (
                                <span className="text-lg font-medium">Request a Custom Quote</span>
                              )}
                            </p>
                          </div>
                          {o.description && <p className="mt-4 opacity-75">{o.description}</p>}
                          {o.deliverables.length > 0 && (
                            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                              {o.deliverables.map((d) => (
                                <li key={d} className="flex gap-2 opacity-85">
                                  <Check className="mt-1 h-4 w-4 shrink-0" aria-hidden /> {d}
                                </li>
                              ))}
                            </ul>
                          )}
                          {o.addons.length > 0 && <p className="mt-5 text-sm opacity-65">Optional add-ons: {o.addons.join(" · ")}</p>}
                          {!o.available && <p className="mt-4 text-sm font-medium">Currently unavailable</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <TrackLink href={`/pricing?service=${s.slug}&kind=sales#sales`} event="pricing_cta" props={{ service: s.slug, cta: "sales" }} className={`btn ${light ? "btn-dark" : "btn-light"}`}>
                      {list.find((o) => o.cta_label)?.cta_label || "Connect with our sales team"} <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </TrackLink>
                    <TrackLink href={`/pricing?service=${s.slug}&kind=consultation#sales`} event="pricing_cta" props={{ service: s.slug, cta: "consultation" }} className={`btn ${light ? "btn-outline-dark" : "btn-ghost"}`}>
                      Book a consultation
                    </TrackLink>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Sales team */}
      <section id="sales" className="section dark-band scroll-mt-16" aria-labelledby="sales-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Sales team</p>
            <h2 id="sales-title" className="heading mt-5 text-[clamp(2.25rem,4.5vw,4rem)]">
              Connect with our sales team.
            </h2>
            <p className="mt-5 text-fg/65">Request a quote, discuss a project, book a consultation or simply speak to someone. We&apos;ll come back to you with clear next steps.</p>
            <ul className="mt-8 space-y-2 text-fg/70">
              <li>— Discovery call</li>
              <li>— Branding, marketing, automation or AI consultation</li>
              <li>— A tailored quotation</li>
            </ul>
            <p className="mt-8 text-sm text-fg/55">Consultation times are confirmed by our team. We&apos;ll suggest a slot that suits you.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm
              mode="sales"
              light
              endpoint={ENQUIRY_ENDPOINT}
              fallbackEmail={blocks.settings.salesEmail || blocks.settings.email}
              services={services.map((s) => ({ slug: s.slug, title: s.title }))}
              budgets={blocks.contact.budgets}
              timelines={blocks.contact.timelines}
              defaultService={service}
              defaultSales={kind}
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 id="faq" className="heading text-[clamp(2rem,4vw,3.5rem)] lg:col-span-4">
            Pricing questions.
          </h2>
          <div className="lg:col-span-8">
            <Faq items={pr.faq} />
          </div>
        </div>
      </section>

      <section className="section border-t border-fg/10">
        <div className="container-x">
          <h2 className="display text-[clamp(2.75rem,9vw,8.5rem)]">
            <MaskLines lines={pr.closingHeading} />
          </h2>
          <Reveal>
            <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-lg text-fg/70">{pr.closingText}</p>
              <TrackLink href="/pricing?kind=sales#sales" event="pricing_cta" props={{ cta: "closing" }} className="btn btn-light">
                Talk to our sales team <ArrowUpRight className="h-4 w-4" aria-hidden />
              </TrackLink>
            </div>
          </Reveal>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: `${blocks.settings.brand} services`,
          url: abs("/pricing"),
          itemListElement: services.map((s) => {
            const priced = offers.filter((o) => o.service === s.slug && o.starting_price !== null);
            return {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, description: s.description },
              ...(priced.length ? { priceSpecification: { "@type": "PriceSpecification", minPrice: Math.min(...priced.map((o) => o.starting_price!)), priceCurrency: "INR" } } : {}),
            };
          }),
        }}
      />
    </>
  );
}
