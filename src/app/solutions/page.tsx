import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Solutions & Technology Stack",
  description:
    "Discover industry-aligned digital solutions, our modern engineering stack, and Infinity Rise's six-phase development process.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Sector-Ready Digital Systems & Modern Architecture"
        description="We combine domain awareness, battle-tested cloud & AI tooling, and an iterative engineering cadence to solve high-leverage business challenges."
        breadcrumbLabel="Solutions"
        ctaLabel="Architect Your Solution"
        ctaHref="/contact#enquiry-form"
        secondaryCtaLabel="Inspect Reference Blueprints"
        secondaryCtaHref="/projects"
      />

      <IndustriesSection />
      <TechnologiesSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
