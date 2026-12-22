import { JsonLd } from "./ui";

/** Accordion FAQ (native <details>, works without JavaScript) with FAQPage structured data. */
export function Faq({ items, light = false }: { items: { q: string; a: string }[]; light?: boolean }) {
  return (
    <>
      <div className={`divide-y border-y ${light ? "divide-black/15 border-fg/15" : "divide-fg/12 border-fg/12"}`}>
        {items.map((f) => (
          <details key={f.q} className="group py-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium tracking-[-0.015em] md:text-xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="mt-1 text-2xl leading-none transition-transform duration-300 group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className={`mt-4 max-w-3xl leading-relaxed ${light ? "text-fg/65" : "text-fg/65"}`}>{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
