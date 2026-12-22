import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Settings } from "@/lib/cms";
import { FOOTER_NAV } from "@/lib/nav";
import { BackToTop } from "./ClientBits";

export function Footer({ s }: { s: Settings }) {
  const socials = s.socials.filter((x) => x.href.trim());
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black pt-20">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-3xl font-semibold tracking-[-0.05em]">{s.brand}</p>
            <p className="mt-4 max-w-sm leading-relaxed text-white/60">{s.tagline}</p>
            <a href={`mailto:${s.email}`} className="group mt-8 inline-flex items-center gap-2 text-lg">
              <span className="link-line">{s.email}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
            </a>
            {s.phone && (
              <p className="mt-2">
                <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`} className="link-line text-white/70">
                  {s.phone}
                </a>
              </p>
            )}
            <p className="mt-2 text-white/50">{[s.city, s.region, s.country].filter(Boolean).join(", ")}</p>
            {socials.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {socials.map((x) => (
                  <li key={x.label}>
                    <a href={x.href} target="_blank" rel="noopener noreferrer" className="link-line text-white/70 hover:text-white">
                      {x.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_NAV.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="eyebrow">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-line text-white/70 hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {(s.companyProfilePdf || s.pressKitUrl || s.newsletterUrl) && (
          <div className="mt-14 flex flex-wrap gap-3 border-t border-white/10 pt-8">
            {s.companyProfilePdf && (
              <a href={s.companyProfilePdf} className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">
                Company profile (PDF)
              </a>
            )}
            {s.pressKitUrl && (
              <a href={s.pressKitUrl} className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">
                Brand assets & press kit
              </a>
            )}
            {s.newsletterUrl && (
              <a href={s.newsletterUrl} className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">
                Subscribe to our newsletter
              </a>
            )}
          </div>
        )}

        <div className="mt-14 flex flex-col-reverse gap-4 border-t border-white/10 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {s.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={s.employeeLoginUrl || "https://app.versiert.in/login"} rel="nofollow" className="hover:text-white">
              Employee login
            </a>
            <button type="button" data-cookie-settings className="hover:text-white">
              Cookie settings
            </button>
            <BackToTop />
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <svg viewBox="0 0 1000 170" className="-mb-[2%] block w-full" role="presentation">
          <text x="500" y="168" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs" className="fill-white/[0.06] font-semibold" style={{ fontSize: 215 }}>
            {s.brand}
          </text>
        </svg>
      </div>
    </footer>
  );
}
