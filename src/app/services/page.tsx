import type { Metadata } from "next";
import {
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cloud,
  Globe,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { SERVICES, type ServiceIconName } from "@/config/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Infinity Rise services: Artificial Intelligence & Automation, Website & Mobile Development, SaaS Products, Cloud Solutions, UI/UX Design, Digital Marketing, Enterprise Software, and Digital Transformation.",
};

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

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Full-Lifecycle Digital Engineering & Intelligence"
        description="From applied AI automation and multi-tenant SaaS products to luxury web platforms and enterprise modernization, every Infinity Rise engagement is architected for long-term scalability."
        breadcrumbLabel="Services"
        ctaLabel="Discuss Your Requirements"
        ctaHref="/contact#enquiry-form"
        secondaryCtaLabel="Explore Reference Blueprints"
        secondaryCtaHref="/projects"
      />

      {/* Quick Anchor Navigation */}
      <section className="border-b border-[#DBEAFE]/70 bg-[#F5F8FF]/70 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {SERVICES.map((svc) => (
              <a
                key={svc.slug}
                href={`#${svc.slug}`}
                className="rounded-full border border-[#DBEAFE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#081B45] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                {svc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <Reveal key={service.slug} delay={0.04}>
                <article
                  id={service.slug}
                  className="scroll-mt-28 rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-white via-white to-[#F5F8FF]/75 p-7 sm:p-10 shadow-[0_14px_40px_-22px_rgba(8,27,69,0.12)]"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#081B45] text-white">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2563EB]">
                            0{idx + 1} &bull; {service.category}
                          </span>
                          <h2 className="font-display text-2xl font-bold text-[#081B45] sm:text-3xl">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-5 text-base leading-relaxed text-[#64748B]">
                        {service.fullDescription}
                      </p>

                      <div className="mt-5 rounded-2xl border border-[#DBEAFE]/80 bg-[#F5F8FF]/70 px-4 py-3 text-sm text-[#081B45]">
                        <span className="font-semibold text-[#2563EB]">Ideal For: </span>
                        {service.idealFor}
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="rounded-full border border-[#DBEAFE] bg-white px-3 py-1 font-mono text-xs text-[#081B45]"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-2xl border border-[#DBEAFE] bg-white p-6">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                        Key Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3 text-sm text-[#081B45]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                            />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 border-t border-[#F1F5F9] pt-5">
                        <Button
                          href={`/contact?service=${encodeURIComponent(service.slug)}#enquiry-form`}
                          withArrow
                          className="w-full"
                        >
                          Start With {service.title}
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ProcessSection />
    </>
  );
}
