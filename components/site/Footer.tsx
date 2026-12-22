import Link from "next/link";
import type { Settings } from "@/lib/cms";
import { FOOTER_NAV } from "@/lib/nav";
import { BackToTop } from "./ClientBits";
import { Logo } from "./Logo";

export function Footer({ s }: { s: Settings }) {
  const socials = s.socials.filter((x) => x.href.trim());
  const year = new Date().getFullYear();
  const place = [s.city, s.region, s.country].filter(Boolean).join(", ");
  return (
    <footer className="dark-band">
      <div className="container-x">
        <div className="grid gap-16 border-t border-fg/12 pt-16 md:pt-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo variant="primary" className="block h-auto w-[min(100%,20rem)]" />
            <p className="mt-10 max-w-sm leading-relaxed text-fg/60">{s.tagline}</p>
            <a href={`mailto:${s.email}`} className="link-line mt-8 inline-block font-display text-2xl font-semibold tracking-[-0.03em]">
              {s.email}
            </a>
            {s.phone && (
              <p className="mt-2">
                <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`} className="link-line text-fg/70">
                  {s.phone}
                </a>
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-7">
            {FOOTER_NAV.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="eyebrow">{col.title}</p>
                <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-fg/70 transition-colors hover:text-fg">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {(socials.length > 0 || s.companyProfilePdf || s.pressKitUrl || s.newsletterUrl) && (
          <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-fg/12 pt-8 text-sm">
            {socials.map((x) => (
              <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" className="text-fg/70 hover:text-fg">
                {x.label}
              </a>
            ))}
            {s.companyProfilePdf && (
              <a href={s.companyProfilePdf} target="_blank" rel="noopener noreferrer" className="text-fg/70 hover:text-fg">
                Company profile (PDF)
              </a>
            )}
            {s.pressKitUrl && (
              <a href={s.pressKitUrl} target="_blank" rel="noopener noreferrer" className="text-fg/70 hover:text-fg">
                Brand assets & press kit
              </a>
            )}
            {s.newsletterUrl && (
              <a href={s.newsletterUrl} target="_blank" rel="noopener noreferrer" className="text-fg/70 hover:text-fg">
                Newsletter
              </a>
            )}
          </div>
        )}

        <div className="mt-20 grid gap-4 border-t border-fg/12 py-6 md:grid-cols-3 md:items-center">
          <p className="meta">
            © {year} {s.legalName}
          </p>
          <p className="meta md:text-center">{place}</p>
          <div className="meta flex flex-wrap items-center gap-6 md:justify-end">
            <a href={s.employeeLoginUrl || "https://app.versiert.in/login"} rel="nofollow" className="hover:text-fg">
              Employee login
            </a>
            <button type="button" data-cookie-settings className="uppercase hover:text-fg">
              Cookies
            </button>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
