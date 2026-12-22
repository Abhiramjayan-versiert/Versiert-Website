"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { Article } from "@/lib/cms";
import { ArticleCard } from "./cards";

export function InsightsList({ articles, categories }: { articles: Article[]; categories: { id: string; label: string }[] }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const label = (id: string) => categories.find((c) => c.id === id)?.label ?? id;
  const term = q.trim().toLowerCase();
  const list = articles.filter((a) => (cat === "all" || a.category === cat) && (!term || [a.title, a.excerpt ?? "", ...a.tags].join(" ").toLowerCase().includes(term)));
  const used = categories.filter((c) => articles.some((a) => a.category === c.id));
  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-2" aria-label="Filter by category">
          <li>
            <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
              All
            </button>
          </li>
          {used.map((c) => (
            <li key={c.id}>
              <button type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            </li>
          ))}
        </ul>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" aria-hidden />
          <input className="field pl-7" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" />
        </label>
      </div>
      {list.length === 0 ? (
        <p className="mt-14 text-white/55">No articles match.</p>
      ) : (
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <ArticleCard key={a.slug} a={a} label={label(a.category)} />
          ))}
        </div>
      )}
    </>
  );
}
