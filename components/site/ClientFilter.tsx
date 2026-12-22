"use client";

import { offsite } from "@/lib/img";
import { useState } from "react";
import Image from "next/image";
import type { Client } from "@/lib/cms";

export function ClientFilter({ clients, categories }: { clients: Client[]; categories: { id: string; label: string }[] }) {
  const [cat, setCat] = useState("all");
  const [industry, setIndustry] = useState("all");
  const industries = [...new Set(clients.map((c) => c.industry).filter(Boolean) as string[])].sort();
  const list = clients.filter((c) => (cat === "all" || c.category === cat) && (industry === "all" || c.industry === industry));
  const used = categories.filter((x) => clients.some((c) => c.category === x.id));
  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-2" aria-label="Filter by client type">
          <li>
            <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
              All clients
            </button>
          </li>
          {used.map((x) => (
            <li key={x.id}>
              <button type="button" className="chip" aria-pressed={cat === x.id} onClick={() => setCat(x.id)}>
                {x.label}
              </button>
            </li>
          ))}
        </ul>
        {industries.length > 1 && (
          <label className="md:w-64">
            <span className="sr-only">Industry</span>
            <select className="field" value={industry} onChange={(e) => setIndustry(e.target.value)}>
              <option value="all">All industries</option>
              {industries.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden bg-fg/10 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((c) => {
          const inner = (
            <>
              {c.logo_url ? (
                <Image src={c.logo_url} unoptimized={offsite(c.logo_url)} alt={c.name} width={180} height={80} className="max-h-14 w-auto object-contain opacity-80 invert grayscale transition-opacity group-hover:opacity-100" />
              ) : (
                <span className="text-center text-lg font-medium">{c.name}</span>
              )}
              <span className="absolute bottom-3 left-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-fg/40">{c.industry}</span>
            </>
          );
          return (
            <li key={c.slug} className="bg-bg">
              {c.website ? (
                <a href={c.website} target="_blank" rel="noopener noreferrer" className="group relative flex aspect-[4/3] items-center justify-center p-8" aria-label={`${c.name} (opens their website)`}>
                  {inner}
                </a>
              ) : (
                <div className="group relative flex aspect-[4/3] items-center justify-center p-8">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
