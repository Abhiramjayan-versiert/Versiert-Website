"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { track } from "./ClientBits";

/**
 * One form for every conversation: the contact page's enquiry types and the pricing page's sales enquiries.
 * Submissions go to Versiert Hub, where each becomes a lead tagged with its type and the page it came from.
 */
export type EnquiryType = "project" | "business" | "partnership" | "media" | "careers" | "general";
export type SalesKind = "quote" | "discuss" | "consultation" | "sales";

const TYPES: { id: EnquiryType; label: string }[] = [
  { id: "project", label: "Start a project" },
  { id: "business", label: "Business enquiry" },
  { id: "partnership", label: "Partnership" },
  { id: "media", label: "Media & collaborations" },
  { id: "careers", label: "Careers" },
  { id: "general", label: "General enquiry" },
];
const SALES: { id: SalesKind; label: string }[] = [
  { id: "quote", label: "Request a quote" },
  { id: "discuss", label: "Discuss a project" },
  { id: "consultation", label: "Book a consultation" },
  { id: "sales", label: "Speak to sales" },
];
const CONSULTATIONS = ["Discovery call", "Branding consultation", "Marketing consultation", "Automation consultation", "AI solutions consultation"];
const CONTACT_METHODS = ["Email", "Phone call", "WhatsApp", "Video call"];
const TIMES = ["Morning (9am–12pm)", "Afternoon (12–4pm)", "Evening (4–7pm)", "Any time"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Props = {
  endpoint: string;
  fallbackEmail: string;
  services: { slug: string; title: string }[];
  budgets: string[];
  timelines: string[];
  mode?: "contact" | "sales";
  defaultType?: EnquiryType;
  defaultService?: string;
  defaultSales?: SalesKind;
  light?: boolean;
};

type Status = { state: "idle" } | { state: "sending" } | { state: "sent" } | { state: "error"; message: string };

export function EnquiryForm({ endpoint, fallbackEmail, services, budgets, timelines, mode = "contact", defaultType = "project", defaultService = "", defaultSales = "quote", light = false }: Props) {
  const uid = useId();
  const started = useRef(Date.now());
  const [type, setType] = useState<EnquiryType>(defaultType);
  const [sales, setSales] = useState<SalesKind>(defaultSales);
  const [v, setV] = useState<Record<string, string>>({ service: defaultService });
  const [selected, setSelected] = useState<string[]>(defaultService ? [defaultService] : []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [consent, setConsent] = useState(false);

  useEffect(() => setType(defaultType), [defaultType]);
  useEffect(() => {
    setV((x) => ({ ...x, service: defaultService }));
    setSelected(defaultService ? [defaultService] : []);
  }, [defaultService]);
  useEffect(() => setSales(defaultSales), [defaultSales]);

  const isSales = mode === "sales";
  const kind = isSales ? sales : type;
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((x) => ({ ...x, [k]: e.target.value }));
  const serviceTitle = (slug: string) => services.find((s) => s.slug === slug)?.title ?? slug;

  // Which fields this kind of enquiry shows.
  const f = useMemo(() => {
    const project = isSales || type === "project";
    return {
      company: project || type === "business" || type === "media" || type === "partnership",
      organisation: type === "partnership" || type === "media",
      services: project,
      budget: project,
      timeline: !isSales && type === "project",
      partnershipType: !isSales && type === "partnership",
      publication: !isSales && type === "media",
      deadline: !isSales && type === "media",
      consultation: isSales && sales === "consultation",
      contactPref: isSales,
    };
  }, [isSales, type, sales]);

  const validate = () => {
    const e: Record<string, string> = {};
    if ((v.name ?? "").trim().length < 2) e.name = "Please enter your name.";
    if (!EMAIL_RE.test((v.email ?? "").trim())) e.email = isSales ? "Please enter a valid business email." : "Please enter a valid email address.";
    const digits = (v.phone ?? "").replace(/\D/g, "");
    if (v.phone && (digits.length < 10 || digits.length > 15)) e.phone = "Please enter a valid phone number.";
    if (isSales && ["Phone call", "WhatsApp"].includes(v.method ?? "") && !digits) e.phone = "Add a phone number so we can call or message you.";
    if (f.organisation && !(v.company ?? "").trim()) e.company = "Please add your organisation.";
    if (f.services && selected.length === 0) e.services = "Choose at least one service.";
    if (f.publication && !(v.publication ?? "").trim()) e.publication = "Please add the publication or organisation.";
    if ((v.message ?? "").trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
    if (!consent) e.consent = "Please confirm so we can use your details to reply.";
    return e;
  };

  const compose = () => {
    const lines = [
      isSales ? `Sales enquiry: ${SALES.find((s) => s.id === sales)?.label}` : `Enquiry type: ${TYPES.find((t) => t.id === type)?.label}`,
      f.services && selected.length ? `Services: ${selected.map(serviceTitle).join(", ")}` : "",
      f.timeline && v.timeline ? `Timeline: ${v.timeline}` : "",
      f.partnershipType && v.partnership ? `Partnership type: ${v.partnership}` : "",
      f.publication && v.publication ? `Publication / organisation: ${v.publication}` : "",
      f.deadline && v.deadline ? `Deadline: ${v.deadline}` : "",
      f.consultation && v.consultation ? `Consultation: ${v.consultation}` : "",
      f.consultation && v.days ? `Preferred days: ${v.days}` : "",
      f.contactPref && v.method ? `Preferred contact: ${v.method}` : "",
      f.contactPref && v.time ? `Preferred time: ${v.time}` : "",
      "",
      (v.message ?? "").trim(),
    ];
    return lines.filter((l, i) => l !== "" || i === lines.length - 2).join("\n").trim();
  };

  const mailto = () =>
    `mailto:${fallbackEmail}?subject=${encodeURIComponent(`${isSales ? "Sales enquiry" : TYPES.find((t) => t.id === type)?.label}: ${v.name ?? ""}`)}&body=${encodeURIComponent(
      [`Name: ${v.name ?? ""}`, v.company ? `Company: ${v.company}` : "", `Email: ${v.email ?? ""}`, v.phone ? `Phone: ${v.phone}` : "", v.budget ? `Budget: ${v.budget}` : "", "", compose()].filter(Boolean).join("\n").slice(0, 1800)
    )}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status.state === "sending") return;
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus({ state: "sending" });
    const body = {
      name: v.name,
      company: v.company ?? "",
      email: v.email,
      phone: v.phone ?? "",
      service: f.services ? selected.map(serviceTitle).join(", ").slice(0, 80) : TYPES.find((t) => t.id === type)?.label,
      budget: f.budget ? v.budget ?? "" : "",
      message: compose(),
      from: "website",
      campaign: isSales ? `pricing:${selected[0] ?? "general"}:${sales}` : `contact:${type}`,
      website: v.website ?? "",
      t: started.current,
    };
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "We couldn't send your message right now.");
      setStatus({ state: "sent" });
      track(isSales ? "sales_enquiry_submitted" : "enquiry_submitted", { type: isSales ? sales : type, service: selected[0] ?? "none" });
    } catch (x) {
      setStatus({ state: "error", message: (x as Error).message === "Failed to fetch" ? "We couldn't reach our server just now." : (x as Error).message });
    }
  }

  const muted = light ? "text-black/55" : "text-white/55";

  if (status.state === "sent")
    return (
      <div className={`rounded-2xl border p-8 md:p-10 ${light ? "border-black/15" : "border-white/15"}`} role="status">
        <span className={`flex h-10 w-10 items-center justify-center rounded-full ${light ? "bg-black text-white" : "bg-white text-black"}`}>
          <Check className="h-5 w-5" aria-hidden />
        </span>
        <p className="mt-6 text-2xl font-medium tracking-[-0.02em] md:text-3xl">Thank you. Your message has reached our team.</p>
        <p className={`mt-3 ${muted}`}>
          {sales === "consultation" && isSales ? "We'll confirm a time for your consultation " : "We'll get back to you "}
          {({ "Phone call": "by phone", WhatsApp: "on WhatsApp", "Video call": "to set up a video call" } as Record<string, string>)[isSales ? (v.method ?? "") : ""] ?? "by email"} as soon as we can.
        </p>
        <button
          type="button"
          className={`btn mt-8 ${light ? "btn-outline-dark" : "btn-ghost"}`}
          onClick={() => {
            setStatus({ state: "idle" });
            setV({ service: defaultService });
            setConsent(false);
            started.current = Date.now();
          }}
        >
          Send another message
        </button>
      </div>
    );

  const L = ({ k, children, optional }: { k: string; children: React.ReactNode; optional?: boolean }) => (
    <label htmlFor={`${uid}-${k}`} className={`block font-mono text-[0.68rem] uppercase tracking-[0.16em] ${muted}`}>
      {children}
      {optional ? <span className="ml-1 normal-case tracking-normal opacity-70">(optional)</span> : <span aria-hidden> *</span>}
    </label>
  );
  const Err = ({ k }: { k: string }) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-2 text-sm text-[#d9534f]">
        {errors[k]}
      </p>
    ) : null;
  const inputProps = (k: string) => ({
    id: `${uid}-${k}`,
    name: k,
    value: v[k] ?? "",
    onChange: set(k),
    className: "field",
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      {/* Enquiry type */}
      <fieldset className="sm:col-span-2">
        <legend className={`mb-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] ${muted}`}>{isSales ? "How can we help?" : "What's this about?"}</legend>
        <div className="flex flex-wrap gap-2">
          {(isSales ? SALES : TYPES).map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={kind === t.id}
              className="chip"
              onClick={() => (isSales ? setSales(t.id as SalesKind) : setType(t.id as EnquiryType))}
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>

      {!isSales && type === "careers" ? (
        <div className={`sm:col-span-2 rounded-2xl border p-6 ${light ? "border-black/15" : "border-white/15"}`}>
          <p className="text-lg font-medium">Looking to join us?</p>
          <p className={`mt-2 ${muted}`}>Applications go through our careers page, so your details and resume reach the right team.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/careers#openings" className={light ? "btn btn-dark" : "btn btn-light"}>
              See current openings <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/careers/apply" className={light ? "btn btn-outline-dark" : "btn btn-ghost"}>
              General application
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div>
            <L k="name">{f.organisation ? "Contact person" : "Full name"}</L>
            <input {...inputProps("name")} autoComplete="name" />
            <Err k="name" />
          </div>
          <div>
            <L k="email">{isSales ? "Business email" : "Email"}</L>
            <input {...inputProps("email")} type="email" autoComplete="email" inputMode="email" />
            <Err k="email" />
          </div>
          <div>
            <L k="phone" optional={!(isSales && ["Phone call", "WhatsApp"].includes(v.method ?? ""))}>
              Phone
            </L>
            <input {...inputProps("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" />
            <Err k="phone" />
          </div>
          {f.company && (
            <div>
              <L k="company" optional={!f.organisation}>
                {f.organisation ? "Organisation" : "Company"}
              </L>
              <input {...inputProps("company")} autoComplete="organization" />
              <Err k="company" />
            </div>
          )}
          {f.services && (
            <fieldset className="sm:col-span-2">
              <legend className={`mb-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] ${muted}`}>
                {isSales ? "Service interested in" : "Services required"} <span aria-hidden>*</span>
              </legend>
              <div className="flex flex-wrap gap-2" id={`${uid}-services`} tabIndex={-1}>
                {services.map((s) => {
                  const on = selected.includes(s.slug);
                  return (
                    <button key={s.slug} type="button" aria-pressed={on} className="chip" onClick={() => setSelected((x) => (on ? x.filter((y) => y !== s.slug) : [...x, s.slug]))}>
                      {on && <Check className="h-3.5 w-3.5" aria-hidden />} {s.title}
                    </button>
                  );
                })}
              </div>
              <Err k="services" />
            </fieldset>
          )}
          {f.budget && (
            <div>
              <L k="budget" optional>
                {isSales ? "Estimated budget" : "Project budget"}
              </L>
              <select {...inputProps("budget")}>
                <option value="">Prefer not to say</option>
                {budgets.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          )}
          {f.timeline && (
            <div>
              <L k="timeline" optional>
                Timeline
              </L>
              <select {...inputProps("timeline")}>
                <option value="">Not sure yet</option>
                {timelines.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          )}
          {f.partnershipType && (
            <div>
              <L k="partnership" optional>
                Partnership type
              </L>
              <select {...inputProps("partnership")}>
                <option value="">Choose…</option>
                {["Technology partner", "Agency / studio partner", "Production partner", "Referral partner", "Reseller", "Other"].map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          )}
          {f.publication && (
            <div>
              <L k="publication">Publication or organisation</L>
              <input {...inputProps("publication")} />
              <Err k="publication" />
            </div>
          )}
          {f.deadline && (
            <div>
              <L k="deadline" optional>
                Deadline
              </L>
              <input {...inputProps("deadline")} type="date" />
            </div>
          )}
          {f.consultation && (
            <>
              <div>
                <L k="consultation" optional>
                  Consultation
                </L>
                <select {...inputProps("consultation")}>
                  <option value="">Discovery call</option>
                  {CONSULTATIONS.slice(1).map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <L k="days" optional>
                  Preferred days
                </L>
                <input {...inputProps("days")} placeholder="e.g. Tuesday or Thursday next week" />
              </div>
            </>
          )}
          {f.contactPref && (
            <>
              <div>
                <L k="method" optional>
                  Preferred contact method
                </L>
                <select {...inputProps("method")}>
                  <option value="">Email</option>
                  {CONTACT_METHODS.slice(1).map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <L k="time" optional>
                  Preferred contact time
                </L>
                <select {...inputProps("time")}>
                  <option value="">Any time</option>
                  {TIMES.slice(0, 3).map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>
            </>
          )}
          <div className="sm:col-span-2">
            <L k="message">
              {isSales ? "Project requirements" : type === "partnership" ? "Proposal" : type === "media" ? "Nature of enquiry" : type === "project" ? "Project description" : "Message"}
            </L>
            <textarea {...inputProps("message")} rows={5} className="field resize-y" placeholder={type === "project" || isSales ? "Goals, scope, where it will be used, and anything else that helps." : ""} />
            <Err k="message" />
          </div>
          {/* Honeypot: hidden from people, filled in by bots. */}
          <div className="hidden" aria-hidden>
            <label>
              Website <input tabIndex={-1} autoComplete="off" value={v.website ?? ""} onChange={set("website")} />
            </label>
          </div>
          <div className="sm:col-span-2">
            <label className={`flex items-start gap-3 text-sm ${light ? "text-black/70" : "text-white/70"}`}>
              <input id={`${uid}-consent`} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-current" />
              <span>
                I agree that VERSIERT may use these details to reply to my enquiry, as described in the{" "}
                <Link href="/privacy" className="underline underline-offset-4">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            <Err k="consent" />
          </div>
          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className={`text-sm ${muted}`}>Fields marked * are required.</p>
            <button type="submit" className={`btn h-14 justify-center px-7 ${light ? "btn-dark" : "btn-light"}`} disabled={status.state === "sending"}>
              {status.state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              {status.state === "sending" ? "Sending…" : isSales ? "Send to our sales team" : "Send message"}
              {status.state !== "sending" && <ArrowUpRight className="h-4 w-4" aria-hidden />}
            </button>
          </div>
          <div className="sm:col-span-2" aria-live="polite">
            {status.state === "error" && (
              <p role="alert" className="border-l-2 border-[#d9534f] pl-4 text-sm">
                {status.message}{" "}
                <a href={mailto()} className="underline underline-offset-4">
                  Send it by email instead
                </a>{" "}
                or write to {fallbackEmail}.
              </p>
            )}
          </div>
        </>
      )}
    </form>
  );
}
