"use client";

import { offsite } from "@/lib/img";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Person, Project } from "@/lib/cms";
import { ProjectCard, PersonCard } from "./cards";

/** Portfolio grid with category filter. Staggered two-column editorial layout on desktop. */
export function PortfolioGrid({ projects, categories, initial = "all" }: { projects: Project[]; categories: { id: string; label: string }[]; initial?: string }) {
  const [cat, setCat] = useState(initial);
  const labels = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.label])), [categories]);
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, projects.filter((p) => p.categories.includes(c.id)).length])), [categories, projects]);
  const list = cat === "all" ? projects : projects.filter((p) => p.categories.includes(cat));
  const left = list.filter((_, i) => i % 2 === 0);
  const right = list.filter((_, i) => i % 2 === 1);
  return (
    <>
      <div className="-mx-[clamp(1rem,4vw,3.5rem)] overflow-x-auto px-[clamp(1rem,4vw,3.5rem)] [scrollbar-width:none] md:mx-0 md:px-0">
        <ul className="flex w-max gap-2 md:w-auto md:flex-wrap" aria-label="Filter by category">
          <li>
            <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
              All <sup className="opacity-60">{projects.length}</sup>
            </button>
          </li>
          {categories
            .filter((c) => counts[c.id])
            .map((c) => (
              <li key={c.id}>
                <button type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                  {c.label} <sup className="opacity-60">{counts[c.id]}</sup>
                </button>
              </li>
            ))}
        </ul>
      </div>
      <div className="mt-12 grid gap-14 md:hidden">
        {list.map((p, i) => (
          <ProjectCard key={p.slug} p={p} labels={labels} priority={i === 0} />
        ))}
      </div>
      <div className="mt-14 hidden gap-[clamp(1.5rem,4vw,5rem)] md:grid md:grid-cols-2">
        <div className="flex flex-col gap-[clamp(3rem,7vw,7rem)]">
          {left.map((p, i) => (
            <ProjectCard key={p.slug} p={p} labels={labels} tall={i % 2 === 1} priority={i === 0} />
          ))}
        </div>
        <div className="flex flex-col gap-[clamp(3rem,7vw,7rem)] md:pt-[clamp(5rem,10vw,10rem)]">
          {right.map((p, i) => (
            <ProjectCard key={p.slug} p={p} labels={labels} tall={i % 2 === 0} />
          ))}
        </div>
      </div>
    </>
  );
}

/** Team grid with department filter and search. */
export function TeamGrid({ people, departments }: { people: Person[]; departments: { id: string; label: string }[] }) {
  const [dept, setDept] = useState("all");
  const [q, setQ] = useState("");
  const label = (id: string) => departments.find((d) => d.id === id)?.label ?? id;
  const list = people.filter(
    (p) => (dept === "all" || p.department === dept) && (!q.trim() || [p.name, p.designation, ...p.skills].join(" ").toLowerCase().includes(q.trim().toLowerCase()))
  );
  const used = departments.filter((d) => people.some((p) => p.department === d.id));
  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-2" aria-label="Filter by department">
          <li>
            <button type="button" className="chip" aria-pressed={dept === "all"} onClick={() => setDept("all")}>
              Everyone
            </button>
          </li>
          {used.map((d) => (
            <li key={d.id}>
              <button type="button" className="chip" aria-pressed={dept === d.id} onClick={() => setDept(d.id)}>
                {d.label}
              </button>
            </li>
          ))}
        </ul>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search the team</span>
          <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/40" aria-hidden />
          <input className="field pl-7" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, role or skill" />
        </label>
      </div>
      {list.length === 0 ? (
        <p className="mt-14 text-fg/55">No one matches that search.</p>
      ) : (
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug}>
              <PersonCard p={p} dept={label(p.department)} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Public directory: name, designation, department and photo only. */
export function Directory({ people, departments }: { people: Person[]; departments: { id: string; label: string }[] }) {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("all");
  const label = (id: string) => departments.find((d) => d.id === id)?.label ?? id;
  const list = people
    .filter((p) => (dept === "all" || p.department === dept) && (!q.trim() || `${p.name} ${p.designation ?? ""}`.toLowerCase().includes(q.trim().toLowerCase())))
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="relative block">
          <span className="sr-only">Search by name</span>
          <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/40" aria-hidden />
          <input className="field pl-7" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or designation" />
        </label>
        <label className="block">
          <span className="sr-only">Department</span>
          <select className="field" value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="all">All departments</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-8 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg/50" aria-live="polite">
        {list.length} {list.length === 1 ? "person" : "people"}
      </p>
      <ul className="mt-4 divide-y divide-black/10 border-y border-fg/10">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/people/${p.slug}`} className="grid grid-cols-[3rem_1fr] items-center gap-4 py-4 hover:bg-black/[0.03] sm:grid-cols-[3rem_2fr_2fr_2fr]">
              <span className="relative h-12 w-12 overflow-hidden bg-bg-2">
                {p.photo_url && <Image src={p.photo_url} unoptimized={offsite(p.photo_url)} alt="" fill sizes="48px" className="object-cover" />}
              </span>
              <span className="font-medium">{p.name}</span>
              <span className="col-start-2 text-sm text-fg/60 sm:col-start-auto">{p.designation}</span>
              <span className="col-start-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-fg/50 sm:col-start-auto">{label(p.department)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
