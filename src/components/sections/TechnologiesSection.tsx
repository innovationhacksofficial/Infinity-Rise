"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TECHNOLOGIES } from "@/config/site-content";
import { cn } from "@/lib/utils";

export function TechnologiesSection() {
  const [selectedGroupId, setSelectedGroupId] = useState(TECHNOLOGIES[0].id);
  const activeGroup =
    TECHNOLOGIES.find((g) => g.id === selectedGroupId) ?? TECHNOLOGIES[0];

  return (
    <section
      id="technologies"
      className="relative scroll-mt-24 border-y border-[#DBEAFE]/70 bg-[#F5F8FF]/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technologies We Use"
          title="A Modern, Battle-Tested Engineering Stack"
          description="We select proven, well-supported technologies chosen for performance, security hygiene, developer velocity, and zero proprietary lock-in."
          align="center"
        />

        {/* Group Tabs */}
        <div
          role="tablist"
          aria-label="Technology Stack Categories"
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {TECHNOLOGIES.map((group) => {
            const isSelected = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedGroupId(group.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                  isSelected
                    ? "bg-[#081B45] text-white shadow-[0_8px_24px_-10px_rgba(8,27,69,0.45)]"
                    : "border border-[#DBEAFE] bg-white text-[#081B45] hover:border-[#2563EB]/45"
                )}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Active Stack Display */}
        <motion.div
          key={activeGroup.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-8 rounded-3xl border border-[#DBEAFE] bg-white p-6 sm:p-9 shadow-[0_14px_40px_-20px_rgba(8,27,69,0.1)]"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#F1F5F9] pb-5">
            <div>
              <h3 className="font-display text-xl font-bold text-[#081B45]">
                {activeGroup.label}
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">
                {activeGroup.description}
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F5F8FF] px-3 py-1 font-mono text-[11px] font-medium text-[#2563EB]">
              <Cpu aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{activeGroup.items.length} Core Technologies</span>
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeGroup.items.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#DBEAFE]/80 bg-[#F5F8FF]/55 px-4 py-3.5 transition-colors hover:border-[#2563EB]/45 hover:bg-white"
              >
                <div>
                  <div className="font-display text-sm font-bold text-[#081B45]">
                    {tech.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#64748B]">{tech.role}</div>
                </div>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#2563EB]/60"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
