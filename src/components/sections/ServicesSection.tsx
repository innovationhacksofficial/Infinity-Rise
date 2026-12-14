"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Cloud,
  Globe,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICES, type ServiceIconName } from "@/config/site-content";

const ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  BrainCircuit,
  Globe,
  Smartphone,
  Layers,
  Cloud,
  TrendingUp,
  Palette,
  Building2,
  Workflow,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-t border-[#DBEAFE]/70 bg-[#F5F8FF]/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Our Services"
            title="Intelligent Digital Capabilities Built for Scale"
            description="Nine specialized engineering, intelligence, and design practices working in concert to move your organization forward."
          />
          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-5 py-2.5 text-sm font-semibold text-[#081B45] transition-all hover:border-[#2563EB]/45 hover:text-[#2563EB] shadow-2xs"
          >
            <span>Explore Full Service Specs</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DBEAFE] bg-white p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(8,27,69,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-[0_22px_48px_-18px_rgba(37,99,235,0.2)]"
              >
                {/* Top hover accent bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#2563EB] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#F5F8FF] text-[#2563EB] transition-colors duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#F5F8FF] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[#081B45] transition-colors group-hover:text-[#2563EB]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#081B45] transition-colors hover:text-[#2563EB]"
                  >
                    <span>Capabilities</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.slug)}#enquiry-form`}
                    className="text-xs font-semibold text-[#2563EB] transition-opacity hover:underline"
                  >
                    Discuss Project
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
