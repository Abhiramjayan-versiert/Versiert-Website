"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function HomeHero({
  eyebrow,
  headline,
  supporting,
  primary,
  secondary,
  image,
  video,
  location,
}: {
  eyebrow: string;
  headline: string[];
  supporting: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  image: string;
  video?: string;
  location: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  return (
    <section ref={ref} aria-labelledby="hero-title" className="grain relative isolate flex min-h-[100svh] min-h-[660px] flex-col overflow-hidden">
      <motion.div className="absolute inset-0 -z-10" style={{ y }} aria-hidden>
        <div className="hero-bg absolute inset-0">
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-70" />
          {video && !reduce && <video className="absolute inset-0 h-full w-full object-cover" src={video} autoPlay muted loop playsInline preload="metadata" poster={image} />}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black" />
      </motion.div>
      <motion.div style={{ opacity: fade }} className="container-x relative flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-16">
        <p className="hero-fade eyebrow" style={{ "--d": "0.1s" } as React.CSSProperties}>
          {eyebrow}
        </p>
        <h1 id="hero-title" className="display mt-6 text-[clamp(3.4rem,min(13vw,17svh),12.5rem)]">
          <span className="sr-only">{headline.join(" ")}</span>
          <span aria-hidden>
            {headline.map((l, i) => (
              <span key={i} className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <span className={`hero-rise block ${i % 2 === 1 ? "md:pl-[1.1em] text-white/55" : ""}`} style={{ "--d": `${0.15 + i * 0.09}s` } as React.CSSProperties}>
                  {l}
                </span>
              </span>
            ))}
          </span>
        </h1>
        <div className="hero-fade mt-10 grid gap-8 md:grid-cols-12 md:items-end" style={{ "--d": "0.55s" } as React.CSSProperties}>
          <p className="max-w-lg text-lg leading-relaxed text-white/75 md:col-span-6">{supporting}</p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Link href={primary.href} className="btn btn-light">
              {primary.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href={secondary.href} className="btn btn-ghost">
              {secondary.label}
            </Link>
          </div>
        </div>
        <div className="hero-fade mt-12 flex items-center justify-between border-t border-white/15 pt-5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/60" style={{ "--d": "0.7s" } as React.CSSProperties}>
          <span className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-white" aria-hidden />
            {location}
          </span>
          <a href="#statement" className="hidden items-center gap-2 hover:text-white sm:flex">
            Scroll <ArrowDown className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
