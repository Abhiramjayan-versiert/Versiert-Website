import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="display mt-6 text-[clamp(3.5rem,14vw,12rem)]">Not here.</h1>
      <p className="mt-6 max-w-md text-white/65">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-light">
          Back to home
        </Link>
        <Link href="/search" className="btn btn-ghost">
          Search the site
        </Link>
      </div>
    </section>
  );
}
