"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Compass, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  PUBLISHED_PROJECTS,
  SOLUTION_BLUEPRINTS,
  type SolutionBlueprint,
} from "@/config/site-content";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "AI & Automation",
  "SaaS Platforms",
  "Cloud & Commerce",
  "Enterprise Systems",
] as const;

export function ProjectsSection({ showAllLink = true }: { showAllLink?: boolean }) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeBlueprint, setActiveBlueprint] =
    useState<SolutionBlueprint | null>(null);

  const filteredBlueprints =
    selectedCategory === "All"
      ? SOLUTION_BLUEPRINTS
      : SOLUTION_BLUEPRINTS.filter((b) => b.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Featured Projects & Blueprints"
            title={
              PUBLISHED_PROJECTS.length > 0
                ? "Verified Deliveries & Reference Architectures"
                : "Reference Solution Architectures & Engineering Blueprints"
            }
            description={
              PUBLISHED_PROJECTS.length > 0
                ? "Selected client deliveries alongside our modular reference architectures."
                : "We strictly publish verified client case studies only with explicit authorization. Below are our live Reference Solution Architectures demonstrating how we engineer scalable systems."
            }
          />
          {showAllLink && (
            <Link
              href="/projects"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-5 py-2.5 text-sm font-semibold text-[#081B45] transition-all hover:border-[#2563EB]/45 hover:text-[#2563EB]"
            >
              <span>Open Architecture Showcase</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Verified Client Projects (renders automatically when configured) */}
        {PUBLISHED_PROJECTS.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PUBLISHED_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF]/50 p-7 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#081B45] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white">
                      Verified Client Delivery
                    </span>
                    <span className="font-mono text-xs text-[#64748B]">
                      {project.industry} &bull; {project.year}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#081B45]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                    Client: {project.clientName}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {project.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#081B45]">
                    {project.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2">
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#DBEAFE] pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#DBEAFE] bg-white px-3 py-1 font-mono text-[11px] text-[#081B45]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter reference architectures by discipline"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-[#081B45] text-white shadow-sm"
                    : "border border-[#DBEAFE] bg-[#F5F8FF] text-[#081B45] hover:border-[#2563EB]/45"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Solution Blueprints Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredBlueprints.map((blueprint) => (
            <motion.article
              layout
              key={blueprint.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4 }}
              className="group flex flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-white p-7 shadow-[0_12px_36px_-18px_rgba(8,27,69,0.1)] transition-all duration-300 hover:border-[#2563EB]/50 hover:shadow-[0_24px_52px_-22px_rgba(37,99,235,0.22)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                    <Compass aria-hidden="true" className="h-3 w-3" />
                    <span>Reference Architecture</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {blueprint.sector}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#081B45] transition-colors group-hover:text-[#2563EB]">
                  {blueprint.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                  {blueprint.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {blueprint.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F5F8FF] px-3 py-1 font-mono text-[11px] font-medium text-[#081B45]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveBlueprint(blueprint)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#081B45] transition-colors hover:text-[#2563EB] cursor-pointer"
                >
                  <span>Inspect Architecture Spec</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
                <Link
                  href={`/contact?service=${encodeURIComponent(blueprint.serviceSlug)}#enquiry-form`}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Adapt This Solution
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Blueprint Modal */}
      <AnimatePresence>
        {activeBlueprint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050E26]/60 p-4 backdrop-blur-sm"
            onClick={() => setActiveBlueprint(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="blueprint-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#DBEAFE] bg-white p-7 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveBlueprint(null)}
                aria-label="Close architecture modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#DBEAFE] text-[#081B45] transition-colors hover:bg-[#F5F8FF] cursor-pointer"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                Reference Architecture &bull; {activeBlueprint.category}
              </span>

              <h3
                id="blueprint-modal-title"
                className="mt-4 pr-10 font-display text-2xl font-bold text-[#081B45]"
              >
                {activeBlueprint.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                {activeBlueprint.architectureOverview}
              </p>

              <h4 className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#081B45]">
                Core Architectural Capabilities
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#081B45]">
                {activeBlueprint.coreCapabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeBlueprint.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#DBEAFE] bg-[#F5F8FF] px-3 py-1 font-mono text-xs text-[#081B45]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#F1F5F9] pt-5">
                <Button
                  href={`/contact?service=${encodeURIComponent(activeBlueprint.serviceSlug)}#enquiry-form`}
                  withArrow
                >
                  Request Custom Scope
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setActiveBlueprint(null)}
                >
                  Close Preview
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
