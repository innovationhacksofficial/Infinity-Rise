import type { Metadata } from "next";
import { Briefcase, CheckCircle2, Mail, Sparkles } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { COMPANY_CONFIG } from "@/config/company";
import { CAREERS_PILLARS, OPEN_POSITIONS } from "@/config/site-content";

export const metadata: Metadata = {
  title: "Careers & Opportunities",
  description:
    "Explore careers and engineering opportunities at Infinity Rise. Join builders shaping AI systems, SaaS platforms, and luxury digital products.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join Builders Who Care About Craft & Impact"
        description="At Infinity Rise, engineers, designers, and AI architects work in high-trust teams focused on clean systems, thoughtful UX, and long-term value."
        breadcrumbLabel="Careers"
        ctaLabel="Introduce Yourself"
        ctaHref="/contact?intent=careers#enquiry-form"
        secondaryCtaLabel="Explore Our Engineering Stack"
        secondaryCtaHref="/solutions#technologies"
      />

      {/* Culture & Operating Pillars */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How We Work"
            title="An Environment Designed for Deep Work"
            description="We avoid unnecessary bureaucracy and focus on sharp thinking, clear communication, and pride in every shipped release."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAREERS_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <div className="h-full rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF]/65 p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#081B45] text-white">
                    <Sparkles aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-bold text-[#081B45]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions (Configurable) */}
      <section className="border-t border-[#DBEAFE]/70 bg-[#F5F8FF]/60 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Opportunities"
            title={
              OPEN_POSITIONS.length > 0
                ? "Current Open Positions"
                : "Infinity Rise Talent Network"
            }
            description={
              OPEN_POSITIONS.length > 0
                ? "Explore active openings across engineering, design, and AI delivery."
                : "We publish specific role requisitions here as new teams expand. Exceptional engineers, product designers, and AI practitioners are always welcome to share their portfolio."
            }
            align="center"
          />

          {OPEN_POSITIONS.length > 0 ? (
            <div className="mt-10 space-y-5">
              {OPEN_POSITIONS.map((role) => (
                <article
                  key={role.id}
                  className="rounded-3xl border border-[#DBEAFE] bg-white p-7 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2563EB]">
                        {role.department} &bull; {role.location} &bull;{" "}
                        {role.employmentType}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#081B45]">
                        {role.title}
                      </h3>
                    </div>
                    <Button href="/contact?intent=careers#enquiry-form" withArrow>
                      Apply Now
                    </Button>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {role.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#081B45]">
                    {role.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-[#DBEAFE] bg-white p-8 sm:p-10 text-center shadow-[0_18px_48px_-22px_rgba(8,27,69,0.1)]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F8FF] text-[#2563EB]">
                <Briefcase aria-hidden="true" className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[#081B45]">
                No Formal Requisitions Listed Today — Open Applications Welcome
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#64748B]">
                Share your GitHub, portfolio, or background with us. When upcoming
                full-stack, AI engineering, or UI/UX product mandates align, we
                reach out directly.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3.5">
                <Button href="/contact?intent=careers#enquiry-form" withArrow>
                  Send Open Application
                </Button>
                <Button
                  href={`mailto:${COMPANY_CONFIG.contactEmail}?subject=${encodeURIComponent("Talent Network Introduction — Infinity Rise")}`}
                  external
                  variant="secondary"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />
                  <span>Email Portfolio Directly</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
