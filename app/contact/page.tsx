import { ENQUIRY_ENDPOINT, getSite } from "@/lib/cms";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/ui";
import { EnquiryForm, type EnquiryType } from "@/components/site/EnquiryForm";
import { MaskLines } from "@/components/Reveal";

export async function generateMetadata() {
  const { blocks } = await getSite();
  return pageMeta("/contact", "Contact", blocks.contact.supporting);
}

const TYPES: EnquiryType[] = ["project", "business", "partnership", "media", "careers", "general"];

export default async function Contact({ searchParams }: { searchParams: Promise<{ type?: string; service?: string }> }) {
  const [{ blocks }, sp] = await Promise.all([getSite(), searchParams]);
  const s = blocks.settings;
  const c = blocks.contact;
  const type = (TYPES.includes(sp.type as EnquiryType) ? sp.type : "project") as EnquiryType;
  const service = blocks.services.some((x) => x.slug === sp.service) ? sp.service! : "";
  const socials = s.socials.filter((x) => x.href);
  return (
    <>
      <section className="pt-32 md:pt-44">
        <div className="container-x">
          <Breadcrumbs path="/contact" />
          <h1 className="display mt-10 text-[clamp(3rem,9vw,8.5rem)]">
            <MaskLines lines={c.heading} animateOnMount />
          </h1>
          <p className="mt-8 max-w-2xl text-xl text-fg/70">{c.supporting}</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4" aria-label="Contact details">
            <div>
              <p className="eyebrow">Email</p>
              <a href={`mailto:${s.email}`} className="link-line mt-3 inline-block break-all text-2xl font-semibold tracking-[-0.02em] font-display">
                {s.email}
              </a>
            </div>
            {s.phone && (
              <div>
                <p className="eyebrow">Phone</p>
                <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`} className="link-line mt-3 inline-block text-xl">
                  {s.phone}
                </a>
              </div>
            )}
            {s.whatsapp && (
              <div>
                <p className="eyebrow">WhatsApp</p>
                <a href={`https://wa.me/${s.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="link-line mt-3 inline-block text-xl">
                  Message us on WhatsApp
                </a>
              </div>
            )}
            <div>
              <p className="eyebrow">{s.address ? "Office" : "Location"}</p>
              <address className="mt-3 not-italic leading-relaxed text-fg/75">
                {s.address && (
                  <>
                    {s.address}
                    <br />
                  </>
                )}
                {s.city}, {s.region}, {s.country}
              </address>
            </div>
            {s.businessHours && (
              <div>
                <p className="eyebrow">Business hours</p>
                <p className="mt-3 whitespace-pre-line text-fg/75">{s.businessHours}</p>
              </div>
            )}
            {socials.length > 0 && (
              <div>
                <p className="eyebrow">Follow</p>
                <ul className="mt-3 space-y-1.5">
                  {socials.map((x) => (
                    <li key={x.label}>
                      <a href={x.href} target="_blank" rel="noopener noreferrer" className="link-line text-fg/75 hover:text-fg">
                        {x.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm
              endpoint={ENQUIRY_ENDPOINT}
              fallbackEmail={s.email}
              services={blocks.services.map((x) => ({ slug: x.slug, title: x.title }))}
              budgets={c.budgets}
              timelines={c.timelines}
              defaultType={type}
              defaultService={service}
            />
          </div>
        </div>
      </section>
      {s.mapsEmbedUrl && s.address && /^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/.test(s.mapsEmbedUrl) && (
        <section className="pb-24" aria-label="Map">
          <div className="container-x">
            <iframe src={s.mapsEmbedUrl} title={`Map: ${s.address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[16/7] w-full border-0 grayscale invert" />
          </div>
        </section>
      )}
    </>
  );
}
