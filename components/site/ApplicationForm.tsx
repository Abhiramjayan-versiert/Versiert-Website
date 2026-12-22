"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, FileText, Loader2 } from "lucide-react";
import { track } from "./ClientBits";

/**
 * Job, general, internship, freelance and network applications. Posted to Versiert Hub, where they land in
 * HR → Hiring with the resume. Only HR logins can open them.
 */
const TYPES = [
  { id: "full_time", label: "Full-time" },
  { id: "part_time", label: "Part-time" },
  { id: "internship", label: "Internship" },
  { id: "freelance", label: "Freelance" },
  { id: "contract", label: "Contract" },
  { id: "general", label: "General application" },
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX = 3 * 1024 * 1024;

type Props = {
  endpoint: string;
  fallbackEmail: string;
  openingId?: string;
  positionTitle?: string;
  defaultType?: string;
  network?: { roles: string[] };
};

export function ApplicationForm({ endpoint, fallbackEmail, openingId, positionTitle, defaultType = "general", network }: Props) {
  const uid = useId();
  const started = useRef(Date.now());
  const fileRef = useRef<HTMLInputElement>(null);
  const [v, setV] = useState<Record<string, string>>({ type: network ? "network" : TYPES.some((t) => t.id === defaultType) ? defaultType : "general", position: positionTitle ?? "" });
  const [file, setFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ state: "idle" | "sending" | "sent" } | { state: "error"; message: string }>({ state: "idle" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((x) => ({ ...x, [k]: e.target.value }));
  const resumeRequired = !network;

  const validate = () => {
    const e: Record<string, string> = {};
    if ((v.name ?? "").trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test((v.email ?? "").trim())) e.email = "Please enter a valid email address.";
    const d = (v.phone ?? "").replace(/\D/g, "");
    if (d.length < 10 || d.length > 15) e.phone = "Please enter a phone number we can reach you on.";
    if (!openingId && !network && !(v.position ?? "").trim()) e.position = "Which role or area are you interested in?";
    if (network && !(v.position ?? "").trim()) e.position = "Choose what you do.";
    for (const k of ["portfolio", "linkedin"]) if (v[k] && !/^https?:\/\/\S+\.\S+/.test(v[k]!)) e[k] = "Please enter a full link starting with https://";
    if (resumeRequired && !file) e.resume = "Please attach your resume as a PDF.";
    if (file && (file.type !== "application/pdf" || file.size > MAX)) e.resume = "Your resume must be a PDF under 3 MB.";
    if (!consent) e.consent = "Please confirm so we can keep your details for this application.";
    return e;
  };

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
    const fd = new FormData();
    for (const k of ["type", "name", "email", "phone", "location", "position", "experience", "skills", "portfolio", "linkedin", "cover_letter", "additional", "website"]) fd.set(k, v[k] ?? "");
    if (openingId) fd.set("opening_id", openingId);
    if (file) fd.set("resume", file);
    fd.set("consent", "1");
    fd.set("t", String(started.current));
    try {
      const res = await fetch(endpoint, { method: "POST", body: fd });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "We couldn't send your application right now.");
      setStatus({ state: "sent" });
      track(network ? "network_signup" : "job_application", { type: v.type ?? "general" });
    } catch (x) {
      setStatus({ state: "error", message: (x as Error).message === "Failed to fetch" ? "We couldn't reach our server just now." : (x as Error).message });
    }
  }

  if (status.state === "sent")
    return (
      <div className="rounded-2xl border border-black/15 p-8 md:p-10" role="status">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
          <Check className="h-5 w-5" aria-hidden />
        </span>
        <p className="mt-6 text-2xl font-medium tracking-[-0.02em] md:text-3xl">{network ? "Thanks for introducing yourself." : "Thank you. Your application has been received."}</p>
        <p className="mt-3 text-black/60">
          {network ? "We'll be in touch when a project matches your skills." : "Our team reviews every application. If your profile matches, we'll contact you about next steps."}
        </p>
      </div>
    );

  const L = ({ k, children, optional }: { k: string; children: React.ReactNode; optional?: boolean }) => (
    <label htmlFor={`${uid}-${k}`} className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-black/55">
      {children}
      {optional ? <span className="ml-1 normal-case tracking-normal opacity-70">(optional)</span> : <span aria-hidden> *</span>}
    </label>
  );
  const Err = ({ k }: { k: string }) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-2 text-sm text-[#b3261e]">
        {errors[k]}
      </p>
    ) : null;
  const p = (k: string) => ({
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
      <div>
        <L k="name">Full name</L>
        <input {...p("name")} autoComplete="name" />
        <Err k="name" />
      </div>
      <div>
        <L k="email">Email address</L>
        <input {...p("email")} type="email" autoComplete="email" />
        <Err k="email" />
      </div>
      <div>
        <L k="phone">Phone number</L>
        <input {...p("phone")} type="tel" autoComplete="tel" placeholder="+91" />
        <Err k="phone" />
      </div>
      <div>
        <L k="location" optional>
          Location
        </L>
        <input {...p("location")} autoComplete="address-level2" placeholder="City, country" />
      </div>
      {openingId ? (
        <div>
          <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-black/55">Position applying for</span>
          <p className="field">{positionTitle}</p>
        </div>
      ) : network ? (
        <div>
          <L k="position">What you do</L>
          <select {...p("position")}>
            <option value="">Choose…</option>
            {network.roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <Err k="position" />
        </div>
      ) : (
        <div>
          <L k="position">Position or area</L>
          <input {...p("position")} placeholder="e.g. Video editor, Automation developer" />
          <Err k="position" />
        </div>
      )}
      {!network && (
        <div>
          <L k="type">Employment type</L>
          <select {...p("type")}>
            {TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      )}
      <div>
        <L k="experience" optional>
          Experience
        </L>
        <select {...p("experience")}>
          <option value="">Choose…</option>
          {["Student / fresher", "Less than 1 year", "1–3 years", "3–5 years", "5–8 years", "8+ years"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <div className={network ? "" : "sm:col-span-2"}>
        <L k="skills" optional>
          Key skills
        </L>
        <input {...p("skills")} placeholder="e.g. Premiere Pro, After Effects, colour grading" />
      </div>
      <div>
        <L k="portfolio" optional>
          Portfolio URL
        </L>
        <input {...p("portfolio")} type="url" inputMode="url" placeholder="https://" />
        <Err k="portfolio" />
      </div>
      <div>
        <L k="linkedin" optional>
          LinkedIn URL
        </L>
        <input {...p("linkedin")} type="url" inputMode="url" placeholder="https://www.linkedin.com/in/…" />
        <Err k="linkedin" />
      </div>
      <div className="sm:col-span-2">
        <L k="resume" optional={!resumeRequired}>
          Resume (PDF, up to 3 MB)
        </L>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" id={`${uid}-resume`} className="btn btn-outline-dark btn-sm" onClick={() => fileRef.current?.click()}>
            <FileText className="h-4 w-4" aria-hidden /> {file ? "Replace file" : "Choose file"}
          </button>
          <span className="text-sm text-black/60">{file ? `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)` : "No file chosen"}</span>
          <input ref={fileRef} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </div>
        <Err k="resume" />
      </div>
      <div className="sm:col-span-2">
        <L k="cover_letter" optional>
          {network ? "About you" : "Cover letter"}
        </L>
        <textarea {...p("cover_letter")} rows={5} className="field resize-y" />
      </div>
      <div className="sm:col-span-2">
        <L k="additional" optional>
          Additional information
        </L>
        <textarea {...p("additional")} rows={3} className="field resize-y" placeholder="Notice period, availability, anything else we should know" />
      </div>
      <div className="hidden" aria-hidden>
        <label>
          Website <input tabIndex={-1} autoComplete="off" value={v.website ?? ""} onChange={set("website")} />
        </label>
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-black/70">
          <input id={`${uid}-consent`} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4" />
          <span>
            I consent to VERSIERT storing my details and resume to assess this application and contact me about it. Applications are kept for up to 12 months; see the{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <Err k="consent" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-black/55">Fields marked * are required.</p>
        <button type="submit" className="btn btn-dark h-14 justify-center px-7" disabled={status.state === "sending"}>
          {status.state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {status.state === "sending" ? "Sending…" : network ? "Join the network" : "Submit application"}
          {status.state !== "sending" && <ArrowUpRight className="h-4 w-4" aria-hidden />}
        </button>
      </div>
      <div className="sm:col-span-2" aria-live="polite">
        {status.state === "error" && (
          <p role="alert" className="border-l-2 border-[#b3261e] pl-4 text-sm">
            {status.message} You can also email your application to{" "}
            <a href={`mailto:${fallbackEmail}?subject=${encodeURIComponent(`Application: ${v.position || positionTitle || "General"}`)}`} className="underline underline-offset-4">
              {fallbackEmail}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
