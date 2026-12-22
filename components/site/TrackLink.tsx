"use client";

import Link from "next/link";
import { track } from "./ClientBits";

/** A link that records an analytics event (only with the visitor's consent). */
export function TrackLink({ href, event, props, className, children }: { href: string; event: string; props?: Record<string, string>; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={className} scroll={false} onClick={() => {
      track(event, props);
      // Smooth-scroll to the target section after the URL updates.
      const id = href.split("#")[1];
      if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }}>
      {children}
    </Link>
  );
}
