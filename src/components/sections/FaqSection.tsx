"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQS } from "@/config/site-content";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 border-t border-[#DBEAFE]/70 bg-[#F5F8FF]/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Frequently Asked Questions"
          title="Clear Answers Before We Begin"
          description="Everything you need to know about how Infinity Rise scopes, secures, and delivers digital solutions."
          align="center"
        />

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-colors duration-200",
                  isOpen
                    ? "border-[#2563EB]/55 shadow-[0_14px_34px_-18px_rgba(37,99,235,0.22)]"
                    : "border-[#DBEAFE] hover:border-[#2563EB]/35"
                )}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#081B45]">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DBEAFE] bg-[#F5F8FF] text-[#2563EB] transition-transform duration-300",
                      isOpen && "rotate-180 bg-[#2563EB] text-white"
                    )}
                  >
                    <ChevronDown aria-hidden="true" className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#F1F5F9] px-6 py-4 text-sm sm:text-[15px] leading-relaxed text-[#64748B]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
