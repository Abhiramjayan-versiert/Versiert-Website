"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { ArrowUp, Check, Link2, MessageCircle } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className="inline-flex items-center gap-2 hover:text-white"
    >
      Back to top <ArrowUp className="h-4 w-4" aria-hidden />
    </button>
  );
}

/** Floating back-to-top button after scrolling a long page. */
export function FloatingTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 1400);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur transition-colors hover:bg-white hover:text-black"
    >
      <ArrowUp className="h-4 w-4" aria-hidden />
    </button>
  );
}

/** WhatsApp chat button. Rendered only when an official number is configured. */
export function WhatsAppButton({ number }: { number: string }) {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return (
    <a
      href={`https://wa.me/${digits}?text=${encodeURIComponent("Hi VERSIERT, I'd like to know more.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 z-40 flex h-12 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-black shadow-lg"
      onClick={() => track("whatsapp_click")}
    >
      <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
    </a>
  );
}

const CONSENT_KEY = "v_consent";
type Consent = "all" | "necessary" | null;

function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

/** Analytics events. Sent only after the visitor accepts analytics cookies. */
export function track(name: string, props?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined" || readConsent() !== "all") return;
  const w = window as unknown as { va?: (e: string, p: unknown) => void; dataLayer?: unknown[] };
  w.va?.("event", { name, data: props });
  (w.dataLayer ??= []).push({ event: name, ...props });
}

/** Cookie banner. Only strictly necessary storage is used until the visitor accepts analytics. */
export function CookieConsent() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
    const reopen = (e: Event) => {
      if ((e.target as HTMLElement)?.closest?.("[data-cookie-settings]")) setOpen(true);
    };
    document.addEventListener("click", reopen);
    return () => document.removeEventListener("click", reopen);
  }, []);
  const choose = (v: Exclude<Consent, null>) => {
    try {
      localStorage.setItem(CONSENT_KEY, v);
    } catch {}
    setConsent(v);
    setOpen(false);
  };
  return (
    <>
      {consent === "all" && (
        <>
          <Script id="va-init" strategy="afterInteractive">{`window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };`}</Script>
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        </>
      )}
      {ready && (consent === null || open) && (
        <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#0c0c0c]/95 p-5 text-sm shadow-2xl backdrop-blur sm:inset-x-auto sm:right-5 sm:bottom-5">
          <p className="font-medium text-white">Cookies</p>
          <p className="mt-2 leading-relaxed text-white/65">
            We use strictly necessary storage to run this site. With your permission we also use privacy-friendly analytics to understand which pages are useful.{" "}
            <a href="/privacy" className="underline underline-offset-4">
              Privacy Policy
            </a>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn btn-light btn-sm" onClick={() => choose("all")}>
              Accept analytics
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => choose("necessary")}>
              Necessary only
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function ShareLinks({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "X", href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share">
      <span className="eyebrow mr-1">Share</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="chip" onClick={() => track("share", { network: l.label })}>
          {l.label}
        </a>
      ))}
      <button
        type="button"
        className="chip"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {}
        }}
      >
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Link2 className="h-3.5 w-3.5" aria-hidden />} {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
