import { ArrowUpRight, Briefcase, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CAREERS_PILLARS, OPEN_POSITIONS } from "@/config/site-content";

export function CareersSection() {
  return (
    <section
      id="careers"
      className="relative scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#F5F8FF] via-white to-[#EEF4FF] p-8 sm:p-12 shadow-[0_20px_54px_-24px_rgba(8,27,69,0.12)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Careers & Opportunities"
                title="Build What Defines the Next Decade"
                description="Infinity Rise brings together engineers, product designers, and AI architects who care deeply about clarity, craft, and meaningful impact."
              />

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button href="/careers" withArrow>
                  {OPEN_POSITIONS.length > 0
                    ? `View Open Roles (${OPEN_POSITIONS.length})`
                    : "Explore Careers & Talent Network"}
                </Button>
                <Button href="/contact?intent=careers#enquiry-form" variant="secondary">
                  Submit Open Application
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {OPEN_POSITIONS.length > 0 ? (
                OPEN_POSITIONS.slice(0, 3).map((role) => (
                  <Reveal key={role.id}>
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-white p-5">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2563EB]">
                          {role.department} &bull; {role.location}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-bold text-[#081B45]">
                          {role.title}
                        </h3>
                      </div>
                      <Button href="/careers" variant="secondary" size="sm">
                        <span>Details</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </Reveal>
                ))
              ) : (
                CAREERS_PILLARS.map((pillar, idx) => (
                  <Reveal key={pillar.title} delay={idx * 0.06}>
                    <div className="flex items-start gap-4 rounded-2xl border border-[#DBEAFE] bg-white/90 p-5 shadow-2xs">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8FF] text-[#2563EB]">
                        {idx === 0 ? (
                          <Briefcase aria-hidden="true" className="h-4 w-4" />
                        ) : (
                          <Sparkles aria-hidden="true" className="h-4 w-4" />
                        )}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#081B45]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
