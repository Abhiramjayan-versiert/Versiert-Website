import type { Metadata } from "next";
import { getBlocks } from "./cms";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://versiert.in").replace(/\/$/, "");
export const BRAND = "VERSIERT";

/**
 * Metadata for one page: its own title and description, canonical URL, Open Graph and X cards.
 * An override saved in the Hub (Page content & SEO → SEO overrides) for this path wins.
 */
export async function pageMeta(path: string, title: string, description: string, opts: { image?: string | null; type?: "website" | "article"; noindex?: boolean } = {}): Promise<Metadata> {
  const seo = ((await getBlocks()).seo ?? {}) as Record<string, { title?: string; description?: string }>;
  const o = seo[path] ?? {};
  const t = o.title?.trim() || title;
  const d = (o.description?.trim() || description).slice(0, 300);
  const images = opts.image ? [{ url: opts.image }] : undefined;
  return {
    title: path === "/" ? { absolute: t } : t,
    description: d,
    alternates: { canonical: path },
    openGraph: { type: opts.type ?? "website", url: path, title: t, description: d, siteName: BRAND, locale: "en_IN", ...(images ? { images } : {}) },
    twitter: { card: "summary_large_image", title: t, description: d, ...(images ? { images: images.map((i) => i.url) } : {}) },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const abs = (path: string) => `${SITE_URL}${path}`;
