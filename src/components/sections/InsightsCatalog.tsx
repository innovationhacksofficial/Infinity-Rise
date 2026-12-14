"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { INSIGHTS_ARTICLES } from "@/config/site-content";
import { cn } from "@/lib/utils";

export function InsightsCatalog() {
  const categories = [
    "All",
    ...Array.from(new Set(INSIGHTS_ARTICLES.map((a) => a.category))),
  ];
  const [selected, setSelected] = useState("All");

  const visible =
    selected === "All"
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === selected);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter insights by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
              selected === cat
                ? "bg-[#081B45] text-white"
                : "border border-[#DBEAFE] bg-[#F5F8FF] text-[#081B45] hover:border-[#2563EB]/45"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-white p-7 sm:p-8 shadow-[0_12px_36px_-20px_rgba(8,27,69,0.1)] transition-all hover:border-[#2563EB]/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F8FF] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                  <BookOpen aria-hidden="true" className="h-3 w-3" />
                  <span>{article.category}</span>
                </span>
                <span className="font-mono text-xs text-[#64748B]">
                  {article.publishedLabel} &bull; {article.readTime}
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-bold leading-snug text-[#081B45] transition-colors group-hover:text-[#2563EB]">
                <Link href={`/insights/${article.slug}`}>{article.title}</Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 border-t border-[#F1F5F9] pt-4">
              <Link
                href={`/insights/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#081B45] transition-colors group-hover:text-[#2563EB]"
              >
                <span>Read Full Article</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
