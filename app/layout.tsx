import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@/styles/globals.css";
import { getBlocks } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CookieConsent, FloatingTop, WhatsAppButton } from "@/components/site/ClientBits";
import { JsonLd } from "@/components/site/ui";

export async function generateMetadata(): Promise<Metadata> {
  const s = (await getBlocks()).settings;
  const title = `${s.brand} | Branding, Marketing, Automations & Custom AI`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${s.brand}` },
    description: s.description,
    applicationName: s.brand,
    authors: [{ name: s.legalName }],
    creator: s.legalName,
    openGraph: { type: "website", locale: "en_IN", siteName: s.brand, title, description: s.description },
    twitter: { card: "summary_large_image", title, description: s.description },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = (await getBlocks()).settings;
  const sameAs = s.socials.map((x) => x.href).filter(Boolean);
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: s.brand,
    legalName: s.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    email: s.email,
    ...(s.phone ? { telephone: s.phone } : {}),
    description: s.description,
    address: { "@type": "PostalAddress", ...(s.address ? { streetAddress: s.address } : {}), addressLocality: s.city, addressRegion: s.region, addressCountry: "IN" },
    ...(sameAs.length ? { sameAs } : {}),
  };
  return (
    <html lang="en-IN" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">
          Skip to content
        </a>
        <Header brand={s.brand} />
        <main id="main">{children}</main>
        <Footer s={s} />
        <FloatingTop />
        {s.whatsapp && <WhatsAppButton number={s.whatsapp} />}
        <CookieConsent />
        <JsonLd data={org} />
      </body>
    </html>
  );
}
