/**
 * The image optimiser only accepts files from the website's own media storage (Vercel Blob) and /public.
 * Anything else (e.g. a link pasted in the Hub) is shown as-is instead of breaking the page.
 */
export const offsite = (src: string | null | undefined) => !!src && /^https?:\/\//i.test(src) && !/^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//i.test(src);
