"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Search } from "lucide-react";
import { MAIN_NAV, type NavGroup } from "@/lib/nav";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

function MegaPanel({ group, onClose }: { group: NavGroup; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full border-b border-white/10 bg-[#050505]"
    >
      <div className="container-x grid gap-10 py-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">{group.label}</p>
          <Link href={group.href} onClick={onClose} className="group mt-4 inline-flex items-center gap-2 text-3xl font-medium tracking-[-0.03em]">
            {group.label} overview
            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </Link>
        </div>
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:col-span-8">
          {group.children!.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={onClose} className="group block rounded-lg px-4 py-3 transition-colors hover:bg-white/[0.06]">
                <span className="flex items-center justify-between text-base font-medium">
                  {c.label}
                  <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </span>
                {c.text && <span className="mt-0.5 block text-sm text-white/55">{c.text}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function Header({ brand }: { brand: string }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation and on Escape.
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      if (mobile) {
        setMobile(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);
  useEffect(() => {
    if (!mobile) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobile]);

  const hover = (label: string | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (label) setOpen(label);
    else closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const solid = scrolled || open !== null || mobile;
  const group = MAIN_NAV.find((g) => g.label === open && g.children);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        mobile ? "bg-black" : solid ? "border-b border-white/10 bg-black/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
      onMouseLeave={() => hover(null)}
    >
      <div className="container-x relative z-10 flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="text-[1.3rem] font-semibold tracking-[-0.045em]" aria-label={`${brand}, home`}>
          {brand}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {MAIN_NAV.filter((g) => g.href !== "/").map((g) => {
              const active = isActive(path, g.href) || !!g.children?.some((c) => isActive(path, c.href));
              return (
                <li key={g.href} onMouseEnter={() => hover(g.children ? g.label : null)}>
                  {g.children ? (
                    <button
                      type="button"
                      aria-expanded={open === g.label}
                      aria-haspopup="true"
                      onClick={() => setOpen(open === g.label ? null : g.label)}
                      onFocus={() => hover(g.label)}
                      className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.85rem] transition-colors ${active || open === g.label ? "text-white" : "text-white/60 hover:text-white"}`}
                    >
                      {g.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open === g.label ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  ) : (
                    <Link
                      href={g.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-full px-3.5 py-2 text-[0.85rem] transition-colors ${active ? "text-white" : "text-white/60 hover:text-white"}`}
                    >
                      {g.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/search" className="hidden h-11 w-11 items-center justify-center rounded-full text-white/70 hover:text-white sm:flex" aria-label="Search the site">
            <Search className="h-[18px] w-[18px]" aria-hidden />
          </Link>
          <Link href="/contact" className="btn btn-light hidden h-11 sm:inline-flex">
            Let&apos;s Talk <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 lg:hidden"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile((v) => !v)}
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 block h-px w-5 bg-white transition-all duration-500 ${mobile ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 block h-px bg-white transition-all duration-500 ${mobile ? "top-1.5 w-5 -rotate-45" : "top-3 w-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>{group && <MegaPanel key={group.label} group={group} onClose={() => setOpen(null)} />}</AnimatePresence>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-black lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Mobile" className="container-x py-6">
              <ul className="divide-y divide-white/10 border-b border-white/10">
                {MAIN_NAV.map((g) => (
                  <li key={g.href}>
                    {g.children ? (
                      <>
                        <button
                          type="button"
                          className="flex w-full items-center justify-between py-4 text-left text-2xl font-medium tracking-[-0.03em]"
                          aria-expanded={expanded === g.label}
                          onClick={() => setExpanded(expanded === g.label ? null : g.label)}
                        >
                          {g.label}
                          <ChevronDown className={`h-5 w-5 transition-transform ${expanded === g.label ? "rotate-180" : ""}`} aria-hidden />
                        </button>
                        {expanded === g.label && (
                          <ul className="pb-4">
                            {!g.children.some((c) => c.href === g.href) && (
                              <li>
                                <Link href={g.href} className="block py-2 text-white/80">
                                  {g.label} overview
                                </Link>
                              </li>
                            )}
                            {g.children.map((c) => (
                              <li key={c.href}>
                                <Link href={c.href} className="block py-2 text-white/80">
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link href={g.href} className="block py-4 text-2xl font-medium tracking-[-0.03em]" aria-current={isActive(path, g.href) ? "page" : undefined}>
                        {g.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3">
                <Link href="/contact" className="btn btn-light w-full justify-center">
                  Let&apos;s Talk <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="/search" className="btn btn-ghost w-full justify-center">
                  <Search className="h-4 w-4" aria-hidden /> Search
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
