"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers3 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { INDUSTRIES, SERVICES } from "@/config/site-content";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const activeIndustry =
    INDUSTRIES.find((item) => item.id === activeId) ?? INDUSTRIES[0];

  const matchedServices = SERVICES.filter((s) =>
    activeIndustry.recommendedServices.includes(s.slug)
  );

  return (
    <section
      id="industries"
      className="relative scroll-mt-24 border-y border-[#DBEAFE]/70 bg-[#F5F8FF]/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Industries We Serve"
            title="Domain-Aware Architectures Across High-Growth Sectors"
            description="Select an industry below to explore how Infinity Rise translates domain constraints into resilient digital systems."
          />
          <Link
            href="/solutions"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-5 py-2.5 text-sm font-semibold text-[#081B45] transition-all hover:border-[#2563EB]/45 hover:text-[#2563EB]"
          >
            <span>View All Solutions</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Selector List */}
          <div
            role="tablist"
            aria-label="Industries We Serve"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {INDUSTRIES.map((industry) => {
              const selected = industry.id === activeIndustry.id;
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(industry.id)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-200 cursor-pointer",
                    selected
                      ? "border-[#2563EB] bg-white text-[#081B45] shadow-[0_14px_32px_-16px_rgba(37,99,235,0.28)]"
                      : "border-[#DBEAFE] bg-white/65 text-[#64748B] hover:border-[#2563EB]/40 hover:bg-white hover:text-[#081B45]"
                  )}
                >
                  <span className="font-display text-base font-bold">
                    {industry.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition-colors",
                      selected ? "bg-[#2563EB]" : "bg-[#DBEAFE]"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="h-full rounded-3xl border border-[#DBEAFE] bg-white p-7 sm:p-9 shadow-[0_18px_48px_-22px_rgba(8,27,69,0.12)]"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F8FF] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#2563EB]">
                  <Layers3 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Sector Focus</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#081B45]">
                  {activeIndustry.name}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#64748B]">
                  {activeIndustry.summary}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#F1F5F9] bg-[#F8FAFC] p-5">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                      Key Challenges Addressed
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#081B45]">
                      {activeIndustry.challenges.map((c) => (
                        <li key={c} className="leading-relaxed">
                          &bull; {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF]/70 p-5">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                      Infinity Rise Approach
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#081B45]">
                      {activeIndustry.solutions.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          />
                          <span className="leading-relaxed">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 border-t border-[#F1F5F9] pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                    Core Aligned Services
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {matchedServices.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services#${svc.slug}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-3.5 py-1.5 text-xs font-semibold text-[#081B45] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                      >
                        <span>{svc.title}</span>
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
