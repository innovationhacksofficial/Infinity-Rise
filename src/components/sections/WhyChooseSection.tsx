"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  HeartHandshake,
  Lock,
  Rocket,
  ServerCog,
  TrendingUp,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from "@/config/site-content";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<WhyChooseItem["accentType"], typeof Rocket> = {
  innovation: Rocket,
  scale: ServerCog,
  security: Lock,
  customer: HeartHandshake,
  engineering: Cpu,
  value: TrendingUp,
};

function BentoMicroVisual({ accentType }: { accentType: WhyChooseItem["accentType"] }) {
  if (accentType === "innovation") {
    return (
      <div
        aria-hidden="true"
        className="mt-5 flex items-center gap-2 rounded-xl border border-[#DBEAFE] bg-[#F5F8FF] px-3.5 py-2.5"
      >
        <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#DBEAFE]">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#081B45] to-[#2563EB]" />
        </div>
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#2563EB]">
          Applied AI + R&amp;D
        </span>
      </div>
    );
  }

  if (accentType === "value") {
    return (
      <div
        aria-hidden="true"
        className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/5 p-3"
      >
        {["Clean IP", "Modular Core", "Zero Lock-In"].map((tag) => (
          <div
            key={tag}
            className="rounded-lg bg-white/5 px-2.5 py-1.5 text-center font-mono text-[10px] font-medium text-[#93C5FD]"
          >
            {tag}
          </div>
        ))}
      </div>
    );
  }

  return null;
}

export function WhyChooseSection() {
  return (
    <section
      id="why-infinity-rise"
      className="relative scroll-mt-24 border-y border-[#DBEAFE]/70 bg-[#F5F8FF]/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Choose Infinity Rise"
          title="Engineered for Precision, Security, and Compounding Value"
          description="Every engagement combines disciplined architectural judgment with modern digital execution—built to support your growth today and adapt effortlessly tomorrow."
          align="center"
        />

        {/* Modern Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.accentType];
            const isDarkFeatured = item.accentType === "value";
            const colSpan =
              item.span === "wide" ? "md:col-span-4" : "md:col-span-2";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  colSpan,
                  "group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-0.5",
                  isDarkFeatured
                    ? "border-[#081B45] bg-gradient-to-br from-[#081B45] via-[#050E26] to-[#0B255E] text-white shadow-[0_24px_54px_-20px_rgba(8,27,69,0.5)]"
                    : "border-[#DBEAFE] bg-white text-[#081B45] shadow-[0_10px_32px_-16px_rgba(8,27,69,0.09)] hover:border-[#2563EB]/45"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-300",
                        isDarkFeatured
                          ? "border-white/15 bg-white/10 text-[#38BDF8]"
                          : "border-[#DBEAFE] bg-[#F5F8FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white"
                      )}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>

                    <span
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em]",
                        isDarkFeatured
                          ? "bg-white/10 text-[#93C5FD]"
                          : "bg-[#F5F8FF] text-[#2563EB]"
                      )}
                    >
                      {item.highlight}
                    </span>
                  </div>

                  <h3
                    className={cn(
                      "mt-5 font-display text-xl font-bold tracking-[-0.02em]",
                      isDarkFeatured ? "text-white" : "text-[#081B45]"
                    )}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={cn(
                      "mt-2.5 text-sm leading-relaxed",
                      isDarkFeatured ? "text-[#CBD5E1]" : "text-[#64748B]"
                    )}
                  >
                    {item.description}
                  </p>
                </div>

                <BentoMicroVisual accentType={item.accentType} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
